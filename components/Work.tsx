'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { work, workCategories, type WorkCategory } from '@/content/work';
import { site } from '@/content/site';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import InkFrame from './InkFrame';
import WorkPreview from './WorkPreview';
import { Star } from './Icons';

const INITIAL = 6;

export default function Work() {
  const [filter, setFilter] = useState<WorkCategory | 'all'>('all');
  const [expanded, setExpanded] = useState(false);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: work.length };
    for (const c of workCategories) if (c.id !== 'all') map[c.id] = work.filter((w) => w.category === c.id).length;
    return map;
  }, []);

  const visible = useMemo(() => {
    if (filter !== 'all') return work.filter((w) => w.category === filter);
    return expanded ? work : work.slice(0, INITIAL);
  }, [filter, expanded]);

  const remaining = work.length - INITIAL;

  useEffect(() => {
    const id = requestAnimationFrame(() => window.dispatchEvent(new Event('thread:remeasure')));
    return () => cancelAnimationFrame(id);
  }, [filter, expanded]);

  return (
    <section id="work" className="relative py-[clamp(32px,4.5vw,72px)]">
      <div className="ink-wrap" data-thread-lane="true">
        <SectionHeading small="selected" big="WORK" />

        <Reveal delay={60}>
          <div role="tablist" aria-label="Filter work" className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            {workCategories.map((c, i) => {
              const active = filter === c.id;
              return (
                <div key={c.id} className="flex items-center gap-5">
                  {i > 0 ? <Star size={11} className="shrink-0 text-(--i-ink)/25" /> : null}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(c.id)}
                    className={`relative pb-2 font-serif-accent text-[clamp(1.2rem,1.9vw,1.65rem)] italic transition-colors ${active ? 'text-(--i-ink)' : 'text-(--i-ink)/45 hover:text-(--i-ink)/80'}`}
                  >
                    {c.label}
                    <sup className="ml-1 font-body text-[10px] not-italic tracking-[0.1em] text-(--i-ink)/45">{counts[c.id]}</sup>
                    {active ? (
                      <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="ink-tab-line is-active absolute inset-x-0 -bottom-0.5 h-2.5 w-full overflow-visible" aria-hidden="true">
                        <path d="M2 6C26 1 68 9 98 4" fill="none" stroke="var(--i-ink)" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    ) : null}
                  </button>
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className="sr-only" aria-live="polite">{visible.length} projects shown</div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 md:mt-16 md:gap-x-12 md:gap-y-20">
          {visible.map((w, i) => {
            const external = w.kind === 'website';
            const card = (
              <>
                <div className="relative aspect-[16/10]" data-thread-card>
                  <div className="size-full p-[10px]">
                    <div className="relative size-full overflow-hidden rounded-[10px] bg-(--i-ink)/5">
                      {w.kind === 'app' ? (
                        <img src={w.thumb} alt="" aria-hidden="true" className="absolute inset-0 size-full scale-125 object-cover blur-2xl" />
                      ) : null}
                      <img src={w.thumb} alt="" aria-hidden="true" className={`absolute inset-0 size-full ${w.kind === 'app' ? 'object-contain' : 'object-cover'}`} />
                      <WorkPreview title={w.title} poster={w.thumb} videoUrl={w.kind === 'website' ? w.videoUrl : undefined} fit={w.kind === 'app' ? 'contain' : 'cover'} />
                    </div>
                  </div>
                  <InkFrame flip={i % 2 === 1} />
                </div>
                <div className="mt-4 flex items-end justify-between gap-3 px-1 md:mt-6 md:gap-6">
                  <div className="min-w-0">
                    <p className="font-script text-[17px] leading-none text-(--i-ink)/60 md:text-[22px]">no. {String(w.no).padStart(2, '0')}</p>
                    <h3 className="ink-display mt-2 line-clamp-2 break-words text-[clamp(1.25rem,5.4vw,1.9rem)] uppercase leading-[0.95] md:line-clamp-1 md:text-[clamp(1.9rem,3.2vw,3rem)]">{w.title}</h3>
                    <p className="mt-2 line-clamp-2 font-body text-[9px] uppercase tracking-[0.18em] text-(--i-ink)/50 md:line-clamp-1 md:text-[10px] md:tracking-[0.28em]">{w.type}</p>
                  </div>
                  <span className="work-arrow mb-1 hidden size-11 shrink-0 place-items-center rounded-full border border-(--i-ink)/30 transition-colors duration-300 group-hover:bg-(--i-ink) group-hover:text-(--i-paper) sm:grid">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:rotate-45">
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </span>
                </div>
              </>
            );

            return (
              <div key={w.id} className="work-card" style={{ '--d': `${Math.min(i, 5) * 40}ms` } as React.CSSProperties}>
                {external ? (
                  <a href={w.url} target="_blank" rel="noopener noreferrer" className="group block" aria-label={`Open ${w.title}`}>
                    {card}
                  </a>
                ) : (
                  <Link href={`/apps/${w.slug}`} className="group block" aria-label={`${w.title} app details`}>
                    {card}
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {filter === 'all' ? (
          <div className="mt-12 flex justify-center md:mt-16">
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
              className="group relative inline-flex items-center gap-3 pb-3 font-serif-accent text-[clamp(1.35rem,2vw,1.8rem)] italic"
            >
              {expanded ? site.ui.seeLess : site.ui.seeMore(remaining)}
              <Star size={14} className={`text-(--i-ink)/60 transition-transform duration-500 ${expanded ? 'rotate-180' : 'group-hover:rotate-90'}`} />
              <svg viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-3 w-full overflow-visible" aria-hidden="true">
                <path d="M3 8C60 2 110 11 160 6S250 3 297 7" fill="none" stroke="var(--i-ink)" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
