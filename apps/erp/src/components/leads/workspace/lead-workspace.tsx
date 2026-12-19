import { Suspense } from 'react';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { getLead } from '@/lib/leads-queries';
import { LeadDetailHeader } from '@/components/leads/detail/lead-detail-header';
import { LeadPanelTabs } from '@/components/leads/detail/lead-panel-tabs';
import { LeadTabBody } from '@/components/leads/detail/lead-tab-body';
import type { LeadPanelTab } from '@/components/leads/detail/lead-panel-tabs-constants';
import { LeadWorkspaceList, type LeadWorkspaceListRow } from './lead-workspace-list';

interface LeadWorkspaceProps {
  leadId: string;
  tab: LeadPanelTab;
  list: { rows: LeadWorkspaceListRow[]; total: number; page: number; totalPages: number };
}

/**
 * /sales workspace (?open=<leadId>&ltab=<tab>), 2 columns:
 *   left  — the filtered lead list (lg+)
 *   right — lead header + actions + banners, tabs, the tab's existing content
 */
export function LeadWorkspace({ leadId, tab, list }: LeadWorkspaceProps) {
  return (
    <div className="flex h-full min-h-0 overflow-hidden rounded-xl border border-n-200 bg-white">
      <aside className="hidden w-72 shrink-0 border-r border-n-200 bg-n-050 lg:block">
        <LeadWorkspaceList {...list} />
      </aside>
      <Suspense key={leadId} fallback={<WorkspaceSkeleton />}>
        <WorkspaceLead leadId={leadId} tab={tab} />
      </Suspense>
    </div>
  );
}

async function WorkspaceLead({ leadId, tab }: { leadId: string; tab: LeadPanelTab }) {
  const op = '[WorkspaceLead]';
  let lead: Awaited<ReturnType<typeof getLead>> = null;
  try {
    lead = await getLead(leadId);
  } catch (error) {
    console.error(`${op} Lead load failed`, { leadId, error, timestamp: new Date().toISOString() });
  }
  if (!lead) {
    return (
      <div className="flex-1 p-6 text-sm text-n-500">
        This lead could not be loaded. It may have been deleted, or you may not have access to it.
      </div>
    );
  }

  const showPayments = lead.status === 'won' || lead.status === 'converted';
  const activeTab: LeadPanelTab = tab === 'payments' && !showPayments ? 'details' : tab;
  const segment = lead.segment ? lead.segment.charAt(0).toUpperCase() + lead.segment.slice(1) : null;

  return (
    <section className="flex min-w-0 flex-1 flex-col">
      <div className="shrink-0 space-y-2 border-b border-n-200 px-5 pt-3">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-n-500">
          <span>{['Lead', segment, lead.project_name].filter(Boolean).join(' · ')}</span>
          <Link
            href={`/sales/${leadId}`}
            prefetch={false}
            className="inline-flex items-center gap-1 normal-case tracking-normal text-n-500 hover:text-n-900"
          >
            Open full page <ExternalLink className="h-3 w-3" aria-hidden />
          </Link>
        </div>
        <LeadDetailHeader lead={lead} variant="panel" quoteHref={`/sales/${leadId}/proposal`} />
        <LeadPanelTabs active={activeTab} showPayments={showPayments} />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto bg-n-050 p-5">
        <Suspense
          key={activeTab}
          fallback={
            <div className="space-y-4">
              <div className="h-6 w-48 rounded bg-n-150 animate-pulse" />
              <div className="h-40 rounded-lg bg-n-150 animate-pulse" />
            </div>
          }
        >
          <LeadTabBody leadId={leadId} tab={activeTab} />
        </Suspense>
      </div>
    </section>
  );
}

function WorkspaceSkeleton() {
  return (
    <div className="flex-1 space-y-4 p-5">
      <div className="h-6 w-72 rounded bg-n-150 animate-pulse" />
      <div className="h-4 w-96 rounded bg-n-150 animate-pulse" />
      <div className="h-64 rounded-xl bg-n-150 animate-pulse" />
    </div>
  );
}
