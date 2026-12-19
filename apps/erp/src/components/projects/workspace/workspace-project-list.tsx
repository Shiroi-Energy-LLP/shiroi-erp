'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectsSearchBox } from '@/components/projects/projects-search-box';
import { PROJECT_STATUS_PILL } from '@/components/projects/project-status-constants';
import { useWorkspaceHref } from './use-workspace-href';

export interface WorkspaceListRow {
  id: string;
  project_number: string;
  client_name: string;
  system_size_kwp: number | null;
  system_type: string | null;
  site_city: string | null;
  status: string;
  completion_pct: number | null;
}

const STATUS_SHORT: Record<string, string> = {
  order_received: 'Order received',
  yet_to_start: 'Yet to start',
  in_progress: 'In progress',
  completed: 'Completed',
  holding_shiroi: 'Holding (Shiroi)',
  holding_client: 'Holding (client)',
  waiting_net_metering: 'Net metering',
  meter_client_scope: 'Meter (client)',
};

const TYPE_SHORT: Record<string, string> = { on_grid: 'On-Grid', off_grid: 'Off-Grid', hybrid: 'Hybrid' };

/**
 * Left column of the workspace: the same page of projects the table shows
 * (same search / status / year filters and sort), as compact cards.
 */
export function WorkspaceProjectList({
  rows,
  total,
  page,
  totalPages,
}: {
  rows: WorkspaceListRow[];
  total: number;
  page: number;
  totalPages: number;
}) {
  const href = useWorkspaceHref();

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 space-y-2 border-b border-n-200 p-3">
        <div className="flex items-baseline justify-between">
          <Link href={href.close()} scroll={false} className="text-base font-bold text-n-950 hover:text-shiroi-gold-dark">
            Projects
          </Link>
          <span className="rounded-full bg-n-100 px-2 py-0.5 text-xs font-semibold text-n-600">
            {total.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="[&>div]:w-full">
          <ProjectsSearchBox />
        </div>
      </div>

      <ol className="min-h-0 flex-1 space-y-1.5 overflow-y-auto p-2">
        {rows.length === 0 && <li className="p-3 text-sm text-n-500">No projects match these filters.</li>}
        {rows.map((r) => {
          const active = href.openId === r.id;
          const pill = PROJECT_STATUS_PILL[r.status] ?? { pill: 'bg-n-100 text-n-700', dot: 'bg-n-500' };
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
                <span className="block truncate font-mono text-[11px] text-n-500">{r.project_number}</span>
                <span className="block truncate text-sm font-semibold text-n-950">
                  {r.client_name}
                  {r.system_size_kwp != null && <span className="font-normal text-n-600"> · {r.system_size_kwp} kWp</span>}
                </span>
                <span className="block truncate text-xs text-n-500">
                  {[r.system_type ? TYPE_SHORT[r.system_type] ?? r.system_type : null, r.site_city].filter(Boolean).join(' · ')}
                </span>
                <span className="mt-1 flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${pill.pill}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${pill.dot}`} aria-hidden />
                    {STATUS_SHORT[r.status] ?? r.status}
                  </span>
                  <span className="text-xs font-semibold text-n-600">{r.completion_pct ?? 0}%</span>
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
