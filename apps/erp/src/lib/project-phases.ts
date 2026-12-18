/**
 * Project detail navigation model — the 12 workflow steps grouped into
 * 4 phases, plus the extra (non-step) views reachable from the drawer.
 *
 * Pure constants + helpers, no server imports, so both the client nav
 * components and the server layout can import from here (NEVER-DO #21).
 * Each step keeps its existing `?tab=` value so old links keep working.
 */

export interface ProjectStep {
  /** 1-based position in the 12-step workflow */
  number: number;
  label: string;
  /** Value of the `?tab=` query param on /projects/[id] */
  tab: string;
}

export interface ProjectPhase {
  key: string;
  number: number;
  label: string;
  steps: ProjectStep[];
}

export const PROJECT_PHASES: ProjectPhase[] = [
  {
    key: 'pre_construction',
    number: 1,
    label: 'Pre-Construction',
    steps: [
      { number: 1, label: 'Details', tab: 'details' },
      { number: 2, label: 'Survey', tab: 'survey' },
      { number: 3, label: 'BOI', tab: 'bom' },
      { number: 4, label: 'BOQ', tab: 'boq' },
    ],
  },
  {
    key: 'implementation',
    number: 2,
    label: 'Implementation',
    steps: [
      { number: 5, label: 'Delivery', tab: 'delivery' },
      { number: 6, label: 'Execution', tab: 'execution' },
      { number: 7, label: 'Actuals', tab: 'actuals' },
      { number: 8, label: 'QC', tab: 'qc' },
    ],
  },
  {
    key: 'handover',
    number: 3,
    label: 'Handover',
    steps: [
      { number: 9, label: 'Liaison', tab: 'liaison' },
      { number: 10, label: 'Commissioning', tab: 'commissioning' },
    ],
  },
  {
    key: 'post_care',
    number: 4,
    label: 'Post-Care & Docs',
    steps: [
      { number: 11, label: 'Free AMC', tab: 'amc' },
      { number: 12, label: 'Documents', tab: 'documents' },
    ],
  },
];

export const PROJECT_STEPS: ProjectStep[] = PROJECT_PHASES.flatMap((p) => p.steps);

/** Views that are not workflow steps; listed under "More" in the drawer. */
export const PROJECT_EXTRA_VIEWS: { label: string; tab: string }[] = [
  { label: 'Invoices', tab: 'finance' },
  { label: 'Progress', tab: 'completion' },
  { label: 'Materials', tab: 'materials' },
  { label: 'DC Certificates', tab: 'certificates' },
  { label: 'Performance', tab: 'performance' },
];

export function findPhaseForTab(tab: string | null): ProjectPhase | null {
  if (!tab) return null;
  return PROJECT_PHASES.find((p) => p.steps.some((s) => s.tab === tab)) ?? null;
}

export function countCompletedSteps(
  steps: ProjectStep[],
  completedStages: Record<string, boolean>,
): number {
  return steps.filter((s) => !!completedStages[s.tab]).length;
}

/** First step (in workflow order) that is not yet complete, or null if all are. */
export function findNextPendingStep(
  completedStages: Record<string, boolean>,
): ProjectStep | null {
  return PROJECT_STEPS.find((s) => !completedStages[s.tab]) ?? null;
}
