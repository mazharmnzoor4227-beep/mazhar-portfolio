import Link from 'next/link';
import { site } from '@/content/site';
import { posts, sortedPosts } from '@/content/posts';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import InkFrame from './InkFrame';
import BlogCoverArt from './BlogCoverArt';
import { ArrowUpRight, Star } from './Icons';

export default function BlogTeasers() {
  const latest = sortedPosts.find((p) => p.featured === 'latest') ?? sortedPosts[0];
  const mostRead = posts.filter((p) => p.featured === 'most-read').slice(0, 2);
  const cards = [latest, ...mostRead];

  return (
    <section id="blog" className="relative py-[clamp(32px,4.5vw,72px)]">
      <div className="ink-wrap" data-thread-lane="true">
        <SectionHeading small="from the" big="BLOG" />

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-16 md:grid-cols-3 md:gap-x-10 md:gap-y-16">
          {cards.map((p, i) => {
            const badge = p.featured === 'latest' ? site.ui.latest : site.ui.mostRead;
            return (
              <Reveal key={p.slug} delay={i * 110} className={i === 0 ? 'col-span-2 md:col-span-1' : 'col-span-1'}>
                <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col">
                  <div className="relative">
                    <div className="relative aspect-[384/240]" data-thread-card>
                      <div className="size-full overflow-hidden rounded-[10px] bg-(--i-ink)/[0.025]">
                        <BlogCoverArt slug={p.slug} />
                      </div>
                      <InkFrame flip={i > 0} />
                    </div>
                    <span className="absolute -top-3 left-3 z-20 bg-(--i-paper) px-2 font-script text-[22px] leading-tight md:-top-4 md:left-7 md:text-[28px]">
                      {badge}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif-accent text-[1.15rem] leading-tight md:mt-7 md:text-[clamp(1.5rem,2.1vw,2rem)]">{p.title}</h3>
                  <p className="mt-3 line-clamp-3 font-body text-[13px] text-(--i-ink)/60 md:line-clamp-none md:text-[14px]">{p.excerpt}</p>
                  <span className="mt-3 inline-flex w-fit items-center gap-2 border-b border-(--i-ink)/30 pb-1 font-body text-[10px] uppercase tracking-[0.28em] transition-colors group-hover:border-(--i-ink) md:mt-5">
                    {site.ui.read}
                    <ArrowUpRight size={12} className="group-arrow-90 transition-transform duration-300" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 flex justify-center md:mt-16" delay={80}>
          <Link href="/blog" className="group relative inline-flex items-center gap-3 pb-3 font-serif-accent text-[clamp(1.35rem,2vw,1.8rem)] italic">
            {site.ui.exploreWriting}
            <Star size={13} className="text-(--i-ink)/60 transition-transform duration-500 group-hover:rotate-90" />
            <svg viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-3 w-full overflow-visible" aria-hidden="true">
              <path d="M3 8C60 2 110 11 160 6S250 3 297 7" fill="none" stroke="var(--i-ink)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
