'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import {
  PROJECT_EXTRA_VIEWS,
  PROJECT_PHASES,
  countCompletedSteps,
  findNextPendingStep,
} from '@/lib/project-phases';

interface ProjectStepsChecklistProps {
  projectId: string;
  completedStages: Record<string, boolean>;
  /** Highlight this tab as the current one (null on the list page). */
  activeTab?: string | null;
  /** Called when a step/view link is clicked (e.g. to close a sheet). */
  onNavigate?: () => void;
}

/**
 * 12 steps grouped by phase (done tick / next highlight) + the "More" extra
 * views. Shared by the detail-page steps drawer and the list quick-view panel.
 */
export function ProjectStepsChecklist({
  projectId,
  completedStages,
  activeTab = null,
  onNavigate,
}: ProjectStepsChecklistProps) {
  const base = `/projects/${projectId}`;
  const nextStep = findNextPendingStep(completedStages);

  return (
    <div className="space-y-5">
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
                    onClick={onNavigate}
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
                onClick={onNavigate}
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
  );
}

const RING_R = 20;
const RING_C = 2 * Math.PI * RING_R;

/** Small progress ring: done/total in the middle. */
export function StepsRing({ done, total }: { done: number; total: number }) {
  return (
    <span className="relative inline-block h-12 w-12 shrink-0">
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
          strokeDashoffset={RING_C * (1 - (total ? done / total : 0))}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-n-800">
        {done}/{total}
      </span>
    </span>
  );
}
