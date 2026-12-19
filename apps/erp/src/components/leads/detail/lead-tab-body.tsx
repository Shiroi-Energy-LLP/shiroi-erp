// The tab bodies are the lead detail route pages themselves, rendered as
// components so the /sales workspace panel and /sales/[id]/* stay identical.
import LeadDetailsTab from '@/app/(erp)/leads/[id]/page';
import ActivitiesTab from '@/app/(erp)/leads/[id]/activities/page';
import TasksTab from '@/app/(erp)/leads/[id]/tasks/page';
import ProposalTab from '@/app/(erp)/leads/[id]/proposal/page';
import FilesTab from '@/app/(erp)/leads/[id]/files/page';
import PaymentsTab from '@/app/(erp)/leads/[id]/payments/page';
import { LEAD_PANEL_TABS, type LeadPanelTab } from '@/components/leads/detail/lead-panel-tabs-constants';

export function parseLeadPanelTab(raw: string | undefined): LeadPanelTab {
  return LEAD_PANEL_TABS.some((t) => t.key === raw) ? (raw as LeadPanelTab) : 'details';
}

/** Body of one lead tab, for the /sales workspace panel (?open=<id>&ltab=<tab>). */
export function LeadTabBody({ leadId, tab }: { leadId: string; tab: LeadPanelTab }) {
  const params = Promise.resolve({ id: leadId });
  switch (tab) {
    case 'activities':
      return <ActivitiesTab params={params} />;
    case 'tasks':
      return <TasksTab params={params} />;
    case 'proposal':
      return <ProposalTab params={params} />;
    case 'files':
      return <FilesTab params={params} />;
    case 'payments':
      return <PaymentsTab params={params} />;
    default:
      return <LeadDetailsTab params={params} />;
  }
}
