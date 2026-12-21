import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import InkFrame from '@/components/InkFrame';
import { ArrowLeft, ArrowUpRight, Star } from '@/components/Icons';
import { caseStudies, getCaseStudy, nextCaseStudy } from '@/content/caseStudies';
import { site } from '@/content/site';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: 'Not found' };
  return {
    title: study.title,
    description: study.subtitle,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: {
      title: `${study.title} — ${site.name}`,
      description: study.subtitle,
      url: `/case-studies/${study.slug}`,
      type: 'article',
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const next = nextCaseStudy(study.slug);

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader variant="page" />
      <main className="flex-1">
        <article className="ink-wrap pb-[clamp(96px,12vw,176px)] pt-[clamp(24px,5vw,72px)]">
          <div className="mx-auto max-w-[820px]">
            <Reveal>
              <Link href="/#work" className="group inline-flex items-center gap-2 font-body text-[10px] uppercase tracking-[0.28em] text-(--i-ink)/55 transition-colors hover:text-(--i-ink)">
                <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
                Back to work
              </Link>
              <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[10px] uppercase tracking-[0.28em] text-(--i-ink)/50">
                <span className="font-script text-[22px] normal-case tracking-normal text-(--i-ink)/70">no. {study.no}</span>
                <Star size={9} className="shrink-0 text-(--i-ink)/30" />
                <span>{study.category}</span>
                <Star size={9} className="shrink-0 text-(--i-ink)/30" />
                <span>{study.timeline}</span>
              </p>
              <h1 className="ink-display mt-5 text-[clamp(2.8rem,7vw,5.5rem)] uppercase leading-[0.9]">{study.title}</h1>
              <p className="mt-6 font-serif-accent text-[clamp(1.25rem,2vw,1.65rem)] italic leading-snug text-(--i-ink)/70">{study.subtitle}</p>
            </Reveal>

            <Reveal className="relative mt-12 aspect-[16/10]" delay={90}>
              <div className="size-full overflow-hidden rounded-[10px] bg-(--i-ink)/5">
                <img src={study.thumb} alt={study.title} className="size-full object-cover" />
              </div>
              <InkFrame />
            </Reveal>

            <Reveal className="mt-12 grid grid-cols-3 gap-4 border-y border-(--i-ink)/15 py-6" delay={120}>
              {study.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-body text-[9px] uppercase tracking-[0.25em] text-(--i-ink)/45 md:text-[10px]">{m.label}</p>
                  <p className="mt-2 font-serif-accent text-[clamp(1.5rem,3vw,2.4rem)] leading-none">{m.value}</p>
                </div>
              ))}
            </Reveal>

            <div className="mt-14 space-y-12">
              {study.sections.map((sec, idx) => (
                <Reveal key={sec.heading} delay={Math.min(idx * 60, 180)}>
                  <h2 className="font-serif-accent text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight">{sec.heading}</h2>
                  <div className="mt-4 space-y-4">
                    {sec.body.map((p, i) => (
                      <p key={i} className="font-body text-[16px] leading-[1.85] text-(--i-ink)/85 md:text-[17px]">
                        {p}
                      </p>
                    ))}
                  </div>
                  {sec.bullets ? (
                    <ul className="mt-5 space-y-3 border-l border-(--i-ink)/20 pl-5">
                      {sec.bullets.map((b) => (
                        <li key={b} className="font-body text-[15px] leading-relaxed text-(--i-ink)/75">
                          {b}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </Reveal>
              ))}
            </div>

            <Reveal delay={80}>
              <Link href={`/case-studies/${next.slug}`} className="group mt-20 block border-t border-(--i-ink)/15 pt-10">
                <span className="font-script text-[28px] leading-none text-(--i-ink)/70">next case study</span>
                <span className="mt-4 flex items-end justify-between gap-6">
                  <span className="ink-display text-[clamp(1.8rem,3.4vw,2.8rem)] uppercase leading-[0.95]">{next.title}</span>
                  <span className="mb-1 grid size-11 shrink-0 place-items-center rounded-full border border-(--i-ink)/30 transition-colors duration-300 group-hover:bg-(--i-ink) group-hover:text-(--i-paper)">
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </span>
              </Link>
            </Reveal>
          </div>
        </article>
      </main>
      <Footer variant="post" />
    </div>
  );
}
