/** Shared, client-safe project status display constants (no server imports). */

/** Soft pill + dot colours per project status (list view). */
export const PROJECT_STATUS_PILL: Record<string, { pill: string; dot: string }> = {
  order_received: { pill: 'bg-blue-50 text-blue-700', dot: 'bg-blue-600' },
  yet_to_start: { pill: 'bg-n-100 text-n-700', dot: 'bg-n-500' },
  in_progress: { pill: 'bg-amber-50 text-amber-800', dot: 'bg-amber-500' },
  completed: { pill: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-600' },
  holding_shiroi: { pill: 'bg-orange-50 text-orange-700', dot: 'bg-orange-500' },
  holding_client: { pill: 'bg-red-50 text-red-700', dot: 'bg-red-500' },
  waiting_net_metering: { pill: 'bg-purple-50 text-purple-700', dot: 'bg-purple-600' },
  meter_client_scope: { pill: 'bg-sky-50 text-sky-700', dot: 'bg-sky-600' },
};

/** Sentence-case status labels for pills. */
export const PROJECT_STATUS_LABEL: Record<string, string> = {
  order_received: 'Order received',
  yet_to_start: 'Yet to start',
  in_progress: 'In progress',
  completed: 'Completed',
  holding_shiroi: 'Holding from Shiroi',
  holding_client: 'Holding from client',
  waiting_net_metering: 'Waiting for net metering',
  meter_client_scope: 'Meter - client scope',
};
