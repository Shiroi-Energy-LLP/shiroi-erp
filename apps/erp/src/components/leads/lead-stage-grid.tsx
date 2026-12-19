import Link from 'next/link';
import { Check } from 'lucide-react';
import type { Database } from '@repo/types/database';
import { LeadStatusBadge } from '@/components/leads/lead-status-badge';
import { STAGE_GRID_COLUMNS, computeStageProgress } from '@/lib/lead-stage-progress';

type LeadStatus = Database['public']['Enums']['lead_status'];

export interface StageGridLead {
  id: string;
  customer_name: string;
  company_name: string | null;
  project_name: string | null;
  estimated_size_kwp: number | null;
  status: LeadStatus;
}

interface LeadStageGridProps {
  leads: StageGridLead[];
  history: Record<string, LeadStatus[]>;
  total: number;
  page: number;
  totalPages: number;
  /** Current search params, used to build the pagination links. */
  params: Record<string, string>;
}

const STOPPED: LeadStatus[] = ['lost', 'on_hold'];

/**
 * Stage grid ("Gantt view") on /sales: one row per lead, one column per
 * pipeline stage, a tick on each stage the lead has reached. Same filters
 * and paging as the list view.
 */
export function LeadStageGrid({ leads, history, total, page, totalPages, params }: LeadStageGridProps) {
  function openHref(id: string) {
    const sp = new URLSearchParams(params);
    sp.delete('page');
    if (page > 1) sp.set('page', String(page));
    sp.set('open', id);
    return `/sales?${sp.toString()}`;
  }

  function pageHref(p: number) {
    const sp = new URLSearchParams(params);
    sp.set('page', String(p));
    return `/sales?${sp.toString()}`;
  }

  return (
    <div className="flex h-full min-h-0 flex-col rounded-lg border border-n-200 bg-white">
      <div className="min-h-0 flex-1 overflow-auto">
        <table className="w-full border-collapse text-sm">
          <thead className="sticky top-0 z-10 bg-n-50">
            <tr className="border-b border-n-200">
              <th className="sticky left-0 z-20 min-w-[14rem] bg-n-50 px-3 py-2 text-left text-xs font-semibold text-n-600">
                Client / Project
              </th>
              {STAGE_GRID_COLUMNS.map((c) => (
                <th
                  key={c.status}
                  scope="col"
                  className="whitespace-nowrap px-2 py-2 text-center text-xs font-semibold text-n-600"
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 && (
              <tr>
                <td colSpan={STAGE_GRID_COLUMNS.length + 1} className="px-3 py-10 text-center text-sm text-n-500">
                  No leads match these filters.
                </td>
              </tr>
            )}
            {leads.map((lead) => {
              const progress = computeStageProgress(lead.status, history[lead.id] ?? []);
              const client = lead.company_name ?? lead.customer_name;
              const project = lead.project_name?.trim();
              const stopped = STOPPED.includes(lead.status);
              return (
                <tr key={lead.id} className="border-b border-n-100 hover:bg-n-50/60">
                  <td className="sticky left-0 z-[1] bg-white px-3 py-2">
                    <Link href={openHref(lead.id)} prefetch={false} scroll={false} className="group block">
                      <span className="block font-semibold text-n-950 group-hover:text-shiroi-gold-dark group-hover:underline">
                        {client}
                      </span>
                      <span className="block text-xs text-n-500">
                        {[project && project !== client ? project : null, lead.estimated_size_kwp != null ? `${Number(lead.estimated_size_kwp).toFixed(1)} kWp` : null]
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                    </Link>
                    {stopped && (
                      <span className="mt-1 inline-block">
                        <LeadStatusBadge status={lead.status} />
                      </span>
                    )}
                  </td>
                  {STAGE_GRID_COLUMNS.map((c) => {
                    const state = progress[c.status];
                    return (
                      <td key={c.status} className="px-2 py-2 text-center">
                        {state === 'done' && (
                          <span
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"
                            title={`${c.label}: done`}
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden />
                            <span className="sr-only">done</span>
                          </span>
                        )}
                        {state === 'current' && (
                          <span
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-shiroi-gold bg-shiroi-gold/10"
                            title={`${c.label}: current stage`}
                          >
                            <span className="h-2 w-2 rounded-full bg-shiroi-gold" aria-hidden />
                            <span className="sr-only">current stage</span>
                          </span>
                        )}
                        {state === 'none' && (
                          <span className="inline-block h-1.5 w-1.5 rounded-full bg-n-200" aria-hidden />
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex shrink-0 items-center justify-between border-t border-n-200 px-3 py-2 text-xs text-n-500">
        <span>
          {total.toLocaleString('en-IN')} lead{total === 1 ? '' : 's'}
          {totalPages > 1 && ` · page ${page} of ${totalPages}`}
        </span>
        {totalPages > 1 && (
          <span className="flex gap-2">
            {page > 1 ? (
              <Link href={pageHref(page - 1)} prefetch={false} className="rounded border border-n-200 px-2 py-1 hover:bg-n-50">
                Previous
              </Link>
            ) : null}
            {page < totalPages ? (
              <Link href={pageHref(page + 1)} prefetch={false} className="rounded border border-n-200 px-2 py-1 hover:bg-n-50">
                Next
              </Link>
            ) : null}
          </span>
        )}
      </div>
    </div>
  );
}
