import { projects, type ProjectKind } from './projects';

export type WorkCategory = 'apps' | 'stores';

export type WorkItem = {
  id: string;
  no: number;
  title: string;
  type: string;
  category: WorkCategory;
  kind: ProjectKind;
  url: string;
  slug: string;
  thumb: string;
  videoUrl?: string;
  icon?: string;
};

export const workCategories: { id: WorkCategory; label: string }[] = [
  { id: 'stores', label: 'Websites' },
  { id: 'apps', label: 'Apps' },
];

export const work: WorkItem[] = projects.map((p, i) => ({
  id: `w${String(i + 1).padStart(2, '0')}`,
  no: i + 1,
  title: p.title,
  type: p.type,
  category: p.category,
  kind: p.kind,
  url: p.kind === 'website' ? (p.liveUrl ?? p.demoUrl ?? '#') : `/apps/${p.slug}`,
  slug: p.slug,
  thumb: p.thumb,
  videoUrl: p.videoUrl,
  icon: p.icon,
}));

export const workCounts = (category: WorkCategory) =>
  work.filter((w) => w.category === category).length;
