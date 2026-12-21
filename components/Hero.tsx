'use client';

import { useEffect, useRef } from 'react';
import { site } from '@/content/site';
import SiteHeader from './SiteHeader';
import { Mountain } from './Icons';
import HeroInk, { heroInkBox } from './HeroInk';

export default function Hero({ entered }: { entered: boolean }) {
  const rootRef = useRef<HTMLElement | null>(null);
  const figureRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const figure = figureRef.current;
    if (!root || !figure) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduce) return;

    let tx = 0, cx = 0, sy = 0, raf = 0, active = false;
    const loop = () => {
      cx += (tx - cx) * 0.08;
      figure.style.transform = `translate3d(calc(-55.8% + ${cx.toFixed(2)}px), ${sy.toFixed(2)}px, 0)`;
      if (Math.abs(tx - cx) > 0.05 || active) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const onMove = (e: PointerEvent) => {
      if (!fine) return;
      tx = (e.clientX / window.innerWidth - 0.5) * 16;
      active = true;
      kick();
    };
    const onLeave = () => { tx = 0; active = false; kick(); };
    const onScroll = () => {
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      sy = y * -0.28;
      kick();
    };
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="home" ref={rootRef} className={`ink-stage relative h-[100svh] min-h-[560px] w-full overflow-hidden ${entered ? 'is-entered' : ''}`}>
      <div className="absolute left-1/2 -translate-x-1/2 text-(--i-ink)" style={{ top: heroInkBox.top, width: heroInkBox.width, height: heroInkBox.height }}>
        <HeroInk play={entered} />
      </div>

      <p className={`ink-hero-script ${entered ? 'is-drawn' : ''}`} aria-hidden="true">
        {site.lastName.toLowerCase()}
      </p>

      <div className="ink-haze" aria-hidden="true" />

      <div ref={figureRef} className="ink-figure" aria-hidden="true">
        <div className="ink-glow" />
        <div className="ink-photo">
          <img src="/images/hero-figure.png" alt="" draggable={false} className="h-full w-full max-w-none select-none" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-10">
        <SiteHeader variant="hero" />

        <div className="ink-phone-labels absolute inset-x-0 flex flex-col items-center gap-2.5 md:hidden">
          <p className="ink-hero-item flex items-baseline gap-2.5" style={{ '--d': '1500ms' } as React.CSSProperties}>
            <span className="font-body text-[9px] uppercase tracking-[0.32em] text-(--i-ink)/45">Based in</span>
            <span className="font-serif-accent text-[19px] italic leading-none">{site.region}<Mountain className="ml-[0.3em] inline-block size-[1em] -translate-y-[0.08em]" /></span>
          </p>
          <p className="ink-hero-item flex items-baseline gap-2.5" style={{ '--d': '1750ms' } as React.CSSProperties}>
            <span className="font-body text-[9px] uppercase tracking-[0.32em] text-(--i-ink)/45">Working as</span>
            <span className="font-serif-accent text-[19px] italic leading-none">{site.role}</span>
          </p>
        </div>

        <div className="absolute inset-x-0 hidden justify-between px-[6vw] portrait:top-[86px] landscape:bottom-[20svh] md:flex">
          <div className="ink-hero-item text-left" style={{ '--d': '1500ms' } as React.CSSProperties}>
            <p className="font-body text-[9px] uppercase tracking-[0.32em] text-(--i-ink)/45 md:text-[10px]">Based in</p>
            <p className="mt-2 font-serif-accent text-[clamp(19px,2.1vw,34px)] italic leading-none">
              {site.region}<Mountain className="ml-[0.3em] inline-block size-[1em] -translate-y-[0.08em]" />
            </p>
            <p className="mt-2 font-body text-[11px] tracking-[0.08em] text-(--i-ink)/55">{site.country} — {site.coords}</p>
          </div>
          <div className="ink-hero-item text-right" style={{ '--d': '1750ms' } as React.CSSProperties}>
            <p className="font-body text-[9px] uppercase tracking-[0.32em] text-(--i-ink)/45 md:text-[10px]">Working as</p>
            <p className="mt-2 font-serif-accent text-[clamp(19px,2.1vw,34px)] italic leading-none">{site.role}</p>
            <p className="mt-2 font-body text-[11px] tracking-[0.08em] text-(--i-ink)/55">{site.name} — Portfolio ’{site.yearTag}</p>
          </div>
        </div>

        <div className="ink-hero-item absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 mix-blend-difference md:flex" style={{ '--d': '2100ms' } as React.CSSProperties}>
          <span className="font-body text-[10px] uppercase tracking-[0.35em] text-white/70">Scroll</span>
          <span className="relative block h-10 w-px overflow-hidden bg-white/25">
            <span className="ink-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-white/80" />
          </span>
        </div>
      </div>
    </section>
  );
}
