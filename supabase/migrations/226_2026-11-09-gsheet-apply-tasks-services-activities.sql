-- =============================================================================
-- Migration 226 — Manivel sheet live sync, phase 3: Tasks / Services / Activities
-- Spec: docs/superpowers/specs/2026-10-21-manivel-sheet-live-sync-design.md §11
-- Approved 2026-11-09 (Vivek): apply these tabs the same way as projects —
-- the sheet wins, blanks never erase, every write is logged.
--
--   Tasks      → tasks               (category 'general', entity 'project')
--   Services   → om_service_tickets  (issue_type 'other'; ticket_number from its DEFAULT, mig 215)
--   Activities → project_activities
--
-- Each sheet row is tied to exactly one ERP record in gsheet_record_links. On the first apply
-- an ERP record that already matches (same project + same normalised title/description) is
-- ADOPTED instead of duplicated. A row removed from the sheet soft-deletes its task/activity
-- (deleted_at) or closes its service ticket (tickets have no deleted_at).
--
-- People: "Assigned to" / "Done by" are free text ("Manikandan & Mohan"). The first name is
-- resolved through gsheet_people (editable alias table, seeded below); unknown names fall back
-- to Manivel for tasks.assigned_to (NOT NULL) and NULL for tickets. The full original text is
-- always kept in the description, so nothing is lost.
--
-- Also: sheet formula errors (#REF!, #N/A, …) no longer count as edits — gsheet_apply_snapshot
-- keeps the last good value for a cell that currently shows an error (Budgets "Legendry
-- Builders" flickered #REF! ↔ value every few runs, logging 353 noise changes).
--
-- ROLLBACK
--   drop function gsheet_apply_records(text,uuid,boolean); drop table gsheet_record_links, gsheet_people;
--   drop function gsheet_date(text); drop function gsheet_person(text);
--   alter table gsheet_apply_log alter column project_id set not null; drop columns target_table/target_id/tab;
--   restore gsheet_apply_snapshot from mig 225.
-- Dev-first; prod deferred.
-- =============================================================================

-- ---------- audit log: records without a project, and which record was written ----------
alter table gsheet_apply_log alter column project_id drop not null;
alter table gsheet_apply_log add column if not exists tab          text;
alter table gsheet_apply_log add column if not exists target_table text;
alter table gsheet_apply_log add column if not exists target_id    uuid;
alter table gsheet_apply_log drop constraint if exists gsheet_apply_log_action_check;
alter table gsheet_apply_log add constraint gsheet_apply_log_action_check
  check (action in ('create','update','adopt','remove'));
create index if not exists idx_gsheet_apply_log_target on gsheet_apply_log(target_table, target_id);

-- ---------- sheet row ↔ ERP record ----------
create table gsheet_record_links (
  source_id     text not null references gsheet_sources(id) on delete cascade,
  tab           text not null,
  row_key       text not null,
  target_table  text not null check (target_table in ('tasks','om_service_tickets','project_activities')),
  target_id     uuid not null,
  link_method   text not null check (link_method in ('created','adopted')),
  removed_at    timestamptz,
  created_at    timestamptz not null default now(),
  primary key (source_id, tab, row_key)
);
create index idx_gsheet_record_links_target on gsheet_record_links(target_table, target_id);

alter table gsheet_record_links enable row level security;
create policy gsheet_record_links_read on gsheet_record_links for select to authenticated
  using (get_my_role() in ('founder','project_manager'));

-- ---------- people aliases (editable; seeded from the names in Manivel's sheet) ----------
create table gsheet_people (
  alias        text primary key,          -- gsheet_norm()'d name as written in the sheet
  employee_id  uuid not null references employees(id) on delete cascade
);
create index idx_gsheet_people_employee on gsheet_people(employee_id);

alter table gsheet_people enable row level security;
create policy gsheet_people_read on gsheet_people for select to authenticated
  using (get_my_role() in ('founder','project_manager'));
create policy gsheet_people_write on gsheet_people for all to authenticated
  using (get_my_role() in ('founder','project_manager'))
  with check (get_my_role() in ('founder','project_manager'));

insert into gsheet_people (alias, employee_id)
select a.alias, e.id
from (values
  ('manivel',            'Manivel Sellamuthu'),
  ('manivel sellamuthu', 'Manivel Sellamuthu'),
  ('anbarasan',          'Anbarasan'),
  ('anbrasan',           'Anbarasan'),
  ('kesavamoorthy',      'Kesavamoorthy M'),
  ('kesavamoorthy m',    'Kesavamoorthy M'),
  ('premkumar',          'Premkumar'),
  ('manikandan a',       'A Manikandan'),
  ('a manikandan',       'A Manikandan'),
  ('manikandan',         'S Manikandan'),
  ('manikadan',          'S Manikandan'),
  ('manikandan sirkali', 'S Manikandan'),
  ('s manikandan',       'S Manikandan')
) as a(alias, full_name)
join employees e on e.full_name = a.full_name
on conflict (alias) do nothing;

-- First person in "A & B" / "A, B" → employee id (NULL when unknown).
create or replace function gsheet_person(p text)
returns uuid language sql stable set search_path = public as $$
  select employee_id from gsheet_people
  where alias = gsheet_norm(split_part(replace(coalesce(p, ''), ',', '&'), '&', 1));
$$;

-- Sheet dates are M/D/YYYY with an optional time ("6/5/2026 5:30:00"). Invalid → NULL.
create or replace function gsheet_date(p text)
returns date language plpgsql immutable set search_path = public as $$
declare m text[];
begin
  m := regexp_match(coalesce(p, ''), '^\s*(\d{1,2})/(\d{1,2})/(\d{4})');
  if m is null then return null; end if;
  return make_date(m[3]::int, m[1]::int, m[2]::int);
exception when others then
  return null;
end;
$$;

-- -----------------------------------------------------------------------------
-- gsheet_apply_snapshot v3 — mig 225 body + formula-error healing (marked ▶).
-- -----------------------------------------------------------------------------
create or replace function gsheet_apply_snapshot(p_source text, p_tab text, p_rows jsonb, p_run_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_baseline   boolean;
  v_live       int;
  v_incoming   int;
  v_would_rm   int;
  v_skip_rm    boolean := false;
  v_inserts    int := 0;
  v_updates    int := 0;
  v_removes    int := 0;
begin
  drop table if exists _in;
  create temp table _in on commit drop as
    select r.row_key, r.project_key, r.sheet_row, r.data, r.erp_ref, md5(r.data::text) as row_hash
    from jsonb_to_recordset(p_rows) as r(row_key text, project_key text, sheet_row int, data jsonb, erp_ref text)
    where r.row_key is not null and r.row_key <> '';

  -- ▶ a cell showing a formula error keeps its last good mirrored value
  update _in i set data = h.healed, row_hash = md5(h.healed::text)
  from (
    select i2.row_key,
           jsonb_object_agg(e.key, case when e.value ~ '^#(REF!|N/A|VALUE!|DIV/0!|ERROR!|NAME\?|NUM!|NULL!)$'
                                        or e.value = 'Loading...'
                                        then coalesce(g.data ->> e.key, '') else e.value end) as healed
    from _in i2
    join gsheet_rows g on g.source_id = p_source and g.tab = p_tab and g.row_key = i2.row_key
    cross join lateral jsonb_each_text(i2.data) e
    where exists (select 1 from jsonb_each_text(i2.data) x
                  where x.value ~ '^#(REF!|N/A|VALUE!|DIV/0!|ERROR!|NAME\?|NUM!|NULL!)$' or x.value = 'Loading...')
    group by i2.row_key
  ) h
  where i.row_key = h.row_key;

  select count(*) into v_incoming from _in;
  select not exists (select 1 from gsheet_rows where source_id = p_source and tab = p_tab) into v_baseline;
  select count(*) into v_live from gsheet_rows where source_id = p_source and tab = p_tab and removed_at is null;
  select count(*) into v_would_rm
    from gsheet_rows g
    where g.source_id = p_source and g.tab = p_tab and g.removed_at is null
      and not exists (select 1 from _in i where i.row_key = g.row_key);

  if v_incoming = 0 or (v_live > 20 and v_would_rm * 2 > v_live) then
    v_skip_rm := true;
  end if;

  insert into gsheet_changes (run_id, source_id, tab, row_key, project_key, change_type, field, old_value, new_value)
  select p_run_id, p_source, p_tab, i.row_key, i.project_key, 'update', k.key, g.data ->> k.key, i.data ->> k.key
  from _in i
  join gsheet_rows g on g.source_id = p_source and g.tab = p_tab and g.row_key = i.row_key
  cross join lateral (
    select key from jsonb_object_keys(g.data || i.data) as key
  ) k
  where g.removed_at is null
    and g.row_hash <> i.row_hash
    and (g.data ->> k.key) is distinct from (i.data ->> k.key);
  get diagnostics v_updates = row_count;

  if not v_baseline then
    insert into gsheet_changes (run_id, source_id, tab, row_key, project_key, change_type, new_value)
    select p_run_id, p_source, p_tab, i.row_key, i.project_key, 'insert', i.data::text
    from _in i
    left join gsheet_rows g on g.source_id = p_source and g.tab = p_tab and g.row_key = i.row_key
    where g.row_key is null or g.removed_at is not null;
    get diagnostics v_inserts = row_count;
  end if;

  insert into gsheet_rows as g (source_id, tab, row_key, project_key, sheet_row, data, row_hash)
  select p_source, p_tab, i.row_key, i.project_key, i.sheet_row, i.data, i.row_hash from _in i
  on conflict (source_id, tab, row_key) do update set
    project_key     = excluded.project_key,
    sheet_row       = excluded.sheet_row,
    data            = excluded.data,
    row_hash        = excluded.row_hash,
    last_seen_at    = now(),
    last_changed_at = case when g.row_hash <> excluded.row_hash or g.removed_at is not null
                           then now() else g.last_changed_at end,
    removed_at      = null;

  if not v_skip_rm then
    with gone as (
      update gsheet_rows g set removed_at = now(), last_changed_at = now()
      where g.source_id = p_source and g.tab = p_tab and g.removed_at is null
        and not exists (select 1 from _in i where i.row_key = g.row_key)
      returning g.row_key, g.project_key, g.data
    )
    insert into gsheet_changes (run_id, source_id, tab, row_key, project_key, change_type, old_value)
    select p_run_id, p_source, p_tab, row_key, project_key, 'remove', data::text from gone;
    get diagnostics v_removes = row_count;
  end if;

  insert into gsheet_project_links as l (source_id, project_key, project_id, link_method)
  select distinct on (i.project_key) p_source, i.project_key, p.id, 'erp_id'
  from _in i
  join projects p on p.project_number = btrim(i.erp_ref) and p.deleted_at is null
  where i.project_key is not null and i.project_key <> '' and coalesce(btrim(i.erp_ref), '') <> ''
  order by i.project_key, i.sheet_row
  on conflict (source_id, project_key) do update
    set project_id = excluded.project_id, link_method = 'erp_id', linked_at = now()
    where l.project_id is distinct from excluded.project_id;

  insert into gsheet_project_links (source_id, project_key, project_id, link_method)
  select distinct on (k.project_key) p_source, k.project_key, pr.project_id, 'recon'
  from (select distinct project_key from _in where project_key is not null and project_key <> '') k
  join recon_sheet_projects s on s.name_norm = k.project_key
  join project_reconciliation pr on pr.matched_sheet_id = s.id
  where (pr.status = 'confirmed' or (pr.match_method = 'auto' and pr.status <> 'rejected'))
  order by k.project_key, (pr.status = 'confirmed') desc
  on conflict (source_id, project_key) do nothing;

  insert into gsheet_project_links (source_id, project_key, project_id, link_method)
  select p_source, k.project_key, min(p.id::text)::uuid, 'exact'
  from (select distinct project_key from _in where project_key is not null and project_key <> '') k
  join projects p on p.deleted_at is null
                 and gsheet_norm(coalesce(nullif(p.project_name, ''), p.customer_name)) = k.project_key
  where not exists (select 1 from gsheet_project_links l where l.source_id = p_source and l.project_key = k.project_key)
  group by k.project_key
  having count(*) = 1
  on conflict (source_id, project_key) do nothing;

  update gsheet_changes c set project_id = l.project_id
  from gsheet_project_links l
  where c.run_id = p_run_id and c.source_id = p_source and c.tab = p_tab
    and c.project_id is null and l.source_id = c.source_id and l.project_key = c.project_key;

  return jsonb_build_object(
    'tab', p_tab, 'rows', v_incoming, 'baseline', v_baseline,
    'inserts', v_inserts, 'updates', v_updates, 'removes', v_removes,
    'removes_skipped', case when v_skip_rm then v_would_rm else 0 end);
end;
$$;

revoke all on function gsheet_apply_snapshot(text, text, jsonb, uuid) from public, anon, authenticated;
grant execute on function gsheet_apply_snapshot(text, text, jsonb, uuid) to service_role;

-- -----------------------------------------------------------------------------
-- gsheet_apply_records: Tasks / Services / Activities tabs → ERP records. Sheet wins.
--   p_dry_run = true → counts of what WOULD happen, no writes.
-- -----------------------------------------------------------------------------
create or replace function gsheet_apply_records(p_source text, p_run_id uuid, p_dry_run boolean default false)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_system   uuid;
  v_manivel  uuid;
  v_out      jsonb := '{}'::jsonb;
  v_n        int;
  rec        record;
  v_id       uuid;
  v_made     int;
  -- Creations per tab per run: a big paste converges over a few 10-min cycles instead of
  -- tripping PostgREST's statement timeout (each insert fires per-row triggers).
  c_batch    constant int := 60;
begin
  if not exists (select 1 from gsheet_sources where id = p_source and apply_projects) then
    return jsonb_build_object('skipped', 'source is not the master (apply_projects = false)');
  end if;
  select id into v_system  from employees where full_name = 'Migration System' limit 1;
  select id into v_manivel from employees where full_name = 'Manivel Sellamuthu' limit 1;
  if v_system is null or v_manivel is null then
    raise exception '[gsheet_apply_records] Migration System / Manivel employee rows not found';
  end if;

  -- ---------------- desired state per sheet row ----------------
  drop table if exists _want;
  create temp table _want on commit drop as
  select r.tab, r.row_key, l.project_id,
         nullif(btrim(coalesce(r.data ->> 'Project Name', r.data ->> 'Project')), '') as project_name,
         r.data
  from gsheet_rows r
  left join gsheet_project_links l on l.source_id = r.source_id and l.project_key = r.project_key
  where r.source_id = p_source and r.tab in ('Tasks','Services','Activities') and r.removed_at is null;

  -- adopt matching ERP records on first sight (no duplicates of what the ERP already holds)
  drop table if exists _adopt;
  create temp table _adopt on commit drop as
  select distinct on (w.tab, w.row_key) w.tab, w.row_key, x.target_table, x.target_id
  from _want w
  cross join lateral (
    select 'tasks'::text as target_table, t.id as target_id from tasks t
     where w.tab = 'Tasks' and t.deleted_at is null and t.project_id = w.project_id
       and gsheet_norm(t.title) = gsheet_norm(w.data ->> 'Task Name')
    union all
    select 'project_activities', a.id from project_activities a
     where w.tab = 'Activities' and a.deleted_at is null and a.project_id = w.project_id
       and gsheet_norm(a.description) = gsheet_norm(w.data ->> 'Description')
    union all
    select 'om_service_tickets', o.id from om_service_tickets o
     where w.tab = 'Services' and o.project_id = w.project_id
       and gsheet_norm(o.title) = gsheet_norm(w.data ->> 'Task Name')
  ) x
  where w.project_id is not null
    and not exists (select 1 from gsheet_record_links k where k.source_id = p_source and k.tab = w.tab and k.row_key = w.row_key)
    and not exists (select 1 from gsheet_record_links k where k.target_table = x.target_table and k.target_id = x.target_id)
  order by w.tab, w.row_key;

  if p_dry_run then
    return jsonb_build_object(
      'dry_run', true,
      'would_adopt',  (select jsonb_object_agg(tab, n) from (select tab, count(*) n from _adopt group by tab) a),
      'would_create', (select jsonb_object_agg(tab, n) from (
                         select w.tab, count(*) n from _want w
                         where not exists (select 1 from gsheet_record_links k where k.source_id = p_source and k.tab = w.tab and k.row_key = w.row_key)
                           and not exists (select 1 from _adopt a where a.tab = w.tab and a.row_key = w.row_key)
                         group by w.tab) c),
      'would_remove', (select count(*) from gsheet_record_links k
                       where k.source_id = p_source and k.removed_at is null
                         and not exists (select 1 from _want w where w.tab = k.tab and w.row_key = k.row_key)),
      'unmapped_people', (select jsonb_agg(distinct p) from (
                           select w.data ->> 'Assigned to' p from _want w where w.tab in ('Tasks','Services')
                           union select w.data ->> 'Done By' from _want w where w.tab = 'Activities') u
                          where coalesce(btrim(p), '') <> '' and gsheet_person(p) is null));
  end if;

  insert into gsheet_record_links (source_id, tab, row_key, target_table, target_id, link_method)
  select p_source, tab, row_key, target_table, target_id, 'adopted' from _adopt;
  insert into gsheet_apply_log (run_id, source_id, project_id, action, tab, target_table, target_id)
  select p_run_id, p_source, w.project_id, 'adopt', a.tab, a.target_table, a.target_id
  from _adopt a join _want w on w.tab = a.tab and w.row_key = a.row_key;

  -- ---------------- TASKS ----------------
  drop table if exists _t;
  create temp table _t on commit drop as
  select w.row_key, k.target_id, w.project_id,
         btrim(w.data ->> 'Task Name') as title,
         concat_ws(' · ', 'From Manivel''s sheet',
                   case when w.project_id is null then 'Project: ' || w.project_name end,
                   nullif('Assigned: ' || btrim(coalesce(w.data ->> 'Assigned to', '')), 'Assigned: '),
                   nullif('Done by: '  || btrim(coalesce(w.data ->> 'Done by', '')), 'Done by: ')) as description,
         case when gsheet_blank(w.data ->> 'Notes') then null else btrim(w.data ->> 'Notes') end as remarks,
         gsheet_date(w.data ->> 'Due date') as due_date,
         coalesce(gsheet_person(w.data ->> 'Assigned to'), v_manivel) as assigned_to,
         case lower(btrim(coalesce(w.data ->> 'Status', '')))
              when 'closed' then true when 'open' then false end as done
  from _want w
  left join gsheet_record_links k on k.source_id = p_source and k.tab = w.tab and k.row_key = w.row_key
  where w.tab = 'Tasks' and coalesce(btrim(w.data ->> 'Task Name'), '') <> '';

  v_made := 0;
  for rec in select * from _t where target_id is null limit c_batch loop
    v_made := v_made + 1;
    insert into tasks (title, description, remarks, project_id, entity_type, entity_id, category, priority,
                       assigned_to, created_by, due_date, is_completed, completed_at, completed_by)
    values (rec.title, rec.description, rec.remarks, rec.project_id, 'project', rec.project_id, 'general', 'medium',
            rec.assigned_to, v_system, rec.due_date, coalesce(rec.done, false),
            case when rec.done then now() end, case when rec.done then rec.assigned_to end)
    returning id into v_id;
    insert into gsheet_record_links (source_id, tab, row_key, target_table, target_id, link_method)
    values (p_source, 'Tasks', rec.row_key, 'tasks', v_id, 'created');
    insert into gsheet_apply_log (run_id, source_id, project_id, action, tab, target_table, target_id, new_value)
    values (p_run_id, p_source, rec.project_id, 'create', 'Tasks', 'tasks', v_id, rec.title);
  end loop;

  with d as (
    select t.id, x.project_id, f.field, f.old_value, f.new_value
    from _t x join tasks t on t.id = x.target_id
    cross join lateral (values
      ('title',        t.title,               x.title),
      ('description',  t.description,         x.description),
      ('remarks',      t.remarks,             x.remarks),
      ('due_date',     t.due_date::text,      x.due_date::text),
      ('assigned_to',  t.assigned_to::text,   x.assigned_to::text),
      ('is_completed', t.is_completed::text,  x.done::text),
      ('project_id',   t.project_id::text,    x.project_id::text)
    ) f(field, old_value, new_value)
    where f.new_value is not null and f.old_value is distinct from f.new_value
  ), logged as (
    insert into gsheet_apply_log (run_id, source_id, project_id, action, tab, target_table, target_id, field, old_value, new_value)
    select p_run_id, p_source, project_id, 'update', 'Tasks', 'tasks', id, field, old_value, new_value from d
    returning target_id
  )
  update tasks t set
    title        = coalesce(x.title, t.title),
    description  = coalesce(x.description, t.description),
    remarks      = coalesce(x.remarks, t.remarks),
    due_date     = coalesce(x.due_date, t.due_date),
    assigned_to  = coalesce(x.assigned_to, t.assigned_to),
    project_id   = coalesce(x.project_id, t.project_id),
    entity_id    = coalesce(x.project_id, t.entity_id),
    is_completed = coalesce(x.done, t.is_completed),
    completed_at = case when x.done is true and not t.is_completed then now()
                        when x.done is false then null else t.completed_at end,
    completed_by = case when x.done is true and not t.is_completed then x.assigned_to
                        when x.done is false then null else t.completed_by end
  from _t x
  where t.id = x.target_id and t.id in (select distinct target_id from logged);
  get diagnostics v_n = row_count;
  v_out := v_out || jsonb_build_object('tasks_created', v_made, 'tasks_pending', (select count(*) from _t where target_id is null) - v_made, 'tasks_updated', v_n);

  -- ---------------- SERVICES → om_service_tickets ----------------
  drop table if exists _s;
  create temp table _s on commit drop as
  select w.row_key, k.target_id, w.project_id,
         case when w.project_id is null then w.project_name end as project_name_custom,
         btrim(w.data ->> 'Task Name') as title,
         concat_ws(' · ',
                   coalesce(case when gsheet_blank(w.data ->> 'Notes') then null else btrim(w.data ->> 'Notes') end, btrim(w.data ->> 'Task Name')),
                   nullif('Assigned: ' || btrim(coalesce(w.data ->> 'Assigned to', '')), 'Assigned: '),
                   nullif('Done by: '  || btrim(coalesce(w.data ->> 'Done by', '')), 'Done by: ')) as description,
         gsheet_person(w.data ->> 'Assigned to') as assigned_to,
         case lower(btrim(coalesce(w.data ->> 'Status', '')))
              when 'closed' then 'closed' when 'open' then 'open' end::ticket_status as status,
         gsheet_num(w.data ->> 'Credit Amount') as amount,
         coalesce(gsheet_date(w.data ->> 'Assigned date'), gsheet_date(w.data ->> 'Due date')) as opened_on
  from _want w
  left join gsheet_record_links k on k.source_id = p_source and k.tab = w.tab and k.row_key = w.row_key
  where w.tab = 'Services' and coalesce(btrim(w.data ->> 'Task Name'), '') <> ''
    and (w.project_id is not null or w.project_name is not null);

  v_made := 0;
  for rec in select * from _s where target_id is null limit c_batch loop
    v_made := v_made + 1;
    insert into om_service_tickets (project_id, project_name_custom, title, description, issue_type, severity,
                                    status, assigned_to, raised_by_employee, service_amount,
                                    closed_at, created_at)
    values (rec.project_id, rec.project_name_custom, rec.title, rec.description, 'other', 'medium',
            coalesce(rec.status, 'open'), rec.assigned_to, v_system, rec.amount,
            case when rec.status = 'closed' then coalesce(rec.opened_on::timestamptz + interval '6 hours 30 minutes', now()) end,
            coalesce(rec.opened_on::timestamptz + interval '6 hours 30 minutes', now()))
    returning id into v_id;
    insert into gsheet_record_links (source_id, tab, row_key, target_table, target_id, link_method)
    values (p_source, 'Services', rec.row_key, 'om_service_tickets', v_id, 'created');
    insert into gsheet_apply_log (run_id, source_id, project_id, action, tab, target_table, target_id, new_value)
    values (p_run_id, p_source, rec.project_id, 'create', 'Services', 'om_service_tickets', v_id, rec.title);
  end loop;

  with d as (
    select o.id, x.project_id, f.field, f.old_value, f.new_value
    from _s x join om_service_tickets o on o.id = x.target_id
    cross join lateral (values
      ('title',          o.title,                 x.title),
      ('description',    o.description,           x.description),
      ('status',         o.status::text,          x.status::text),
      ('assigned_to',    o.assigned_to::text,     x.assigned_to::text),
      ('service_amount', o.service_amount::text,  x.amount::text)
    ) f(field, old_value, new_value)
    where f.new_value is not null
      and (case when f.field = 'service_amount' then f.old_value::numeric is distinct from f.new_value::numeric
                else f.old_value is distinct from f.new_value end)
  ), logged as (
    insert into gsheet_apply_log (run_id, source_id, project_id, action, tab, target_table, target_id, field, old_value, new_value)
    select p_run_id, p_source, project_id, 'update', 'Services', 'om_service_tickets', id, field, old_value, new_value from d
    returning target_id
  )
  update om_service_tickets o set
    title          = coalesce(x.title, o.title),
    description    = coalesce(x.description, o.description),
    status         = coalesce(x.status, o.status),
    assigned_to    = coalesce(x.assigned_to, o.assigned_to),
    service_amount = coalesce(x.amount, o.service_amount),
    closed_at      = case when x.status = 'closed' and o.closed_at is null then now()
                          when x.status = 'open' then null else o.closed_at end
  from _s x
  where o.id = x.target_id and o.id in (select distinct target_id from logged);
  get diagnostics v_n = row_count;
  v_out := v_out || jsonb_build_object('services_created', v_made, 'services_pending', (select count(*) from _s where target_id is null) - v_made, 'services_updated', v_n);

  -- ---------------- ACTIVITIES → project_activities ----------------
  drop table if exists _a;
  create temp table _a on commit drop as
  select w.row_key, k.target_id, w.project_id,
         case when w.project_id is null then w.project_name end as project_name_custom,
         gsheet_date(w.data ->> 'Date') as activity_date,
         m.id as stage_id,
         case when m.id is null then nullif(btrim(w.data ->> 'Stage'), '') end as stage_custom,
         nullif(btrim(w.data ->> 'Done By'), '') as done_by,
         coalesce(nullif(btrim(w.data ->> 'Description'), ''), nullif(btrim(w.data ->> 'Stage'), ''), 'Activity') as description,
         nullif(regexp_replace(coalesce(w.data ->> 'SE Manpower', ''), '[^0-9]', '', 'g'), '')::int as se_count,
         nullif(regexp_replace(coalesce(w.data ->> 'Out Source Manpower', ''), '[^0-9]', '', 'g'), '')::int as os_count,
         nullif(regexp_replace(coalesce(w.data ->> 'Contractor Manpower', ''), '[^0-9]', '', 'g'), '')::int as contractor_count,
         case when gsheet_blank(w.data ->> 'Notes') then null else btrim(w.data ->> 'Notes') end as notes
  from _want w
  left join gsheet_record_links k on k.source_id = p_source and k.tab = w.tab and k.row_key = w.row_key
  left join lateral (
    select em.id from execution_milestones_master em
    where lower(em.milestone_label) = lower(btrim(w.data ->> 'Stage'))
       or lower(em.milestone_name)  = lower(btrim(w.data ->> 'Stage'))
    limit 1
  ) m on true
  where w.tab = 'Activities' and (w.project_id is not null or w.project_name is not null);

  v_made := 0;
  for rec in select * from _a where target_id is null limit c_batch loop
    v_made := v_made + 1;
    insert into project_activities (project_id, project_name_custom, activity_date, stage_id, stage_custom, done_by,
                                    description, se_count, os_count, contractor_count, notes, created_by)
    values (rec.project_id, rec.project_name_custom, rec.activity_date, rec.stage_id, rec.stage_custom, rec.done_by,
            rec.description, coalesce(rec.se_count, 0), coalesce(rec.os_count, 0), coalesce(rec.contractor_count, 0), rec.notes, v_system)
    returning id into v_id;
    insert into gsheet_record_links (source_id, tab, row_key, target_table, target_id, link_method)
    values (p_source, 'Activities', rec.row_key, 'project_activities', v_id, 'created');
    insert into gsheet_apply_log (run_id, source_id, project_id, action, tab, target_table, target_id, new_value)
    values (p_run_id, p_source, rec.project_id, 'create', 'Activities', 'project_activities', v_id, rec.description);
  end loop;

  with d as (
    select a.id, x.project_id, f.field, f.old_value, f.new_value
    from _a x join project_activities a on a.id = x.target_id
    cross join lateral (values
      ('activity_date',    a.activity_date::text,     x.activity_date::text),
      ('stage_id',         a.stage_id::text,          x.stage_id::text),
      ('stage_custom',     a.stage_custom,            x.stage_custom),
      ('done_by',          a.done_by,                 x.done_by),
      ('description',      a.description,             x.description),
      ('se_count',         a.se_count::text,          x.se_count::text),
      ('os_count',         a.os_count::text,          x.os_count::text),
      ('contractor_count', a.contractor_count::text,  x.contractor_count::text),
      ('notes',            a.notes,                   x.notes)
    ) f(field, old_value, new_value)
    where f.new_value is not null and f.old_value is distinct from f.new_value
  ), logged as (
    insert into gsheet_apply_log (run_id, source_id, project_id, action, tab, target_table, target_id, field, old_value, new_value)
    select p_run_id, p_source, project_id, 'update', 'Activities', 'project_activities', id, field, old_value, new_value from d
    returning target_id
  )
  update project_activities a set
    activity_date    = coalesce(x.activity_date, a.activity_date),
    stage_id         = coalesce(x.stage_id, a.stage_id),
    stage_custom     = coalesce(x.stage_custom, a.stage_custom),
    done_by          = coalesce(x.done_by, a.done_by),
    description      = coalesce(x.description, a.description),
    se_count         = coalesce(x.se_count, a.se_count),
    os_count         = coalesce(x.os_count, a.os_count),
    contractor_count = coalesce(x.contractor_count, a.contractor_count),
    notes            = coalesce(x.notes, a.notes)
  from _a x
  where a.id = x.target_id and a.id in (select distinct target_id from logged);
  get diagnostics v_n = row_count;
  v_out := v_out || jsonb_build_object('activities_created', v_made, 'activities_pending', (select count(*) from _a where target_id is null) - v_made, 'activities_updated', v_n);

  -- ---------------- rows removed from the sheet ----------------
  drop table if exists _gone;
  create temp table _gone on commit drop as
  select k.* from gsheet_record_links k
  where k.source_id = p_source and k.removed_at is null
    and exists (select 1 from gsheet_rows g where g.source_id = k.source_id and g.tab = k.tab and g.row_key = k.row_key and g.removed_at is not null);

  update tasks t set deleted_at = now() from _gone g where g.target_table = 'tasks' and t.id = g.target_id and t.deleted_at is null;
  update project_activities a set deleted_at = now() from _gone g where g.target_table = 'project_activities' and a.id = g.target_id and a.deleted_at is null;
  update om_service_tickets o set status = 'closed', closed_at = coalesce(o.closed_at, now()),
         resolution_notes = concat_ws(' · ', o.resolution_notes, '[removed from Manivel''s sheet]')
    from _gone g where g.target_table = 'om_service_tickets' and o.id = g.target_id and o.status <> 'closed';
  insert into gsheet_apply_log (run_id, source_id, action, tab, target_table, target_id)
  select p_run_id, p_source, 'remove', tab, target_table, target_id from _gone;
  update gsheet_record_links k set removed_at = now() from _gone g
   where k.source_id = g.source_id and k.tab = g.tab and k.row_key = g.row_key;
  -- a row that comes back re-links to (and restores) its record
  drop table if exists _back;
  create temp table _back on commit drop as
  select k.target_table, k.target_id from gsheet_record_links k
  where k.source_id = p_source and k.removed_at is not null
    and exists (select 1 from _want w where w.tab = k.tab and w.row_key = k.row_key);
  update tasks t set deleted_at = null from _back b where b.target_table = 'tasks' and t.id = b.target_id;
  update project_activities a set deleted_at = null from _back b where b.target_table = 'project_activities' and a.id = b.target_id;
  update gsheet_record_links k set removed_at = null
   where k.source_id = p_source and k.removed_at is not null
     and exists (select 1 from _want w where w.tab = k.tab and w.row_key = k.row_key);
  v_out := v_out || jsonb_build_object('removed', (select count(*) from _gone), 'adopted', (select count(*) from _adopt));

  update gsheet_changes c set review_status = 'applied', reviewed_at = now()
  where c.source_id = p_source and c.tab in ('Tasks','Services','Activities') and c.review_status = 'pending';

  return v_out;
end;
$$;

revoke all on function gsheet_apply_records(text, uuid, boolean) from public, anon, authenticated;
grant execute on function gsheet_apply_records(text, uuid, boolean) to service_role;
