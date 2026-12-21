import { site } from '@/content/site';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import InkFrame from './InkFrame';
import { Play, Star } from './Icons';

export default function YouTube() {
  const [featured, ...rest] = site.buildLog.videos;
  return (
    <section id="videos" className="relative py-[clamp(32px,4.5vw,72px)]">
      <div className="ink-wrap" data-thread-lane="true">
        <SectionHeading small="build" big="LOG" />

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[1.4fr_1fr] md:gap-12">
          <Reveal>
            <a href={featured.url} className="group block">
              <div className="relative aspect-video" data-thread-card>
                <div className="relative size-full overflow-hidden rounded-[10px] bg-(--i-ink)/5">
                  <img src={featured.thumb} alt="" loading="lazy" className="work-media size-full object-cover group-hover:scale-[1.04]" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid size-14 place-items-center rounded-full bg-(--i-paper)/90 text-(--i-ink) shadow-lg transition-transform duration-300 group-hover:scale-110 md:size-16">
                      <Play size={16} className="translate-x-[1px]" />
                    </span>
                  </span>
                </div>
                <InkFrame />
              </div>
              <p className="mt-3 px-1 font-body text-[9px] uppercase tracking-[0.2em] text-(--i-ink)/45 md:mt-4 md:text-[10px] md:tracking-[0.28em]">{featured.label}</p>
              <h3 className="mt-2 px-1 font-serif-accent text-[clamp(1.5rem,2.5vw,2.4rem)] leading-tight">{featured.title}</h3>
            </a>
          </Reveal>

          <div className="grid grid-cols-2 content-start gap-x-4 gap-y-10 md:grid-cols-1 md:gap-12">
            {rest.map((v, i) => (
              <Reveal key={v.title} delay={100 + i * 100}>
                <a href={v.url} className="group block">
                  <div className="relative aspect-video" data-thread-card>
                    <div className="relative size-full overflow-hidden rounded-[10px] bg-(--i-ink)/5">
                      <img src={v.thumb} alt="" loading="lazy" className="work-media size-full object-cover group-hover:scale-[1.04]" />
                      <span className="absolute inset-0 grid place-items-center">
                        <span className="grid size-9 place-items-center rounded-full bg-(--i-paper)/90 text-(--i-ink) shadow-lg transition-transform duration-300 group-hover:scale-110 md:size-12">
                          <Play size={14} className="translate-x-[1px]" />
                        </span>
                      </span>
                    </div>
                    <InkFrame flip />
                  </div>
                  <p className="mt-3 px-1 font-body text-[9px] uppercase tracking-[0.2em] text-(--i-ink)/45 md:mt-4 md:text-[10px] md:tracking-[0.28em]">{v.label}</p>
                  <h3 className="mt-2 px-1 font-serif-accent text-[1.05rem] leading-tight md:text-[clamp(1.2rem,1.6vw,1.5rem)]">{v.title}</h3>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-12 flex justify-center md:mt-16">
          <a href={site.buildLog.channel} target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center gap-3 pb-3 font-serif-accent text-[clamp(1.35rem,2vw,1.8rem)] italic">
            {site.ui.exploreChannel}
            <Star size={13} className="text-(--i-ink)/60 transition-transform duration-500 group-hover:rotate-90" />
            <svg viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-3 w-full overflow-visible" aria-hidden="true">
              <path d="M3 8C60 2 110 11 160 6S250 3 297 7" fill="none" stroke="var(--i-ink)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
