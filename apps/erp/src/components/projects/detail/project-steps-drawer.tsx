'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Check } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@repo/ui';
import {
  PROJECT_EXTRA_VIEWS,
  PROJECT_PHASES,
  PROJECT_STEPS,
  countCompletedSteps,
  findNextPendingStep,
} from '@/lib/project-phases';

const RING_R = 20;
const RING_C = 2 * Math.PI * RING_R;

interface ProjectStepsDrawerProps {
  projectId: string;
  completedStages: Record<string, boolean>;
}

/**
 * Right-side flyout (opened from the progress ring in the header) with the full 12-step checklist grouped by phase.
 * Slides over the page (doesn't push content) so the Details tab's
 * 3-column grid isn't squeezed on tablets. Clicking a step navigates
 * and closes the drawer.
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
          className="relative h-12 w-12 shrink-0 rounded-full focus:outline-none focus:ring-2 focus:ring-shiroi-gold/40 hover:opacity-90"
        >
          <svg viewBox="0 0 48 48" className="h-12 w-12 -rotate-90" aria-hidden>
            <circle cx="24" cy="24" r={RING_R} fill="none" strokeWidth="5" className="stroke-n-150" />
            <circle
              cx="24"
              cy="24"
              r={RING_R}
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
              className="stroke-amber-600 transition-[stroke-dashoffset]"
              strokeDasharray={RING_C}
              strokeDashoffset={RING_C * (1 - done / total)}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-n-800">
            {done}/{total}
          </span>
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

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {PROJECT_PHASES.map((phase) => {
            const phaseDone = countCompletedSteps(phase.steps, completedStages);
            return (
              <section key={phase.key}>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-n-500">
                    {phase.number}. {phase.label}
                  </h3>
                  <span className="text-xs text-n-500">
                    {phaseDone}/{phase.steps.length}
                  </span>
                </div>
                <ol className="space-y-1">
                  {phase.steps.map((step) => {
                    const isDone = !!completedStages[step.tab];
                    const isActive = activeTab === step.tab;
                    const isNext = nextStep?.tab === step.tab;
                    const rowCls = isActive
                      ? 'bg-shiroi-gold/10 text-shiroi-gold-dark'
                      : isNext
                        ? 'bg-amber-50 text-n-900'
                        : 'text-n-700 hover:bg-n-50';
                    const dotCls = isDone
                      ? 'bg-shiroi-green text-white'
                      : isNext
                        ? 'bg-shiroi-gold text-shiroi-ink'
                        : 'bg-n-200 text-n-600';
                    return (
                      <li key={step.tab}>
                        <Link
                          href={`${base}?tab=${step.tab}`}
                          onClick={() => setOpen(false)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex items-center gap-3 rounded-md px-2 py-1.5 text-sm transition-colors ${rowCls}`}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${dotCls}`}
                          >
                            {isDone ? <Check className="h-3.5 w-3.5" /> : step.number}
                          </span>
                          <span className="flex-1 font-medium">{step.label}</span>
                          {isNext && (
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-700">
                              Next
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          })}

          <section className="border-t border-n-200 pt-4">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-n-500">More</h3>
            <ul className="space-y-1">
              {PROJECT_EXTRA_VIEWS.map((view) => {
                const isActive = activeTab === view.tab;
                return (
                  <li key={view.tab}>
                    <Link
                      href={`${base}?tab=${view.tab}`}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block rounded-md px-2 py-1.5 text-sm transition-colors ${isActive ? 'bg-shiroi-gold/10 text-shiroi-gold-dark' : 'text-n-700 hover:bg-n-50'}`}
                    >
                      {view.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}
