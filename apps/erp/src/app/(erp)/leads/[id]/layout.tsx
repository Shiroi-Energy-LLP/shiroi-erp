import { notFound } from 'next/navigation';
import { getLead } from '@/lib/leads-queries';
import { LeadTabs } from '@/components/leads/lead-tabs';
import { LeadDetailHeader } from '@/components/leads/detail/lead-detail-header';
import { ProposalGateBanner } from '@/components/proposal-gate-banner';
import { Breadcrumb } from '@repo/ui';

interface LeadDetailLayoutProps {
  params: Promise<{ id: string }>;
  children: React.ReactNode;
}

export default async function LeadDetailLayout({ params, children }: LeadDetailLayoutProps) {
  const { id } = await params;
  const lead = await getLead(id);

  if (!lead) {
    notFound();
  }

  const showPayments = lead.status === 'won' || lead.status === 'converted';

  return (
    <div className="space-y-6">
      {/* Org-wide proposal gate disabled banner — renders only when gate is off. */}
      <ProposalGateBanner />

      {/* Breadcrumb - middleware redirects /leads -> /sales so this always
          renders under /sales URL space post-revamp. */}
      <Breadcrumb
        className="mb-2"
        items={[
          { label: 'Sales', href: '/sales' },
          { label: lead.customer_name },
        ]}
      />

      {/* Header, actions and banners (shared with the /sales workspace panel) */}
      <LeadDetailHeader lead={lead} quoteHref={`/sales/${id}/proposal`} />

      {/* Tabs */}
      <LeadTabs leadId={id} showPayments={showPayments} />

      {/* Tab content */}
      {children}
    </div>
  );
}
