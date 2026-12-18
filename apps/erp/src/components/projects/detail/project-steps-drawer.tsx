'use client';

import * as React from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@repo/ui';
import { PROJECT_STEPS, countCompletedSteps, findNextPendingStep } from '@/lib/project-phases';
import { ProjectStepsChecklist, StepsRing } from './project-steps-checklist';

interface ProjectStepsDrawerProps {
  projectId: string;
  completedStages: Record<string, boolean>;
}

/**
 * Right-side flyout (opened from the progress ring in the header) with the
 * full 12-step checklist grouped by phase. Slides over the page (doesn't push
 * content) so the Details tab's 3-column grid isn't squeezed on tablets.
 * Clicking a step navigates and closes the drawer.
 */
export function ProjectStepsDrawer({ projectId, completedStages }: ProjectStepsDrawerProps) {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const base = `/projects/${projectId}`;
  const activeTab = searchParams.get('tab') ?? (pathname === base ? 'details' : null);

  const done = countCompletedSteps(PROJECT_STEPS, completedStages);
  const total = PROJECT_STEPS.length;
  const nextStep = findNextPendingStep(completedStages);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={`Workflow steps: ${done} of ${total} done. Open checklist`}
          title="Open the 12-step checklist"
          className="rounded-full focus:outline-none focus:ring-2 focus:ring-shiroi-gold/40 hover:opacity-90"
        >
          <StepsRing done={done} total={total} />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="flex flex-col p-0">
        <SheetHeader className="p-5 pb-3 border-b border-n-200">
          <SheetTitle>Project workflow</SheetTitle>
          <SheetDescription>
            {done} of {total} steps done
            {nextStep ? ` · next: ${nextStep.label}` : ' · all steps complete'}
          </SheetDescription>
          <div className="h-1.5 w-full rounded-full bg-n-100 overflow-hidden">
            <div
              className="h-full bg-shiroi-green"
              style={{ width: `${Math.round((done / total) * 100)}%` }}
            />
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-5">
          <ProjectStepsChecklist
            projectId={projectId}
            completedStages={completedStages}
            activeTab={activeTab}
            onNavigate={() => setOpen(false)}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
