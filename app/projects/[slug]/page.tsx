import type { Metadata } from 'next';
import { getProject, projects } from '@/content/projects';
import ProjectRedirect from '@/components/ProjectRedirect';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project?.title ?? 'Project', robots: { index: false } };
}

export default async function LegacyProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  const href = !project ? '/#work' : project.kind === 'app' ? `/apps/${project.slug}` : (project.liveUrl ?? project.demoUrl ?? '/#work');
  return <ProjectRedirect href={href} />;
}
