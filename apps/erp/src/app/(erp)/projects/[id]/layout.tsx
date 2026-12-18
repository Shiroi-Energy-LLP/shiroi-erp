import { notFound } from 'next/navigation';
import { getProjectHeader } from '@/lib/projects-queries';
import { deriveCompletedStages } from '@/lib/project-stages';
import { ProjectHeader } from '@/components/projects/detail/project-header';
import { ProjectStepper } from '@/components/projects/detail/project-stepper';
import { ProjectStepsDrawer } from '@/components/projects/detail/project-steps-drawer';

interface ProjectDetailLayoutProps {
  params: Promise<{ id: string }>;
  children: React.ReactNode;
}

export default async function ProjectDetailLayout({ params, children }: ProjectDetailLayoutProps) {
  const { id } = await params;
  const project = await getProjectHeader(id);

  if (!project) {
    notFound();
  }

  const completedStages = deriveCompletedStages(project);

  return (
    <div className="space-y-4">
      <ProjectHeader
        project={project}
        actions={<ProjectStepsDrawer projectId={id} completedStages={completedStages} />}
      />
      <ProjectStepper projectId={id} completedStages={completedStages} />
      {children}
    </div>
  );
}
