import { createClient } from '@repo/supabase/server';
import type { Database } from '@repo/types/database';

type ProjectStatus = Database['public']['Enums']['project_status'];

export interface ProjectFilters {
  /** Multi-select: rows matching ANY of these statuses (single-element array = old behavior) */
  status?: ProjectStatus[];
  search?: string;
  fy?: string;
  page?: number;
  pageSize?: number;
  sort?: string;
  dir?: 'asc' | 'desc';
}

export interface ProjectStatusSummaryRow {
  status: string; // a project_status value, or 'TOTAL' for the grand-total row
  project_count: number;
  total_kwp: number;
}

/**
 * Per-status counts + summed system size for the projects-list header, FY-filtered
 * with the same order_date/created_at logic the list uses. Includes a 'TOTAL' row
 * (SQL GROUPING SETS) so the total system size never touches JS (NEVER-DO #12).
 */
export async function getProjectStatusSummary(fy?: string): Promise<ProjectStatusSummaryRow[]> {
  const op = '[getProjectStatusSummary]';
  const supabase = await createClient();
  const { data, error } = await supabase.rpc('get_project_status_summary', { p_fy: fy ?? undefined });
  if (error) {
    console.error(`${op} Failed:`, { code: error.code, message: error.message, fy });
    return [];
  }
  return (data ?? []).map((r: { status: string; project_count: number; total_kwp: number | string }) => ({
    status: r.status,
    project_count: Number(r.project_count ?? 0),
    total_kwp: Number(r.total_kwp ?? 0),
  }));
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Wraps free text as a double-quoted PostgREST `ilike` operand matching
 * `%text%`. Inside double quotes PostgREST treats `,` `.` `:` `(` `)` as literal;
 * only `"` and `\` need a backslash escape. Returns null for blank input.
 */
export function quotePostgrestLike(raw: string): string | null {
  const trimmed = raw.trim().slice(0, 100);
  if (!trimmed) return null;
  const escaped = trimmed.replace(/[\\"]/g, (c) => `\\${c}`);
  return `"%${escaped}%"`;
}

export interface ProjectSearchHit {
  id: string;
  project_number: string | null;
  customer_name: string | null;
  project_name: string | null;
}

/**
 * Typeahead hits for the Projects search box ("Customer – Project Name").
 * Served by GET /api/projects/search (a route handler, not a server action:
 * Next.js runs server actions one at a time and queues router navigations
 * behind them, so an action here made every keystroke wait on the previous one).
 */
export async function searchProjectsTypeahead(query: string, limit = 8): Promise<ProjectSearchHit[]> {
  const op = '[searchProjectsTypeahead]';
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];
  const supabase = await createClient();
  const { data, error } = await supabase.rpc('search_projects_lite', {
    p_query: trimmed,
    p_limit: limit,
  });
  if (error) {
    console.error(`${op} RPC failed:`, { code: error.code, message: error.message, timestamp: new Date().toISOString() });
    return [];
  }
  if (!data) return [];
  return data.map((r) => ({
    id: r.id,
    project_number: r.project_number,
    customer_name: r.customer_name,
    project_name: r.project_name,
  }));
}

export async function getProjects(filters: ProjectFilters = {}): Promise<PaginatedResult<any>> {
  const op = '[getProjects]';
  console.log(`${op} Starting`);
  const supabase = await createClient();

  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? 50;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from('projects')
    .select(
      'id, project_number, customer_name, system_type, system_size_kwp, status, completion_pct, planned_start_date, planned_end_date, actual_start_date, actual_end_date, next_followup_date, created_at, project_manager_id, ceig_required, ceig_cleared, contracted_value, site_city, advance_amount, customer_phone, notes, project_name, company_id, employees!projects_project_manager_id_fkey(full_name), companies!projects_company_id_fkey(name)',
      { count: 'estimated' },
    )
    .is('deleted_at', null);

  // Dynamic sort. Status sorts by the generated status_rank column (mig 212)
  // so 'completed' lands last instead of following enum declaration order.
  const requestedSort = filters.sort ?? 'created_at';
  const sortCol = requestedSort === 'status' ? 'status_rank' : requestedSort;
  const sortAsc = filters.dir === 'asc';
  query = query.order(sortCol, { ascending: sortAsc });

  if (filters.status && filters.status.length > 0) query = query.in('status', filters.status);
  if (filters.fy && /^\d{4}-\d{2}$/.test(filters.fy)) {
    const startYear = parseInt(filters.fy.slice(0, 4), 10);
    const fyFrom = `${startYear}-04-01`;
    const fyTo = `${startYear + 1}-04-01`;
    // Internally generated dates — safe to interpolate (not user text).
    query = query.or(
      `and(order_date.gte.${fyFrom},order_date.lt.${fyTo}),and(order_date.is.null,created_at.gte.${fyFrom},created_at.lt.${fyTo})`,
    );
  }
  if (filters.search) {
    // Perf (2026-12-18): one round-trip instead of two. This used to call the
    // search_projects_lite RPC for up to 500 ids, then re-query projects with a
    // ~19 KB `id=in.(...)` URL. Now the ILIKE runs inline (trigram-indexed, mig
    // 190 + 227). Injection-safe: the term is passed as a double-quoted
    // PostgREST value, so `,` `.` `(` `)` `:` in user text can't break out.
    const term = quotePostgrestLike(filters.search);
    if (term) {
      query = query.or(
        `customer_name.ilike.${term},project_name.ilike.${term},project_number.ilike.${term}`,
      );
    }
  }

  query = query.range(from, to);

  const { data, error, count } = await query;
  if (error) {
    console.error(`${op} Query failed:`, { code: error.code, message: error.message });
    throw new Error(`Failed to load projects: ${error.message}`);
  }

  const total = count ?? 0;
  const rows = (data ?? []).map((p) => {
    const co = p.companies as { name: string } | null;
    return {
      ...p,
      company_name: co?.name ?? null,
      client_name: co?.name?.trim() || p.customer_name?.trim() || '—',
    };
  });
  return { data: rows, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}

/**
 * Lightweight project header — only fields needed for the layout header bar.
 * Used by projects/[id]/layout.tsx to avoid the expensive full getProject() call.
 */
export async function getProjectHeader(id: string) {
  const op = '[getProjectHeader]';
  console.log(`${op} Starting for: ${id}`);
  if (!id) throw new Error(`${op} Missing required parameter: id`);

  const supabase = await createClient();
  // Use maybeSingle() so that RLS-filtered / missing rows return null
  // instead of throwing PGRST116 ("Cannot coerce the result to a single JSON object")
  const { data, error } = await supabase
    .from('projects')
    .select('id, project_number, customer_name, status, system_size_kwp, system_type, contracted_value, completion_pct, ceig_required, ceig_cleared, automation_paused, boi_locked, boq_completed, commissioned_date, site_city, site_state')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error(`${op} Query failed:`, { code: error.code, message: error.message, id });
    throw new Error(`Failed to load project header: ${error.message}`);
  }
  if (!data) {
    console.warn(`${op} Not found or RLS-filtered:`, { id });
    return null;
  }
  return data;
}

export async function getProject(id: string) {
  const op = '[getProject]';
  console.log(`${op} Starting for: ${id}`);
  if (!id) throw new Error(`${op} Missing required parameter: id`);

  const supabase = await createClient();
  // Use maybeSingle() so that RLS-filtered / missing rows return null
  // instead of throwing PGRST116 ("Cannot coerce the result to a single JSON object").
  // The page calls notFound() when this returns null.
  const { data, error } = await supabase
    .from('projects')
    // Perf audit: the project detail (Details tab) — getProject's only caller — reads
    // only scalar columns (via `*`). The 5 nested embeds this used to pull
    // (project_milestones+components, project_delay_log+joins, project_change_orders+joins,
    // plus the two employee joins) are all unused here; the milestones/delays/change-order
    // sub-routes and the layout header fetch their own data. Dropping them removes the
    // module's heaviest embed fan-out from the detail page.
    .select('*')
    .eq('id', id)
    .is('deleted_at', null)
    .maybeSingle();

  if (error) {
    console.error(`${op} Query failed:`, { code: error.code, message: error.message, id });
    throw new Error(`Failed to load project: ${error.message}`);
  }
  if (!data) {
    console.warn(`${op} Not found or RLS-filtered:`, { id });
    return null;
  }
  return data;
}

export async function getProjectMilestones(projectId: string) {
  const op = '[getProjectMilestones]';
  console.log(`${op} Starting for: ${projectId}`);
  if (!projectId) throw new Error(`${op} Missing required parameter: projectId`);

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('project_milestones')
    .select('*, project_completion_components(*)')
    .eq('project_id', projectId)
    .order('milestone_order', { ascending: true });

  if (error) {
    console.error(`${op} Query failed:`, { code: error.code, message: error.message, projectId });
    throw new Error(`Failed to load milestones: ${error.message}`);
  }
  return data ?? [];
}

export async function getProjectDelays(projectId: string) {
  const op = '[getProjectDelays]';
  console.log(`${op} Starting for: ${projectId}`);
  if (!projectId) throw new Error(`${op} Missing required parameter: projectId`);

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('project_delay_log')
    .select(
      '*, employees!project_delay_log_logged_by_fkey(full_name), project_milestones!project_delay_log_milestone_id_fkey(milestone_name)',
    )
    .eq('project_id', projectId)
    .order('delay_start_date', { ascending: false });

  if (error) {
    console.error(`${op} Query failed:`, { code: error.code, message: error.message, projectId });
    throw new Error(`Failed to load delays: ${error.message}`);
  }
  return data ?? [];
}

export async function getProjectChangeOrders(projectId: string) {
  const op = '[getProjectChangeOrders]';
  console.log(`${op} Starting for: ${projectId}`);
  if (!projectId) throw new Error(`${op} Missing required parameter: projectId`);

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('project_change_orders')
    .select(
      '*, preparer:employees!project_change_orders_prepared_by_fkey(full_name), approver:employees!project_change_orders_approved_by_internal_fkey(full_name)',
    )
    .eq('project_id', projectId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error(`${op} Query failed:`, { code: error.code, message: error.message, projectId });
    throw new Error(`Failed to load change orders: ${error.message}`);
  }
  return data ?? [];
}

export async function getProjectQCInspections(projectId: string) {
  const op = '[getProjectQCInspections]';
  console.log(`${op} Starting for: ${projectId}`);
  if (!projectId) throw new Error(`${op} Missing required parameter: projectId`);

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('qc_gate_inspections')
    .select(
      '*, employees!qc_gate_inspections_inspected_by_fkey(full_name), project_milestones!qc_gate_inspections_milestone_id_fkey(milestone_name)',
    )
    .eq('project_id', projectId)
    .order('gate_number', { ascending: true });

  if (error) {
    console.error(`${op} Query failed:`, { code: error.code, message: error.message, projectId });
    throw new Error(`Failed to load QC inspections: ${error.message}`);
  }
  return data ?? [];
}

// ── At-Site Design Queue ─────────────────────────────────────────────────────

/**
 * Returns projects that have been explicitly flagged as needing the design
 * team's at-site layout work (needs_site_design = TRUE), oldest-first
 * (FIFO: the PM who waited longest gets served first).
 */
export interface ProjectNeedingSiteDesign {
  id: string;
  project_number: string;
  customer_name: string;
  system_size_kwp: number | null;
  needs_site_design_requested_at: string | null;
  needs_site_design_note: string | null;
  requested_by_name: string | null;
}

export async function getProjectsNeedingSiteDesign(): Promise<ProjectNeedingSiteDesign[]> {
  const op = '[getProjectsNeedingSiteDesign]';
  console.log(`${op} Starting`);

  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('projects')
      .select(
        'id, project_number, customer_name, system_size_kwp, needs_site_design_requested_at, needs_site_design_note, employees!projects_needs_site_design_requested_by_fkey(full_name)',
      )
      .eq('needs_site_design', true)
      .is('deleted_at', null)
      .order('needs_site_design_requested_at', { ascending: true });

    if (error) {
      console.error(`${op} Query failed`, {
        code: error.code,
        message: error.message,
        timestamp: new Date().toISOString(),
      });
      return [];
    }

    return (data ?? []).map((row) => {
      const emp = row.employees as { full_name: string } | null;
      return {
        id: row.id,
        project_number: row.project_number,
        customer_name: row.customer_name,
        system_size_kwp: row.system_size_kwp ?? null,
        needs_site_design_requested_at: row.needs_site_design_requested_at ?? null,
        needs_site_design_note: row.needs_site_design_note ?? null,
        requested_by_name: emp?.full_name ?? null,
      };
    });
  } catch (e) {
    console.error(`${op} Unexpected error`, {
      error: e instanceof Error ? e.message : String(e),
      timestamp: new Date().toISOString(),
    });
    return [];
  }
}

type CustomerSegment = Database['public']['Enums']['customer_segment'];
type SystemType = Database['public']['Enums']['system_type'];

export async function getMilestoneWeights(segment: CustomerSegment, systemType: SystemType) {
  const op = '[getMilestoneWeights]';
  console.log(`${op} Starting for: ${segment}, ${systemType}`);

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('project_milestone_weights')
    .select('milestone_name, weight_pct')
    .eq('segment', segment)
    .eq('system_type', systemType)
    .eq('is_active', true)
    .order('milestone_name');

  if (error) {
    console.error(`${op} Query failed:`, { code: error.code, message: error.message });
    throw new Error(`Failed to load milestone weights: ${error.message}`);
  }
  return data ?? [];
}

/** Linked primary contact for the Details tab's Customer box (null when unlinked / not visible). */
export async function getProjectPrimaryContact(
  contactId: string | null,
): Promise<{ id: string; name: string; phone: string | null; email: string | null } | null> {
  const op = '[getProjectPrimaryContact]';
  if (!contactId) return null;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('contacts')
    .select('id, name, phone, email')
    .eq('id', contactId)
    .maybeSingle();
  if (error) {
    console.error(`${op} Query failed:`, { contactId, error, timestamp: new Date().toISOString() });
    return null;
  }
  if (!data) return null;
  return data;
}

/** The project's originating lead id (for the Documents tab's lead files). */
export async function getProjectLeadId(projectId: string): Promise<string | null> {
  const op = '[getProjectLeadId]';
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('projects')
    .select('lead_id')
    .eq('id', projectId)
    .maybeSingle();
  if (error) {
    console.error(`${op} Query failed:`, { projectId, error, timestamp: new Date().toISOString() });
    return null;
  }
  if (!data) return null;
  return data.lead_id ?? null;
}
