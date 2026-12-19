import { Suspense } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@repo/ui';
import { getProject, getProjectHeader } from '@/lib/projects-queries';
import { deriveCompletedStages } from '@/lib/project-stages';
import {
  getActiveEmployeesLite,
  getCurrentUserRoleForProject,
  getProjectFinancials,
} from '@/lib/project-detail-actions';
import { ProjectHeader } from '@/components/projects/detail/project-header';
import { ProjectStepper } from '@/components/projects/detail/project-stepper';
import { ProjectTabBody } from '@/components/projects/detail/project-tab-body';
import { FinancialBox } from '@/components/projects/detail/financial-box';
import { WorkspacePhaseRail } from './workspace-phase-rail';
import { WorkspaceHeaderActions } from './workspace-header-actions';
import { WorkspaceProjectList, type WorkspaceListRow } from './workspace-project-list';

interface ProjectWorkspaceProps {
  projectId: string;
  tab: string;
  list: { rows: WorkspaceListRow[]; total: number; page: number; totalPages: number };
}

/**
 * Projects-list workspace (/projects?open=<id>&ptab=<tab>), 3 columns:
 *   left   — the filtered project list (xl+)
 *   middle — phases stacked vertically + Team + Financial (xl+)
 *   right  — compact header, step tabs, the step's existing content
 * Below xl the left/middle columns hide and the phase cards sit on top.
 */
export function ProjectWorkspace({ projectId, tab, list }: ProjectWorkspaceProps) {
  return (
    <div className="flex h-full min-h-0 overflow-hidden rounded-xl border border-n-200 bg-white">
      <aside className="hidden w-64 shrink-0 border-r border-n-200 bg-n-050 xl:block">
        <WorkspaceProjectList {...list} />
      </aside>
      <Suspense key={projectId} fallback={<WorkspaceSkeleton />}>
        <WorkspaceProject projectId={projectId} tab={tab} />
      </Suspense>
    </div>
  );
}

async function WorkspaceProject({ projectId, tab }: { projectId: string; tab: string }) {
  const op = '[WorkspaceProject]';
  let header: Awaited<ReturnType<typeof getProjectHeader>> = null;
  try {
    header = await getProjectHeader(projectId);
  } catch (error) {
    console.error(`${op} Header load failed`, { projectId, error, timestamp: new Date().toISOString() });
  }
  if (!header) {
    return (
      <div className="flex-1 p-6 text-sm text-n-500">
        This project could not be loaded. It may have been deleted, or you may not have access to it.
      </div>
    );
  }

  const completedStages = deriveCompletedStages(header);

  return (
    <>
      <aside className="hidden w-64 shrink-0 space-y-3 overflow-y-auto border-r border-n-200 bg-n-050 p-3 xl:block">
        <WorkspacePhaseRail projectId={projectId} completedStages={completedStages} />
        <Suspense fallback={<div className="h-40 rounded-lg bg-n-150 animate-pulse" />}>
          <WorkspaceSideCards projectId={projectId} />
        </Suspense>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <div className="shrink-0 border-b border-n-200 px-5 py-3">
          <ProjectHeader project={header} variant="panel" actions={<WorkspaceHeaderActions projectId={projectId} />} />
        </div>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-n-050 p-5">
          <ProjectStepper
            projectId={projectId}
            completedStages={completedStages}
            mode="panel"
            phaseCardsClassName="xl:hidden"
          />
          <Suspense
            key={tab}
            fallback={
              <div className="space-y-4">
                <div className="h-6 w-48 rounded bg-n-150 animate-pulse" />
                <div className="h-40 rounded-lg bg-n-150 animate-pulse" />
              </div>
            }
          >
            <ProjectTabBody projectId={projectId} tab={tab} variant="workspace" />
          </Suspense>
        </div>
      </section>
    </>
  );
}

/** Team (PM / Supervisor) + the role-gated Financial box. */
async function WorkspaceSideCards({ projectId }: { projectId: string }) {
  const [project, employees, viewerRole, financials] = await Promise.all([
    getProject(projectId),
    getActiveEmployeesLite(),
    getCurrentUserRoleForProject(),
    getProjectFinancials(projectId),
  ]);
  const nameOf = (id: string | null | undefined) =>
    (id && employees.find((e) => e.id === id)?.full_name) || 'Unassigned';

  return (
    <>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Team</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1.5 text-sm">
          <div className="flex justify-between gap-2">
            <span className="text-n-500">PM</span>
            <span className="truncate font-medium text-n-900">{nameOf(project?.project_manager_id)}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-n-500">Supervisor</span>
            <span className="truncate font-medium text-n-900">{nameOf(project?.site_supervisor_id)}</span>
          </div>
        </CardContent>
      </Card>
      <FinancialBox
        projectId={projectId}
        contractedValue={financials.contractedValue}
        actualExpenses={financials.actualExpenses}
        boqTotal={financials.boqTotal}
        siteExpensesTotal={financials.siteExpensesTotal}
        marginAmount={financials.marginAmount}
        marginPct={financials.marginPct}
        viewerRole={viewerRole}
      />
    </>
  );
}

function WorkspaceSkeleton() {
  return (
    <div className="flex-1 space-y-4 p-5">
      <div className="h-6 w-72 rounded bg-n-150 animate-pulse" />
      <div className="h-4 w-96 rounded bg-n-150 animate-pulse" />
      <div className="h-64 rounded-xl bg-n-150 animate-pulse" />
    </div>
  );
}
