/**
 * Option lists for the lead fields added in mig 228 (Sales redesign stage 3).
 * Pure constants — safe for client components (NEVER-DO #21).
 */

export const SYSTEM_CATEGORY_OPTIONS = [
  { value: 'dcr', label: 'DCR' },
  { value: 'ndcr', label: 'NDCR' },
] as const;
export type SystemCategory = (typeof SYSTEM_CATEGORY_OPTIONS)[number]['value'];

export const MOUNTING_TYPE_OPTIONS = [
  { value: 'gp_elevated', label: 'GP Elevated' },
  { value: 'gp_low_raise', label: 'GP Low Raise' },
  { value: 'mini_rail', label: 'Mini Rail' },
  { value: 'long_rails', label: 'Long Rails' },
  { value: 'customized', label: 'Customized' },
  { value: 'others', label: 'Others' },
] as const;
export type MountingType = (typeof MOUNTING_TYPE_OPTIONS)[number]['value'];

export const QUOTE_STATUS_OPTIONS = [
  { value: 'sent', label: 'Sent' },
  { value: 'draft', label: 'Draft' },
  { value: 'approved', label: 'Approved' },
  { value: 'revised', label: 'Revised' },
] as const;
export type QuoteRevisionStatus = (typeof QUOTE_STATUS_OPTIONS)[number]['value'];

export function optionLabel(
  options: readonly { value: string; label: string }[],
  value: string | null | undefined,
): string | null {
  if (!value) return null;
  return options.find((o) => o.value === value)?.label ?? value;
}

export function isSystemCategory(v: string): v is SystemCategory {
  return SYSTEM_CATEGORY_OPTIONS.some((o) => o.value === v);
}
export function isMountingType(v: string): v is MountingType {
  return MOUNTING_TYPE_OPTIONS.some((o) => o.value === v);
}
export function isQuoteRevisionStatus(v: string): v is QuoteRevisionStatus {
  return QUOTE_STATUS_OPTIONS.some((o) => o.value === v);
}
