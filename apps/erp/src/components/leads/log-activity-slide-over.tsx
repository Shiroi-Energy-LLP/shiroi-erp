'use client';

import * as React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@repo/ui';
import { AddActivityForm } from '@/components/leads/add-activity-form';
import { SlideOver } from '@/components/leads/slide-over';

/** "Log Activity" button that opens the activity form in a slide-over. */
export function LogActivitySlideOver({ leadId, leadLabel }: { leadId: string; leadLabel: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>
        <Plus className="mr-1 h-4 w-4" aria-hidden />
        Log Activity
      </Button>
      <SlideOver open={open} onOpenChange={setOpen} eyebrow="Daily activity" title="Log Activity" description={leadLabel}>
        <AddActivityForm leadId={leadId} onSuccess={() => setOpen(false)} />
      </SlideOver>
    </>
  );
}
