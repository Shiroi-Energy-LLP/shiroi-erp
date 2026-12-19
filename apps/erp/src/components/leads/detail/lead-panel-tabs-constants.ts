/** Tabs of the /sales workspace lead panel (?ltab=). Client-safe constants. */
export const LEAD_PANEL_TABS = [
  { key: 'details', label: 'Details' },
  { key: 'activities', label: 'Activities' },
  { key: 'tasks', label: 'Task' },
  { key: 'proposal', label: 'Quote' },
  { key: 'files', label: 'Files' },
  { key: 'payments', label: 'Payments' },
] as const;

export type LeadPanelTab = (typeof LEAD_PANEL_TABS)[number]['key'];
