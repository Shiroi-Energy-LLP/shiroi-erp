'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Check, DraftingCompass, Handshake, ShieldCheck, Wrench, type LucideIcon } from 'lucide-react';
import {
  PROJECT_PHASES,
  countCompletedSteps,
  findPhaseForTab,
} from '@/lib/project-phases';

const PHASE_ICONS: Record<string, LucideIcon> = {
  pre_construction: DraftingCompass,
  implementation: Wrench,
  handover: Handshake,
  post_care: ShieldCheck,
};

interface ProjectStepperProps {
  projectId: string;
  /** Status-derived completion: each stage key → completed */
  completedStages: Record<string, boolean>;
  /**
   * 'page' (default): links go to /projects/[id]?tab=…
   * 'panel': used inside the Projects-list side panel; links keep the list URL
   * and set ?open=<id>&ptab=<tab>.
   */
  mode?: 'page' | 'panel';
  /** Extra classes for the phase-card grid (e.g. 'xl:hidden' when a phase rail shows them). */
  phaseCardsClassName?: string;
}

/**
 * Project detail navigation: 4 phase cards, and below them the 2–4 step
 * tabs of the active phase. Replaces the 12 flat stage pills that needed
 * horizontal scrolling on laptops and tablets. The full 12-step checklist
 * lives in <ProjectStepsDrawer/> (top-right "Steps x/12" button).
 *
 * Each step keeps its `?tab=` URL, so existing links and bookmarks work.
 */
export function ProjectStepper({
  projectId,
  completedStages,
  mode = 'page',
  phaseCardsClassName = '',
}: ProjectStepperProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const base = `/projects/${projectId}`;
  const currentTab = searchParams.get('tab');
  const isBase = pathname === base;
  const isPanel = mode === 'panel';
  const activeTab = isPanel
    ? searchParams.get('ptab') || 'details'
    : currentTab ?? (isBase ? 'details' : null);

  function hrefFor(tab: string): string {
    if (!isPanel) return `${base}?tab=${tab}`;
    const sp = new URLSearchParams(searchParams.toString());
    sp.set('open', projectId);
    sp.set('ptab', tab);
    return `${pathname}?${sp.toString()}`;
  }
  const activePhase = findPhaseForTab(activeTab);

  return (
    <nav aria-label="Project phases" className="space-y-3">
      <ol className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 ${phaseCardsClassName}`}>
        {PROJECT_PHASES.map((phase) => {
          const isActive = activePhase?.key === phase.key;
          const done = countCompletedSteps(phase.steps, completedStages);
          const total = phase.steps.length;
          const isDone = done === total;
          const firstStep = phase.steps[0];
          const Icon = PHASE_ICONS[phase.key] ?? Wrench;

          const cardCls = isActive
            ? 'border-amber-300 bg-amber-50/70 shadow-sm'
            : isDone
              ? 'border-emerald-300 bg-white hover:bg-emerald-50/40'
              : 'border-n-200 bg-white hover:border-n-300 hover:bg-n-50';

          return (
            <li key={phase.key}>
              <Link
                href={hrefFor(firstStep?.tab ?? 'details')}
                scroll={false}
                aria-current={isActive ? 'step' : undefined}
                className={`block h-full rounded-xl border px-4 py-3 transition-colors ${cardCls}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${isActive ? 'text-amber-700' : 'text-n-500'}`}
                  >
                    Phase {phase.number}
                  </span>
                  {isDone ? (
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white">
                      <Check className="h-3 w-3" aria-label="phase complete" />
                    </span>
                  ) : (
                    <span className={`text-xs font-semibold ${isActive ? 'text-amber-700' : 'text-n-500'}`}>
                      {done}/{total}
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-amber-700' : 'text-n-500'}`} aria-hidden />
                  <span className="truncate text-base font-semibold text-n-950">{phase.label}</span>
                </div>
                <p className="mt-1.5 text-xs text-n-600">
                  {phase.steps.map((s) => `${s.number}. ${s.label}`).join(' • ')}
                </p>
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
                    href={hrefFor(step.tab)}
                    scroll={false}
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
