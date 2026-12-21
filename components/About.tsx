import { site } from '@/content/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { Mountain, Star } from './Icons';

export default function About() {
  return (
    <section id="about" className="relative py-[clamp(32px,4.5vw,72px)]">
      <div className="ink-wrap" data-thread-lane="true">
        <SectionHeading small="about" big="ME" />

        <Reveal className="mt-14 text-center" delay={80}>
          <p className="mx-auto max-w-[30ch] font-serif-accent text-[clamp(1.7rem,3.3vw,3rem)] leading-[1.16]">
            {site.statement.before}
            <em>{site.statement.emphasised[0]}</em>
            {site.statement.middle}
            <em>{site.statement.emphasised2[0]}</em>
            {site.statement.after}
          </p>
        </Reveal>

        <Reveal as="div" delay={160}>
          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-4 gap-y-2 font-serif-accent text-[clamp(1.05rem,1.6vw,1.35rem)] italic text-(--i-ink)/65">
            {site.aboutList.map((item, i) => (
              <li key={item} className="flex items-center gap-4">
                {i > 0 ? <Star size={11} className="shrink-0 text-(--i-ink)/35" /> : null}
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14 flex justify-center" delay={220}>
          <div className="text-center">
            <p className="font-body text-[10px] uppercase tracking-[0.32em] text-(--i-ink)/45">Based in</p>
            <p className="mt-2 inline-flex items-center gap-2 font-serif-accent text-[clamp(22px,2.4vw,34px)] italic leading-none">
              {site.region}
              <Mountain className="size-[1.05em] -translate-y-[0.06em]" />
            </p>
            <p className="mt-2 font-body text-[11px] tracking-[0.08em] text-(--i-ink)/55">{site.country} — {site.coords}</p>
          </div>
        </Reveal>

        <Reveal className="relative mt-20 h-[clamp(64px,9vw,128px)]">
          <svg viewBox="0 0 1200 110" preserveAspectRatio="none" aria-hidden="true" className="thread absolute inset-0 h-full w-full overflow-visible">
            <path d="M2 10C120 10 170 78 380 84S680 22 900 42s240 44 298 8" fill="none" stroke="var(--i-ink)" strokeWidth="1.6" strokeLinecap="round" style={{ '--len': 2200 } as React.CSSProperties} />
            <path d="M1192 58l12-8-13-10" fill="none" stroke="var(--i-ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Reveal>
      </div>
    </section>
  );
}
