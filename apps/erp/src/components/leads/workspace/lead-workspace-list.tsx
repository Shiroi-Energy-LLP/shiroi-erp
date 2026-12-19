'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Database } from '@repo/types/database';
import { SearchInput } from '@/components/search-input';
import { LeadStatusBadge } from '@/components/leads/lead-status-badge';
import { useLeadWorkspaceHref } from './use-lead-workspace-href';

type LeadStatus = Database['public']['Enums']['lead_status'];

export interface LeadWorkspaceListRow {
  id: string;
  client: string;
  project_name: string | null;
  estimated_size_kwp: number | null;
  city: string | null;
  status: LeadStatus;
}

/**
 * Left column of the /sales workspace: the same filtered page of leads the
 * table shows, as compact cards.
 */
export function LeadWorkspaceList({
  rows,
  total,
  page,
  totalPages,
}: {
  rows: LeadWorkspaceListRow[];
  total: number;
  page: number;
  totalPages: number;
}) {
  const href = useLeadWorkspaceHref();

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 space-y-2 border-b border-n-200 p-3">
        <div className="flex items-baseline justify-between">
          <Link href={href.close()} scroll={false} className="text-base font-bold text-n-950 hover:text-shiroi-gold-dark">
            Sales
          </Link>
          <span className="rounded-full bg-n-100 px-2 py-0.5 text-xs font-semibold text-n-600">
            {total.toLocaleString('en-IN')}
          </span>
        </div>
        <SearchInput placeholder="Search name or phone..." className="h-9 w-full text-sm" />
      </div>

      <ol className="min-h-0 flex-1 space-y-1.5 overflow-y-auto p-2">
        {rows.length === 0 && <li className="p-3 text-sm text-n-500">No leads match these filters.</li>}
        {rows.map((r) => {
          const active = href.openId === r.id;
          const project = r.project_name?.trim();
          return (
            <li key={r.id}>
              <Link
                href={href.open(r.id, true)}
                scroll={false}
                prefetch={false}
                aria-current={active ? 'page' : undefined}
                className={`block rounded-lg border px-3 py-2 transition-colors ${
                  active ? 'border-amber-300 bg-amber-50/70' : 'border-transparent hover:border-n-200 hover:bg-white'
                }`}
              >
                <span className="block truncate text-sm font-semibold text-n-950">
                  {r.client}
                  {r.estimated_size_kwp != null && (
                    <span className="font-normal text-n-600"> · {Number(r.estimated_size_kwp).toFixed(1)} kWp</span>
                  )}
                </span>
                <span className="block truncate text-xs text-n-500">
                  {[project && project !== r.client ? project : null, r.city].filter(Boolean).join(' · ') || '—'}
                </span>
                <span className="mt-1 block [&>span]:h-5 [&>span]:min-w-0 [&>span]:text-[10px]">
                  <LeadStatusBadge status={r.status} />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      {totalPages > 1 && (
        <div className="flex shrink-0 items-center justify-between border-t border-n-200 px-3 py-2 text-xs text-n-600">
          {page > 1 ? (
            <Link href={href.page(page - 1)} scroll={false} className="inline-flex items-center gap-0.5 hover:text-n-900">
              <ChevronLeft className="h-3.5 w-3.5" /> Prev
            </Link>
          ) : (
            <span />
          )}
          <span>
            Page {page} of {totalPages}
          </span>
          {page < totalPages ? (
            <Link href={href.page(page + 1)} scroll={false} className="inline-flex items-center gap-0.5 hover:text-n-900">
              Next <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <span />
          )}
        </div>
      )}
    </div>
  );
}
