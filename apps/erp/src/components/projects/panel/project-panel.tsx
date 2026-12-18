import { Suspense } from 'react';
import Link from 'next/link';
import { Maximize2 } from 'lucide-react';
import { getProjectHeader } from '@/lib/projects-queries';
import { deriveCompletedStages } from '@/lib/project-stages';
import { ProjectHeader } from '@/components/projects/detail/project-header';
import { ProjectStepper } from '@/components/projects/detail/project-stepper';
import { ProjectTabBody } from '@/components/projects/detail/project-tab-body';

/**
 * Content of the Projects-list side panel: compact header (status, % done,
 * Full Page), the 4 phase cards + step tabs, and the selected step's existing
 * content (same components as the full detail page).
 */
export async function ProjectPanel({ projectId, tab }: { projectId: string; tab: string }) {
  const op = '[ProjectPanel]';
  let project: Awaited<ReturnType<typeof getProjectHeader>> = null;
  try {
    project = await getProjectHeader(projectId);
  } catch (error) {
    console.error(`${op} Header load failed`, { projectId, error, timestamp: new Date().toISOString() });
  }

  if (!project) {
    return (
      <div className="p-6 text-sm text-n-500">
        This project could not be loaded. It may have been deleted, or you may not have access to it.
      </div>
    );
  }

  const completedStages = deriveCompletedStages(project);

  return (
    <>
      <div className="shrink-0 border-b border-n-200 bg-white px-5 py-4 pr-14">
        <ProjectHeader
          project={project}
          variant="panel"
          actions={
            <Link
              href={`/projects/${projectId}?tab=${tab}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-n-200 bg-white px-3 text-sm font-medium text-n-800 hover:bg-n-50"
            >
              Full Page <Maximize2 className="h-3.5 w-3.5" aria-hidden />
            </Link>
          }
        />
      </div>
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-n-050 p-5">
        <ProjectStepper projectId={projectId} completedStages={completedStages} mode="panel" />
        <Suspense
          key={tab}
          fallback={
            <div className="space-y-4">
              <div className="h-6 w-48 rounded bg-n-150 animate-pulse" />
              <div className="h-40 rounded-lg bg-n-150 animate-pulse" />
            </div>
          }
        >
          <ProjectTabBody projectId={projectId} tab={tab} />
        </Suspense>
      </div>
    </>
  );
}
