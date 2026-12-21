import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import ProjectVideo from '@/components/ProjectVideo';
import { ArrowLeft, ArrowUpRight, Download, Star } from '@/components/Icons';
import { projects, getProject } from '@/content/projects';
import { site } from '@/content/site';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Not found' };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.title} — ${site.name}`, description: project.summary, url: `/projects/${project.slug}`, type: 'article' },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <SiteHeader variant="page" />
      <main className="relative pb-[clamp(80px,10vw,140px)] pt-24 md:pt-32">
        <div className="sticky top-16 z-40 md:top-20">
          <div className="ink-wrap">
            <Link href="/#work" className="inline-flex items-center gap-2 rounded-full border border-(--i-ink)/25 bg-(--i-paper)/85 px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.24em] backdrop-blur hover:bg-(--i-ink) hover:text-(--i-paper)">
              <ArrowLeft size={14} /> Back
            </Link>
          </div>
        </div>
        <div className="ink-wrap">

          <Reveal delay={60} className="mt-8 text-center">
            <p className="font-script text-[26px] leading-none text-(--i-ink)/60">{project.kind === 'app' ? 'android app' : 'live website'}</p>
            <div className="mt-2 flex items-center justify-center gap-4">
              {project.icon ? <img src={project.icon} alt="" className="size-12 rounded-[12px] bg-white/90 object-contain p-1.5 md:size-16" /> : null}
              <h1 className="ink-display text-[clamp(2.6rem,9vw,6rem)] uppercase leading-[0.9]">{project.title}</h1>
            </div>
            <p className="mt-3 font-body text-[10px] uppercase tracking-[0.3em] text-(--i-ink)/50">{project.type}</p>
          </Reveal>

          <Reveal delay={120} className="mx-auto mt-10 max-w-5xl md:mt-14">
            <ProjectVideo src={project.video} poster={project.thumb} title={project.title} />
          </Reveal>

          <Reveal delay={160} className="mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-4">
            {project.kind === 'website' && project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2.5 rounded-full bg-(--i-ink) px-7 py-3.5 font-body text-[12px] font-semibold uppercase tracking-[0.22em] text-(--i-paper)">
                Visit Demo <ArrowUpRight size={15} />
              </a>
            ) : null}
            {project.kind === 'app' && project.downloadUrl ? (
              <a href={project.downloadUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2.5 rounded-full bg-(--i-ink) px-7 py-3.5 font-body text-[12px] font-semibold uppercase tracking-[0.22em] text-(--i-paper)">
                Download App <Download size={15} />
              </a>
            ) : null}
            <Link href="/#contact" className="inline-flex items-center gap-2.5 rounded-full border border-(--i-ink)/30 px-7 py-3.5 font-body text-[12px] font-semibold uppercase tracking-[0.22em]">
              Build Yours <Star size={13} />
            </Link>
          </Reveal>

          <div className="mx-auto mt-14 max-w-2xl md:mt-20">
            <Reveal>
              <p className="font-serif-accent text-[clamp(1.35rem,2.4vw,1.9rem)] italic leading-snug">{project.summary}</p>
            </Reveal>
            {project.details.map((para, i) => (
              <Reveal key={i} delay={60 + i * 60}>
                <p className="mt-6 font-body text-[15px] leading-relaxed text-(--i-ink)/75 md:text-[16px]">{para}</p>
              </Reveal>
            ))}
            <Reveal delay={100} className="mt-12">
              <h2 className="font-body text-[11px] font-bold uppercase tracking-[0.3em] text-(--i-ink)/50">Screenshots</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-[12px] border border-(--i-ink)/15">
                  <img src={project.thumb} alt={`${project.title} screenshot`} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                </div>
                <div className="overflow-hidden rounded-[12px] border border-(--i-ink)/15">
                  <img src={project.thumb} alt={`${project.title} screen`} loading="lazy" className="aspect-[16/10] w-full scale-110 object-cover" />
                </div>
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
            <Reveal delay={160} className="mt-14 border-t border-(--i-ink)/15 pt-8 text-center">
              <p className="font-script text-[24px] text-(--i-ink)/60">next project</p>
              <Link href={`/projects/${next.slug}`} className="ink-display mt-1 inline-block text-[clamp(1.8rem,6vw,3.2rem)] uppercase leading-none hover:opacity-70">
                {next.title}
              </Link>
            </Reveal>
          </div>
        </div>
      </main>
      <Footer variant="blog" />
    </>
  );
}
