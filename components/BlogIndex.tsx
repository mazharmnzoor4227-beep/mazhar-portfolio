'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { postCategories, posts, postCounts, sortedPosts, readMinutes, formatBlogDate, type PostCategory } from '@/content/posts';
import { site } from '@/content/site';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { ArrowUpRight, Star } from './Icons';

export default function BlogIndex() {
  const [filter, setFilter] = useState<PostCategory | 'all'>('all');
  const filtered = useMemo(() => (filter === 'all' ? sortedPosts : sortedPosts.filter((p) => p.category === filter)), [filter]);
  const tabs: { id: PostCategory | 'all'; label: string }[] = [{ id: 'all', label: 'All' }, ...postCategories.map((c) => ({ id: c, label: c }))];

  return (
    <section className="ink-wrap pb-[clamp(96px,12vw,176px)] pt-[clamp(24px,5vw,72px)]">
      <h1 className="sr-only">Blog</h1>
      <SectionHeading small="from the" big="BLOG" />
      <Reveal className="mx-auto mt-12 max-w-xl text-center" delay={80}>
        <p className="font-serif-accent text-[clamp(1.3rem,2vw,1.75rem)] italic leading-snug text-(--i-ink)/75">
          Notes on product thinking, design practice and building software, written plainly.
        </p>
      </Reveal>

      <Reveal delay={130}>
        <div role="tablist" aria-label="Filter posts by topic" className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          {tabs.map((t, i) => {
            const active = filter === t.id;
            return (
              <div key={t.id} className="flex items-center gap-5">
                {i > 0 ? <Star size={11} className="shrink-0 text-(--i-ink)/25" /> : null}
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(t.id)}
                  className={`relative pb-2 font-serif-accent text-[clamp(1.2rem,1.9vw,1.65rem)] italic transition-colors ${active ? 'text-(--i-ink)' : 'text-(--i-ink)/45 hover:text-(--i-ink)/80'}`}
                >
                  {t.label}
                  <sup className="ml-1 font-body text-[10px] not-italic tracking-[0.1em] text-(--i-ink)/45">{postCounts(t.id)}</sup>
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

      <div className="sr-only" aria-live="polite">{filtered.length} posts shown</div>

      <Reveal delay={180}>
        <ul key={filter} className="mx-auto mt-16 max-w-4xl border-t border-(--i-ink)/15">
          {filtered.map((p, i) => (
            <li key={p.slug} className="border-b border-(--i-ink)/15" style={{ animation: `card-in 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 50}ms both` }}>
              <Link href={`/blog/${p.slug}`} className="group flex items-start justify-between gap-6 py-9 md:gap-10 md:py-11">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[10px] uppercase tracking-[0.28em] text-(--i-ink)/50">
                    {p.featured === 'latest' ? <span className="font-script text-[24px] normal-case leading-none tracking-normal text-(--i-ink)">{site.ui.latest}</span> : null}
                    <span>{p.category}</span>
                    <Star size={9} className="shrink-0 text-(--i-ink)/30" />
                    <time dateTime={p.date}>{formatBlogDate(p.date)}</time>
                    <Star size={9} className="shrink-0 text-(--i-ink)/30" />
                    <span>{readMinutes(p)} min read</span>
                  </p>
                  <h2 className="mt-4 font-serif-accent text-[clamp(1.7rem,3.3vw,2.8rem)] leading-[1.08] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">{p.title}</h2>
                  <p className="mt-3 max-w-2xl font-body text-[14px] leading-relaxed text-(--i-ink)/60 md:text-[15px]">{p.excerpt}</p>
                </div>
                <span className="group-arrow mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-(--i-ink)/30 transition-colors duration-300 group-hover:bg-(--i-ink) group-hover:text-(--i-paper)">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
