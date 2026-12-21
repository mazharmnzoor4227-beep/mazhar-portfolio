import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import { ArrowLeft, Download, Star } from '@/components/Icons';
import { apps, getProject } from '@/content/projects';
import { site } from '@/content/site';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return apps.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.kind !== 'app') return { title: 'Not found' };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/apps/${project.slug}` },
    openGraph: { title: `${project.title} — ${site.name}`, description: project.summary, url: `/apps/${project.slug}`, type: 'article' },
  };
}

export default async function AppDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.kind !== 'app') notFound();

  return (
    <>
      <SiteHeader variant="page" />
      <main className="relative pb-[clamp(80px,10vw,140px)] pt-10 md:pt-16">
        <div className="ink-wrap">
          <Link href="/#work" className="inline-flex items-center gap-2 rounded-full border border-(--i-ink)/25 px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.24em] hover:bg-(--i-ink) hover:text-(--i-paper)">
            <ArrowLeft size={14} /> Back
          </Link>

          <Reveal delay={60} className="mt-10 text-center">
            <p className="font-script text-[26px] leading-none text-(--i-ink)/60">android app</p>
            <div className="mt-4 flex items-center justify-center gap-4">
              {project.icon ? <img src={project.icon} alt="" className="size-14 rounded-[14px] bg-white/90 object-contain p-1.5 md:size-16" /> : (
                <span className="grid size-14 place-items-center rounded-[14px] border border-(--i-ink)/20 font-script text-[28px] md:size-16">{project.title.slice(0, 1)}</span>
              )}
              <h1 className="ink-display text-[clamp(2.6rem,9vw,6rem)] uppercase leading-[0.9]">{project.title}</h1>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full border border-(--i-ink)/20 px-3 py-1 font-body text-[10px] uppercase tracking-[0.22em] text-(--i-ink)/70">{project.type}</span>
              {project.version ? <span className="rounded-full border border-(--i-ink)/20 px-3 py-1 font-body text-[10px] uppercase tracking-[0.22em] text-(--i-ink)/70">{project.version}</span> : null}
            </div>
          </Reveal>

          <Reveal delay={120} className="mx-auto mt-10 max-w-2xl text-center">
            <p className="font-serif-accent text-[clamp(1.35rem,2.4vw,1.9rem)] italic leading-snug">{project.summary}</p>
          </Reveal>

          <Reveal delay={150} className="mt-10 flex justify-center">
            {project.downloadUrl ? (
              <a href={project.downloadUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full bg-(--i-ink) px-7 py-3.5 font-body text-[12px] font-semibold uppercase tracking-[0.22em] text-(--i-paper)">
                Download App <Download size={15} />
              </a>
            ) : (
              <p className="rounded-full border border-(--i-ink)/25 px-7 py-3.5 font-body text-[12px] uppercase tracking-[0.22em] text-(--i-ink)/60">Download link coming soon</p>
            )}
          </Reveal>

          <div className="mx-auto mt-14 max-w-3xl">
            {project.details.map((para, i) => (
              <Reveal key={i} delay={60 + i * 60}>
                <p className="mt-6 font-body text-[15px] leading-relaxed text-(--i-ink)/75 md:text-[16px]">{para}</p>
              </Reveal>
            ))}

            <Reveal delay={100} className="mt-12">
              <h2 className="font-body text-[11px] font-bold uppercase tracking-[0.3em] text-(--i-ink)/50">Screenshots</h2>
              <div className="mt-5 flex gap-4 overflow-x-auto pb-2">
                {project.screenshots.map((src) => (
                  <div key={src} className="w-[min(220px,70vw)] shrink-0 overflow-hidden rounded-[28px] border border-(--i-ink)/15 bg-(--i-ink)/5 p-2">
                    <img src={src} alt={`${project.title} screenshot`} loading="lazy" className="aspect-[9/19] w-full rounded-[22px] object-contain" />
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120} className="mt-10">
              <h2 className="font-body text-[11px] font-bold uppercase tracking-[0.3em] text-(--i-ink)/50">What it does</h2>
              <ul className="mt-4 space-y-3">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 font-body text-[15px] text-(--i-ink)/85">
                    <Star size={12} className="mt-1.5 shrink-0 text-(--i-ink)/60" /> {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </main>
      <Footer variant="blog" />
    </>
  );
}
