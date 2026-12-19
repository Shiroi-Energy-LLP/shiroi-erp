import { notFound } from 'next/navigation';
import { getLead, getLeadActivities } from '@/lib/leads-queries';
import { ActivityFeed } from '@/components/leads/activity-feed';
import { LogActivitySlideOver } from '@/components/leads/log-activity-slide-over';
import { Card, CardHeader, CardTitle, CardContent } from '@repo/ui';

interface ActivitiesTabProps {
  params: Promise<{ id: string }>;
}

export default async function ActivitiesTab({ params }: ActivitiesTabProps) {
  const { id } = await params;
  const [lead, activities] = await Promise.all([
    getLead(id),
    getLeadActivities(id),
  ]);

  if (!lead) {
    notFound();
  }

  const leadLabel = [lead.customer_name, lead.project_name].filter(Boolean).join(' — ');

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
        <CardTitle className="text-base">Daily Activities ({activities.length})</CardTitle>
        <LogActivitySlideOver leadId={id} leadLabel={leadLabel} />
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <p className="text-sm text-n-500">No activities logged yet. Use Log Activity to add the first call.</p>
        ) : (
          <ActivityFeed activities={activities} />
        )}
      </CardContent>
    </Card>
  );
}
