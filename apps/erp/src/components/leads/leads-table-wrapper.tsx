'use client';

import * as React from 'react';
import { DataTable } from '@/components/data-table';
import { LEAD_COLUMNS } from '@/components/data-table/column-config';
import { updateCellValue } from '@/lib/inline-edit-actions';
import { BulkActionBar } from '@/components/leads/bulk-action-bar';
import { renderLeadListCell } from '@/components/leads/leads-list-cells';

interface Employee {
  id: string;
  full_name: string;
}

interface LeadsTableWrapperProps {
  data: any[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  sortColumn?: string;
  sortDirection?: string;
  currentFilters: Record<string, string>;
  views: any[];
  activeViewId: string | null;
  visibleColumns: string[];
  employees: Employee[];
  /**
   * Channel-partner options for the Referrer column's inline select. Loaded
   * server-side on the /sales page so the dropdown opens instantly without
   * a client-side round-trip. Empty string value = "no referrer". Optional
   * because the legacy /leads page doesn't pre-fetch partners (it falls
   * back to a single "—" option — referrer-edit there is best-effort).
   */
  partnerOptions?: { value: string; label: string }[];
}

export function LeadsTableWrapper({
  data,
  total,
  page,
  pageSize,
  totalPages,
  sortColumn,
  sortDirection,
  currentFilters,
  views,
  activeViewId,
  visibleColumns,
  employees,
  partnerOptions = [],
}: LeadsTableWrapperProps) {
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  async function handleCellEdit(rowId: string, field: string, value: string | number | null) {
    // The Referrer column shows a joined display string; its underlying DB
    // column is channel_partner_id. Translate before writing. Empty-string
    // "no referrer" choice maps to NULL.
    if (field === 'referrer') {
      const normalized = value === '' ? null : value;
      return updateCellValue({ entityType: 'leads', rowId, field: 'channel_partner_id', value: normalized });
    }
    return updateCellValue({ entityType: 'leads', rowId, field, value });
  }

  const selectedLeads = React.useMemo(
    () =>
      data
        .filter((row) => selectedIds.includes(row.id))
        .map((row) => ({
          id: row.id as string,
          customer_name: row.customer_name as string,
          phone: row.phone as string,
          status: row.status as string,
        })),
    [data, selectedIds],
  );

  return (
    <DataTable
      containedScroll
      entityType="leads"
      allColumns={LEAD_COLUMNS}
      visibleColumns={visibleColumns}
      data={data}
      total={total}
      page={page}
      pageSize={pageSize}
      totalPages={totalPages}
      sortColumn={sortColumn}
      sortDirection={sortDirection}
      currentFilters={currentFilters}
      views={views}
      activeViewId={activeViewId}
      linkPrefix="/sales"
      linkField="customer_project"
      prefetch={false}
      onSelectionChange={setSelectedIds}
      selectedIds={selectedIds}
      onCellEdit={handleCellEdit}
      dynamicOptions={{ referrer: partnerOptions }}
      customCell={renderLeadListCell}
      bulkActions={
        selectedIds.length > 0 ? (
          <BulkActionBar
            selectedIds={selectedIds}
            selectedLeads={selectedLeads}
            employees={employees}
            onClear={() => setSelectedIds([])}
            onActionComplete={() => setSelectedIds([])}
          />
        ) : null
      }
    />
  );
}
