'use client';

import * as React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@repo/ui';
import { QuickAddTask } from '@/components/leads/quick-add-task';
import { SlideOver } from '@/components/leads/slide-over';

interface AddTaskSlideOverProps {
  leadId: string;
  leadLabel: string;
  employees: { id: string; full_name: string }[];
  currentUserId: string;
}

/** "Add Task" button that opens the lead task form in a slide-over. */
export function AddTaskSlideOver({ leadId, leadLabel, employees, currentUserId }: AddTaskSlideOverProps) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>
        <Plus className="mr-1 h-4 w-4" aria-hidden />
        Add Task
      </Button>
      <SlideOver open={open} onOpenChange={setOpen} eyebrow="Lead task" title="Add Task" description={leadLabel}>
        <QuickAddTask
          leadId={leadId}
          employees={employees}
          currentUserId={currentUserId}
          stacked
          onSuccess={() => setOpen(false)}
        />
      </SlideOver>
    </>
  );
}
