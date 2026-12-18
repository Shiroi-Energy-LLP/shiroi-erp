import { ProjectTabBody } from '@/components/projects/detail/project-tab-body';

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string }>;
}

export default async function ProjectDetailPage({ params, searchParams }: ProjectDetailPageProps) {
  const { id } = await params;
  const { tab } = await searchParams;
  return <ProjectTabBody projectId={id} tab={tab} />;
}
