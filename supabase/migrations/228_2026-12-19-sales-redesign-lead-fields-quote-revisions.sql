-- =============================================================================
-- Migration 228 — Sales redesign stage 3: lead fields + quote revisions (2026-12-19)
--
-- Stitch "Sales & Lead Pipeline" design, stage 3.
--
-- 1) leads: five optional columns, all NULL for existing rows (no backfill):
--      system_category   'dcr' | 'ndcr'          (DCR = domestic content)
--      mounting_type     'gp_elevated' | 'gp_low_raise' | 'mini_rail'
--                        | 'long_rails' | 'customized' | 'others'
--      alternate_phone   second mobile number
--      billing_address   free text
--      shipping_address  free text (site delivery address)
--    Not filtered or sorted in any list → no new indexes (NEVER-DO #17).
--
-- 2) lead_quote_revisions: an outside quote PDF attached to a lead with its
--    revision label, amount and status. The PDF itself is a `documents` row
--    (category 'proposal_pdf', proposal-files bucket) uploaded through the
--    existing uploadProjectDocument action; this table holds the metadata.
--    It is NOT a `proposals` row, so it never feeds the won → project cascade
--    or the closure margin band.
--    RLS: read = same roles as lead_activities_read (mig 110);
--         write = founder, marketing_manager, sales_engineer.
--
-- Additive only. After running: regenerate packages/types/database.ts
-- (CLAUDE.md "Regenerating database.ts"). The PR that adds this file carries
-- the matching database.ts entries so CI is green before the regen; the regen
-- should reproduce them.
-- Run on dev (= the live ERP database today) via SQL editor, then verify:
--   select column_name from information_schema.columns
--    where table_name = 'leads' and column_name in
--    ('system_category','mounting_type','alternate_phone','billing_address','shipping_address');
-- =============================================================================

BEGIN;

-- 1) leads columns -------------------------------------------------------------
ALTER TABLE leads
  ADD COLUMN IF NOT EXISTS system_category  TEXT NULL,
  ADD COLUMN IF NOT EXISTS mounting_type    TEXT NULL,
  ADD COLUMN IF NOT EXISTS alternate_phone  TEXT NULL,
  ADD COLUMN IF NOT EXISTS billing_address  TEXT NULL,
  ADD COLUMN IF NOT EXISTS shipping_address TEXT NULL;

ALTER TABLE leads DROP CONSTRAINT IF EXISTS leads_system_category_check;
ALTER TABLE leads ADD CONSTRAINT leads_system_category_check
  CHECK (system_category IS NULL OR system_category IN ('dcr', 'ndcr'));

ALTER TABLE leads DROP CONSTRAINT IF EXISTS leads_mounting_type_check;
ALTER TABLE leads ADD CONSTRAINT leads_mounting_type_check
  CHECK (mounting_type IS NULL OR mounting_type IN
    ('gp_elevated', 'gp_low_raise', 'mini_rail', 'long_rails', 'customized', 'others'));

COMMENT ON COLUMN leads.system_category IS 'DCR / NDCR (domestic content requirement). Mig 228.';
COMMENT ON COLUMN leads.mounting_type IS 'Structure / mounting type. Mig 228.';

-- 2) lead_quote_revisions --------------------------------------------------------
CREATE TABLE IF NOT EXISTS lead_quote_revisions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id         UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  document_id     UUID NULL REFERENCES documents(id) ON DELETE SET NULL,
  revision_label  TEXT NOT NULL CHECK (char_length(trim(revision_label)) BETWEEN 1 AND 40),
  quote_amount    NUMERIC(14,2) NOT NULL CHECK (quote_amount >= 0),
  quote_status    TEXT NOT NULL DEFAULT 'sent'
                  CHECK (quote_status IN ('draft', 'sent', 'revised', 'approved')),
  created_by      UUID NULL REFERENCES employees(id) ON DELETE SET NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_lead_quote_revisions_lead
  ON lead_quote_revisions (lead_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_lead_quote_revisions_document
  ON lead_quote_revisions (document_id);

ALTER TABLE lead_quote_revisions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS lead_quote_revisions_read ON lead_quote_revisions;
CREATE POLICY lead_quote_revisions_read ON lead_quote_revisions FOR SELECT
USING (
  (SELECT get_my_role()) = ANY (ARRAY[
    'founder'::app_role,
    'hr_manager'::app_role,
    'finance'::app_role,
    'sales_engineer'::app_role,
    'project_manager'::app_role,
    'marketing_manager'::app_role,
    'designer'::app_role
  ])
);

DROP POLICY IF EXISTS lead_quote_revisions_write ON lead_quote_revisions;
CREATE POLICY lead_quote_revisions_write ON lead_quote_revisions FOR ALL
USING (
  (SELECT get_my_role()) = ANY (ARRAY[
    'founder'::app_role,
    'marketing_manager'::app_role,
    'sales_engineer'::app_role
  ])
)
WITH CHECK (
  (SELECT get_my_role()) = ANY (ARRAY[
    'founder'::app_role,
    'marketing_manager'::app_role,
    'sales_engineer'::app_role
  ])
);

COMMIT;
