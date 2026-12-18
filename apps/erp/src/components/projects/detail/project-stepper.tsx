'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Check } from 'lucide-react';
import {
  PROJECT_PHASES,
  countCompletedSteps,
  findPhaseForTab,
} from '@/lib/project-phases';

interface ProjectStepperProps {
  projectId: string;
  /** Status-derived completion: each stage key → completed */
  completedStages: Record<string, boolean>;
}

/**
 * Project detail navigation: 4 phase cards, and below them the 2–4 step
 * tabs of the active phase. Replaces the 12 flat stage pills that needed
 * horizontal scrolling on laptops and tablets. The full 12-step checklist
 * lives in <ProjectStepsDrawer/> (top-right "Steps x/12" button).
 *
 * Each step keeps its `?tab=` URL, so existing links and bookmarks work.
 */
export function ProjectStepper({ projectId, completedStages }: ProjectStepperProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const base = `/projects/${projectId}`;
  const currentTab = searchParams.get('tab');
  const isBase = pathname === base;
  const activeTab = currentTab ?? (isBase ? 'details' : null);
  const activePhase = findPhaseForTab(activeTab);

  return (
    <nav aria-label="Project phases" className="space-y-3">
      <ol className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {PROJECT_PHASES.map((phase) => {
          const isActive = activePhase?.key === phase.key;
          const done = countCompletedSteps(phase.steps, completedStages);
          const total = phase.steps.length;
          const isDone = done === total;
          const firstStep = phase.steps[0];

          const cardCls = isActive
            ? 'border-shiroi-gold bg-shiroi-gold/10 ring-1 ring-shiroi-gold/40'
            : 'border-n-200 bg-white hover:border-n-300 hover:bg-n-50';
          const badgeCls = isDone
            ? 'bg-shiroi-green text-white'
            : isActive
              ? 'bg-shiroi-gold text-shiroi-ink'
              : 'bg-n-200 text-n-600';

          return (
            <li key={phase.key}>
              <Link
                href={`${base}?tab=${firstStep?.tab ?? 'details'}`}
                aria-current={isActive ? 'step' : undefined}
                className={`flex h-full items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors ${cardCls}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${badgeCls}`}
                >
                  {isDone ? <Check className="h-4 w-4" /> : phase.number}
                </span>
                <span className="min-w-0">
                  <span
                    className={`block truncate text-sm font-semibold ${isActive ? 'text-shiroi-gold-dark' : 'text-n-900'}`}
                  >
                    {phase.label}
                  </span>
                  <span className={`block text-xs ${isDone ? 'text-shiroi-green' : 'text-n-500'}`}>
                    {done}/{total} steps done
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      {activePhase && (
        <div className="border-b border-n-200">
          <ol className="flex flex-wrap gap-1">
            {activePhase.steps.map((step) => {
              const isActive = activeTab === step.tab;
              const isDone = !!completedStages[step.tab];
              const tabCls = isActive
                ? 'border-shiroi-gold text-shiroi-gold-dark'
                : 'border-transparent text-n-600 hover:text-n-900 hover:border-n-300';
              return (
                <li key={step.tab}>
                  <Link
                    href={`${base}?tab=${step.tab}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${tabCls}`}
                  >
                    {isDone ? (
                      <Check className="h-3.5 w-3.5 text-shiroi-green" aria-label="done" />
                    ) : (
                      <span className="text-xs text-n-400">{step.number}.</span>
                    )}
                    {step.label}
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </nav>
  );
}

// Note: deriveCompletedStages lives in @/lib/project-stages because it's
// called from the projects/[id] server layout. Exporting a pure function
// from a 'use client' file turns it into a client reference and crashes
// server components with "m is not a function" in production builds.
