'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { work, workCategories, type WorkCategory } from '@/content/work';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import InkFrame from './InkFrame';
import WorkPreview from './WorkPreview';
import AppPhoneMedia from './AppPhoneMedia';
import { Star } from './Icons';

export default function Work() {
  const [filter, setFilter] = useState<WorkCategory>('stores');

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of workCategories) map[c.id] = work.filter((w) => w.category === c.id).length;
    return map;
  }, []);

  const visible = useMemo(() => work.filter((w) => w.category === filter), [filter]);
  const apps = filter === 'apps';

  useEffect(() => {
    const id = requestAnimationFrame(() => window.dispatchEvent(new Event('thread:remeasure')));
    return () => cancelAnimationFrame(id);
  }, [filter]);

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

        {apps ? (
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((w, i) => (
              <div key={w.id} className="work-card min-w-0" style={{ '--d': `${Math.min(i, 5) * 40}ms` } as React.CSSProperties}>
                <Link href={`/apps/${w.slug}`} className="group block" aria-label={`${w.title} app details`}>
                  <div className="phone-card" data-thread-card>
                    <div className="phone-bezel">
                      <div className="phone-notch" aria-hidden="true" />
                      <div className="phone-screen">
                        <AppPhoneMedia title={w.title} poster={w.thumb} videoUrl={w.videoUrl} icon={w.icon} />
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-start gap-2 px-0.5 sm:mt-4 sm:gap-3 sm:px-1">
                    {w.icon ? (
                      <img src={w.icon} alt="" className="mt-0.5 size-8 shrink-0 rounded-[9px] object-cover sm:size-9 sm:rounded-[10px]" />
                    ) : (
                      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-[10px] border border-(--i-ink)/20 font-script text-[20px]">{w.title.slice(0, 1)}</span>
                    )}
                    <div className="min-w-0">
                      <h3 className="ink-display truncate text-[clamp(1.15rem,3.4vw,1.55rem)] uppercase leading-[0.95]">{w.title}</h3>
                      <p className="mt-1.5 line-clamp-2 font-body text-[9px] uppercase tracking-[0.16em] text-(--i-ink)/50">{w.type}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 md:mt-16 md:gap-x-12 md:gap-y-20">
            {visible.map((w, i) => (
              <div key={w.id} className="work-card" style={{ '--d': `${Math.min(i, 5) * 40}ms` } as React.CSSProperties}>
                <a href={w.url} target="_blank" rel="noopener noreferrer" className="group block" aria-label={`Open ${w.title}`}>
                  <div className="relative aspect-[16/10]" data-thread-card>
                    <div className="size-full p-[10px]">
                      <div className="relative size-full overflow-hidden rounded-[10px] bg-(--i-ink)/5">
                        <img src={w.thumb} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover" />
                        <WorkPreview title={w.title} poster={w.thumb} videoUrl={w.videoUrl} fit="cover" />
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
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
