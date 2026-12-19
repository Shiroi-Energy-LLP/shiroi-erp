'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { PROJECT_PHASES, PROJECT_STEPS, countCompletedSteps, findPhaseForTab } from '@/lib/project-phases';
import { useWorkspaceHref } from './use-workspace-href';

/** Middle column: the 4 phases stacked vertically; each step is clickable. */
export function WorkspacePhaseRail({
  projectId,
  completedStages,
}: {
  projectId: string;
  completedStages: Record<string, boolean>;
}) {
  const href = useWorkspaceHref();
  const activePhase = findPhaseForTab(href.activeTab);
  const done = countCompletedSteps(PROJECT_STEPS, completedStages);

  return (
    <section aria-label="Project phases" className="space-y-2">
      <div className="flex items-baseline justify-between px-1">
        <h3 className="text-sm font-bold text-n-900">Project Phases</h3>
        <span className="text-xs font-semibold text-n-500">
          Steps {done}/{PROJECT_STEPS.length}
        </span>
      </div>
      <ol className="space-y-2">
        {PROJECT_PHASES.map((phase) => {
          const isActive = activePhase?.key === phase.key;
          const phaseDone = countCompletedSteps(phase.steps, completedStages);
          const isDone = phaseDone === phase.steps.length;
          return (
            <li
              key={phase.key}
              className={`rounded-lg border px-3 py-2 ${
                isActive ? 'border-amber-300 bg-amber-50/70' : isDone ? 'border-emerald-200 bg-white' : 'border-n-200 bg-white'
              }`}
            >
              <Link
                href={href.tab(projectId, phase.steps[0]?.tab ?? 'details')}
                scroll={false}
                className="flex items-center justify-between gap-2"
              >
                <span className={`text-[13px] font-semibold leading-tight ${isActive ? 'text-amber-800' : 'text-n-900'}`}>
                  Phase {phase.number} · {phase.label}
                </span>
                {isDone ? (
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <Check className="h-3 w-3" aria-label="phase complete" />
                  </span>
                ) : (
                  <span
                    className={`shrink-0 rounded-full px-1.5 text-xs font-semibold ${isActive ? 'bg-amber-100 text-amber-800' : 'bg-n-100 text-n-600'}`}
                  >
                    {phaseDone}/{phase.steps.length}
                  </span>
                )}
              </Link>
              <p className="mt-1 flex flex-wrap gap-x-1 text-xs leading-5 text-n-600">
                {phase.steps.map((s, i) => {
                  const stepActive = href.activeTab === s.tab;
                  const stepDone = !!completedStages[s.tab];
                  return (
                    <span key={s.tab}>
                      <Link
                        href={href.tab(projectId, s.tab)}
                        scroll={false}
                        className={`hover:underline ${stepActive ? 'font-semibold text-amber-800' : stepDone ? 'text-emerald-700' : ''}`}
                      >
                        {s.number}. {s.label}
                      </Link>
                      {i < phase.steps.length - 1 && <span className="text-n-300"> •</span>}
                    </span>
                  );
                })}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
