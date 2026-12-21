import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import AppPreview from '@/components/AppPreview';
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
      <main className="relative pb-[clamp(80px,10vw,140px)] pt-8 md:pt-12">
        <div className="ink-wrap">
          <Reveal delay={40} className="mx-auto max-w-3xl text-center">
            <div className="flex flex-col items-center gap-4">
              {project.icon ? (
                <img src={project.icon} alt="" className="size-20 rounded-[22px] bg-white/90 object-contain p-2 shadow-[0_10px_30px_rgba(0,0,0,0.08)] md:size-24" />
              ) : (
                <span className="grid size-20 place-items-center rounded-[22px] border border-(--i-ink)/20 font-script text-[40px] md:size-24">{project.title.slice(0, 1)}</span>
              )}
              <div>
                <h1 className="ink-display text-[clamp(2.4rem,8vw,5.2rem)] uppercase leading-[0.9]">{project.title}</h1>
                <p className="mt-3 font-serif-accent text-[clamp(1.15rem,2.2vw,1.55rem)] italic text-(--i-ink)/75">{project.summary}</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="rounded-full border border-(--i-ink)/20 px-3 py-1 font-body text-[10px] uppercase tracking-[0.22em] text-(--i-ink)/70">{project.type}</span>
                {project.version ? <span className="rounded-full border border-(--i-ink)/20 px-3 py-1 font-body text-[10px] uppercase tracking-[0.22em] text-(--i-ink)/70">{project.version}</span> : null}
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} className="mt-8 flex justify-center">
            {project.downloadUrl ? (
              <a href={project.downloadUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full bg-(--i-ink) px-8 py-3.5 font-body text-[12px] font-semibold uppercase tracking-[0.22em] text-(--i-paper)">
                Download <Download size={15} />
              </a>
            ) : (
              <p className="rounded-full border border-(--i-ink)/25 px-7 py-3.5 font-body text-[12px] uppercase tracking-[0.22em] text-(--i-ink)/60">Download link coming soon</p>
            )}
          </Reveal>

          <Reveal delay={120} className="mt-12">
            <AppPreview title={project.title} poster={project.screenshots[0] ?? project.thumb} videoUrl={project.videoUrl} icon={project.icon} />
          </Reveal>

          <Reveal delay={140} className="mx-auto mt-10 max-w-4xl">
            <h2 className="text-center font-body text-[11px] font-bold uppercase tracking-[0.3em] text-(--i-ink)/50">Screenshots</h2>
            <div className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
              {project.screenshots.map((src) => (
                <div key={src} className="w-[min(210px,68vw)] shrink-0 snap-center">
                  <div className="phone-bezel">
                    <div className="phone-notch" aria-hidden="true" />
                    <div className="phone-screen">
                      <img src={src} alt={`${project.title} screenshot`} loading="lazy" className="absolute inset-0 size-full object-cover" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="mx-auto mt-14 max-w-2xl">
            <Reveal delay={80}>
              <h2 className="font-body text-[11px] font-bold uppercase tracking-[0.3em] text-(--i-ink)/50">Overview</h2>
              {project.details.map((para, i) => (
                <p key={i} className="mt-5 font-body text-[15px] leading-relaxed text-(--i-ink)/75 md:text-[16px]">{para}</p>
              ))}
            </Reveal>

            <Reveal delay={110} className="mt-10">
              <h2 className="font-body text-[11px] font-bold uppercase tracking-[0.3em] text-(--i-ink)/50">Key features</h2>
              <ul className="mt-4 space-y-3">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 font-body text-[15px] text-(--i-ink)/85">
                    <Star size={12} className="mt-1.5 shrink-0 text-(--i-ink)/60" /> {f}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={140} className="mt-12 flex justify-center">
              <Link href="/#work" className="inline-flex items-center gap-2 rounded-full border border-(--i-ink)/25 px-5 py-2.5 font-body text-[11px] font-semibold uppercase tracking-[0.24em] hover:bg-(--i-ink) hover:text-(--i-paper)">
                <ArrowLeft size={14} /> Back to Work
              </Link>
            </Reveal>
          </div>
        </div>
      </main>
      <Footer variant="blog" />
    </>
  );
}
