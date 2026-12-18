'use server';

import { getProjectHeader } from '@/lib/projects-queries';
import { deriveCompletedStages } from '@/lib/project-stages';
import { ok, err, type ActionResult } from '@/lib/types/actions';

export interface ProjectQuickView {
  id: string;
  project_number: string;
  customer_name: string;
  status: string;
  system_size_kwp: number;
  system_type: string;
  completion_pct: number;
  site_city: string | null;
  completedStages: Record<string, boolean>;
}

/**
 * Data for the Projects-list quick-view panel. Reuses the detail layout's
 * header query (RLS applies) and the same stage-completion rules as the
 * detail page stepper/drawer.
 */
export async function getProjectQuickView(projectId: string): Promise<ActionResult<ProjectQuickView>> {
  const op = '[getProjectQuickView]';
  if (!projectId) return err('Missing project id');
  try {
    const project = await getProjectHeader(projectId);
    if (!project) return err('Project not found');
    return ok({
      id: project.id,
      project_number: project.project_number,
      customer_name: project.customer_name,
      status: project.status,
      system_size_kwp: project.system_size_kwp,
      system_type: project.system_type,
      completion_pct: project.completion_pct,
      site_city: project.site_city,
      completedStages: deriveCompletedStages(project),
    });
  } catch (error) {
    console.error(`${op} Failed`, { projectId, error, timestamp: new Date().toISOString() });
    return err('Could not load project');
  }
}
