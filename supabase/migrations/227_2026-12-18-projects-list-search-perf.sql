-- =============================================================================
-- Migration 227 — Projects list + search perf (2026-12-18)
--
-- 1) projects_read: wrap get_my_role() / get_my_employee_id() in scalar
--    sub-selects so Postgres evaluates them ONCE per statement (InitPlan)
--    instead of once per row. Both are SECURITY DEFINER SQL functions, which
--    Postgres never inlines, and STABLE does NOT memoise across rows (the
--    mig 054 comment assumed it did). Mig 206 wrapped bare auth.*() calls only,
--    so these helper calls still ran per row — on every projects row the list
--    scans, and on every row the search RPC's ILIKE scans (full table).
--    Behaviour-preserving: same predicate, same role list as mig 211.
--
-- 2) pg_trgm GIN index on projects.project_name — the list search and
--    search_projects_lite ILIKE customer_name / project_name / project_number;
--    mig 190 indexed only the other two, so the OR could not use a BitmapOr and
--    fell back to a sequential scan.
--
-- No column/type changes → no database.ts regen needed.
-- Run on dev first (SQL editor), verify the /projects list + search as a
-- founder AND as a site_supervisor-type user, then prod.
-- =============================================================================

BEGIN;

DROP POLICY IF EXISTS projects_read ON projects;
CREATE POLICY projects_read ON projects FOR SELECT
  USING (
    ((SELECT get_my_role()) = ANY (ARRAY[
      'founder'::app_role, 'finance'::app_role, 'hr_manager'::app_role,
      'project_manager'::app_role, 'marketing_manager'::app_role,
      'designer'::app_role, 'purchase_officer'::app_role
    ]))
    OR (project_manager_id = (SELECT get_my_employee_id()))
    OR (site_supervisor_id = (SELECT get_my_employee_id()))
    OR (EXISTS (
      SELECT 1 FROM project_assignments pa
      WHERE pa.project_id = projects.id
        AND pa.employee_id = (SELECT get_my_employee_id())
        AND pa.unassigned_at IS NULL
    ))
    OR (((SELECT get_my_role()) = 'customer'::app_role)
        AND (customer_profile_id = (SELECT auth.uid())))
  );

CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX IF NOT EXISTS idx_projects_project_name_trgm
  ON public.projects USING gin (project_name gin_trgm_ops);

COMMIT;
