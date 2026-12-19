import type { Database } from '@repo/types/database';

type LeadStatus = Database['public']['Enums']['lead_status'];

/**
 * Stage grid ("Gantt view") on /sales — pure helpers, no server imports, so
 * the client toggle and the server grid can both use them (NEVER-DO #21).
 */

/** The 10 columns of the stage grid, in pipeline order. */
export const STAGE_GRID_COLUMNS: { status: LeadStatus; label: string }[] = [
  { status: 'contacted', label: 'Contacted' },
  { status: 'quick_quote_sent', label: 'Quick Quote' },
  { status: 'site_survey_scheduled', label: 'Survey Sch.' },
  { status: 'site_survey_done', label: 'Survey Done' },
  { status: 'design_in_progress', label: 'Design Prog.' },
  { status: 'design_confirmed', label: 'Design Conf.' },
  { status: 'detailed_proposal_sent', label: 'Proposal' },
  { status: 'negotiation', label: 'Negotiation' },
  { status: 'closure_soon', label: 'Closure' },
  { status: 'won', label: 'Won' },
];

export type StageCellState = 'done' | 'current' | 'none';

const PATH_A: LeadStatus[] = ['contacted', 'quick_quote_sent'];
const PATH_B: LeadStatus[] = [
  'contacted',
  'site_survey_scheduled',
  'site_survey_done',
  'design_in_progress',
  'design_confirmed',
  'detailed_proposal_sent',
];
const TAIL: LeadStatus[] = ['negotiation', 'closure_soon'];
const PATH_B_ONLY = new Set<LeadStatus>(PATH_B.slice(1));

/**
 * Which grid stages a lead has reached.
 *
 * Stages come from the lead's status history plus its current status. A lead
 * that skipped steps (created straight into a later stage, or moved by a bulk
 * edit) has the earlier steps of its path filled in: Path A (Quick Quote) when
 * its history has a quick quote and no detailed-path stage, otherwise Path B.
 * Lost / On Hold leads show only the stages they actually reached.
 */
export function computeStageProgress(
  status: LeadStatus,
  history: readonly LeadStatus[],
): Record<string, StageCellState> {
  const reached = new Set<LeadStatus>(history);
  reached.add(status);

  const onPathB = [...reached].some((s) => PATH_B_ONLY.has(s));
  const isPathA = !onPathB && reached.has('quick_quote_sent');

  const stopped = status === 'lost' || status === 'on_hold';
  if (!stopped) {
    const prefix = isPathA ? PATH_A : PATH_B;
    const prefixIdx = prefix.indexOf(status);
    const tailIdx = TAIL.indexOf(status);
    if (prefixIdx > 0) {
      prefix.slice(0, prefixIdx).forEach((s) => reached.add(s));
    } else if (tailIdx >= 0 || status === 'won') {
      // Negotiation / closure / won: the whole path before it is done. The tail
      // stages before the current one are filled only when the lead is in the
      // tail, since a lead can go straight from a quote to won.
      prefix.forEach((s) => reached.add(s));
      if (tailIdx > 0) TAIL.slice(0, tailIdx).forEach((s) => reached.add(s));
    }
  }

  const result: Record<string, StageCellState> = {};
  for (const { status: col } of STAGE_GRID_COLUMNS) {
    if (col === status && status !== 'won') result[col] = 'current';
    else result[col] = reached.has(col) ? 'done' : 'none';
  }
  return result;
}

/** ?mode= on /sales: 'list' (default table) or 'stages' (stage grid). */
export type SalesViewMode = 'list' | 'stages';

export function parseSalesViewMode(raw: string | undefined): SalesViewMode {
  return raw === 'stages' ? 'stages' : 'list';
}
