'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { work, workCategories, type WorkCategory } from '@/content/work';
import { site } from '@/content/site';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import InkFrame from './InkFrame';
import { ArrowUpRight, Star } from './Icons';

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

  // After filtering, page height changes: tell the thread to remeasure
  // (debounced there) so its single line stays correct and never hangs.
  useEffect(() => {
    const id = requestAnimationFrame(() => window.dispatchEvent(new Event('thread:remeasure')));
    return () => cancelAnimationFrame(id);
  }, [filter, expanded]);

  return (
    <section id="work" className="relative py-[clamp(32px,4.5vw,72px)]">
      <div className="ink-wrap">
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
            const isSite = w.category === 'stores';
            return (
              <div key={w.id} className="work-card" style={{ '--d': `${Math.min(i,5) * 40}ms` } as React.CSSProperties}>
                <Link href={`/projects/${w.slug}`} className="group block" aria-label={`${w.title} details and demo video`}>
                  <div className="relative aspect-[16/10]" data-thread-card>
                    <div className="size-full overflow-hidden rounded-[10px] bg-(--i-ink)/5">
                      <video
                        src={`/videos/${w.slug}.mp4`}
                        poster={w.thumb}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        disablePictureInPicture
                        className="work-media pointer-events-none size-full object-cover"
                      />
                    </div>
                    {w.icon ? <img src={w.icon} alt="" className="absolute left-3 top-3 size-9 rounded-[9px] bg-white/90 object-contain p-1 shadow" /> : null}
                    <InkFrame flip={i % 2 === 1} />
                  </div>
                </Link>
                <div className="mt-4 flex px-1">
                  {isSite ? (
                    <a href={w.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-(--i-ink) px-5 py-2.5 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-(--i-paper)">
                      Visit Demo <ArrowUpRight size={12} />
                    </a>
                  ) : (
                    <Link href={`/projects/${w.slug}`} className="inline-flex items-center gap-1.5 rounded-full bg-(--i-ink) px-5 py-2.5 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-(--i-paper)">
                      View Detail <ArrowUpRight size={12} />
                    </Link>
                  )}
                </div>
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
