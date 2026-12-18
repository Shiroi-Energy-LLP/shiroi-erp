'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Loader2, MapPin, Zap } from 'lucide-react';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@repo/ui';
import { getProjectQuickView, type ProjectQuickView } from '@/lib/project-quick-view-actions';
import { PROJECT_STEPS, countCompletedSteps, findNextPendingStep } from '@/lib/project-phases';
import { PROJECT_STATUS_PILL, PROJECT_STATUS_LABEL } from '@/components/projects/project-status-constants';
import {
  ProjectStepsChecklist,
  StepsRing,
} from '@/components/projects/detail/project-steps-checklist';

interface ProjectQuickViewPanelProps {
  /** Project to show; null closes the panel. */
  projectId: string | null;
  /** Row data already on the list, shown instantly while the steps load. */
  preview?: { client: string; projectName?: string | null } | null;
  onClose: () => void;
}

/**
 * Projects-list quick view: right-side panel over the list with the project
 * summary, progress ring and the 12 steps grouped by phase. Clicking a step
 * opens the full detail page at that step.
 */
export function ProjectQuickViewPanel({ projectId, preview, onClose }: ProjectQuickViewPanelProps) {
  const [data, setData] = React.useState<ProjectQuickView | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!projectId) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setData(null);
    getProjectQuickView(projectId).then((res) => {
      if (cancelled) return;
      setLoading(false);
      if (res.success) setData(res.data);
      else setError(res.error ?? 'Could not load project');
    });
    return () => {
      cancelled = true;
    };
  }, [projectId]);

  return (
    <ProjectQuickViewSheet
      projectId={projectId}
      preview={preview}
      data={data}
      loading={loading}
      error={error}
      onClose={onClose}
    />
  );
}

interface ProjectQuickViewSheetProps extends ProjectQuickViewPanelProps {
  data: ProjectQuickView | null;
  loading?: boolean;
  error?: string | null;
}

/** Presentational part of the quick view (no fetching). */
export function ProjectQuickViewSheet({
  projectId,
  preview,
  data,
  loading = false,
  error = null,
  onClose,
}: ProjectQuickViewSheetProps) {
  const total = PROJECT_STEPS.length;
  const done = data ? countCompletedSteps(PROJECT_STEPS, data.completedStages) : 0;
  const nextStep = data ? findNextPendingStep(data.completedStages) : null;
  const pill = data ? PROJECT_STATUS_PILL[data.status] : null;

  return (
    <Sheet open={!!projectId} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" className="flex w-full flex-col p-0 sm:max-w-md">
        <SheetHeader className="space-y-3 border-b border-n-200 p-5 pr-12">
          <div className="space-y-0.5">
            <SheetTitle className="text-lg leading-tight">
              {preview?.client ?? data?.customer_name ?? 'Project'}
            </SheetTitle>
            {preview?.projectName && (
              <p className="text-sm text-n-500">{preview.projectName}</p>
            )}
            <SheetDescription className="font-mono text-xs text-n-500">
              {data?.project_number ?? '\u00a0'}
            </SheetDescription>
          </div>

          {data && (
            <div className="flex items-center gap-4">
              <StepsRing done={done} total={total} />
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-n-700">
                  <span className="inline-flex items-center gap-1">
                    <Zap className="h-3.5 w-3.5 text-amber-500" aria-hidden />
                    {data.system_size_kwp} kWp · {data.system_type.replace(/_/g, ' ')}
                  </span>
                  {data.site_city && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-n-500" aria-hidden />
                      {data.site_city}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {pill && (
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${pill.pill}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${pill.dot}`} aria-hidden />
                      {PROJECT_STATUS_LABEL[data.status] ?? data.status}
                    </span>
                  )}
                  <span className="text-xs text-n-500">
                    {data.completion_pct}% complete
                    {nextStep ? ` · next: ${nextStep.label}` : ''}
                  </span>
                </div>
              </div>
            </div>
          )}

          {projectId && (
            <Link
              href={`/projects/${projectId}`}
              onClick={onClose}
              className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-shiroi-gold px-3 text-sm font-semibold text-shiroi-ink hover:bg-shiroi-gold/90"
            >
              Open full project <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-5">
          {loading && (
            <div className="flex items-center gap-2 text-sm text-n-500">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading steps…
            </div>
          )}
          {error && <p className="text-sm text-red-600">{error}</p>}
          {data && projectId && (
            <ProjectStepsChecklist
              projectId={projectId}
              completedStages={data.completedStages}
              onNavigate={onClose}
            />
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
