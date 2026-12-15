'use client';

import * as React from 'react';
import { Button } from '@repo/ui';
import { SearchX, Inbox } from 'lucide-react';

/** URL keys that shape the view but don't narrow the rows. */
const NON_FILTER_KEYS = new Set(['sort', 'dir', 'page', 'view', 'pageSize', 'per_page', 'cols']);

const PLURALS: Record<string, string> = {
  po: 'purchase orders',
  bom_item: 'BOM items',
  company: 'companies',
  companies: 'companies',
};

/** Turns an entity key like "bom_item" into words staff use, e.g. "BOM items". */
export function entityLabel(entityType: string, count = 2): string {
  const plural = PLURALS[entityType] ?? (() => {
    const words = entityType.replace(/_/g, ' ');
    return words.endsWith('s') ? words : `${words}s`;
  })();
  if (count !== 1) return plural;
  if (plural === 'companies') return 'company';
  return plural.endsWith('s') ? plural.slice(0, -1) : plural;
}

/** True when the URL narrows the rows (search or any filter), not just sort or paging. */
export function hasActiveFilters(params: URLSearchParams): boolean {
  for (const [key, value] of params.entries()) {
    if (!NON_FILTER_KEYS.has(key) && value !== '') return true;
  }
  return false;
}

interface TableEmptyStateProps {
  entityType: string;
  filtered: boolean;
  page: number;
  onClearFilters: () => void;
  onFirstPage: () => void;
}

/**
 * Empty-table content that says *why* there are no rows (business-app-ux FL14):
 * filters hid everything, the page number ran past the end, or nothing exists yet.
 */
export function TableEmptyState({ entityType, filtered, page, onClearFilters, onFirstPage }: TableEmptyStateProps) {
  const label = entityLabel(entityType);

  if (page > 1) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <p className="text-sm text-n-700">There are no more {label} on this page.</p>
        <Button variant="ghost" size="sm" onClick={onFirstPage}>Go to the first page</Button>
      </div>
    );
  }

  if (filtered) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <SearchX className="h-6 w-6 text-n-500" aria-hidden="true" />
        <p className="text-sm font-semibold text-n-800">No {label} match your search or filters</p>
        <p className="max-w-sm text-sm text-n-600">Check the spelling, or clear the filters to see every record.</p>
        <Button variant="ghost" size="sm" onClick={onClearFilters}>Clear filters</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2 py-12 text-center">
      <Inbox className="h-6 w-6 text-n-500" aria-hidden="true" />
      <p className="text-sm font-semibold text-n-800">No {label} yet</p>
      <p className="max-w-sm text-sm text-n-600">New {label} will show here as soon as they are added.</p>
    </div>
  );
}
