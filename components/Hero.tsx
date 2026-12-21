'use client';

import { useEffect, useRef } from 'react';
import { site } from '@/content/site';
import SiteHeader from './SiteHeader';
import { Mountain } from './Icons';

export default function Hero({ entered }: { entered: boolean }) {
  const rootRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const wordRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const inner = innerRef.current;
    if (!root || !inner) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduce) return;

    let tx = 0, ty = 0, cx = 0, cy = 0, sy = 0, raf = 0, active = false;
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      inner.style.transform = `translate3d(${cx.toFixed(2)}px, ${(cy + sy).toFixed(2)}px, 0) rotate(${(cx * 0.015).toFixed(3)}deg)`;
      if (titleRef.current) titleRef.current.style.setProperty('--sy', `${(-sy * 0.55).toFixed(2)}px`);
      if (wordRef.current) wordRef.current.style.setProperty('--sy', `${(-sy * 0.3).toFixed(2)}px`);
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05 || active) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

    const onMove = (e: PointerEvent) => {
      if (!fine) return;
      const r = root.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 26;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 16;
      active = true;
      kick();
    };
    const onLeave = () => { tx = 0; ty = 0; active = false; kick(); };
    const onScroll = () => {
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      sy = y * 0.09;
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
      <div ref={titleRef} className="ink-hero-title" aria-hidden="true">
        <span className="ink-grain-text">{site.firstName}</span>
      </div>

      <svg className="ink-splatter" viewBox="0 0 1200 700" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1" opacity="0.5">
          <path d="M120 300c90-26 180-30 260-8M180 470c-30 60-70 110-40 150 22 28 80 18 120-6" />
          <path d="M880 120c70-40 130-20 128 34-2 60-90 90-140 130" />
          <path d="M940 430c60 30 120 44 190 40" />
        </g>
        <g fill="currentColor">
          {[[210,240,5],[240,215,3],[265,238,2],[185,275,2.4],[520,90,2.6],[555,70,1.8],[930,210,4],[965,240,2.4],[1005,215,3],[1045,265,1.8],[885,545,2.4],[920,580,3.4],[1120,455,1.8],[345,115,2],[705,635,1.6],[435,80,1.5],[1155,325,1.6],[150,360,2],[1080,360,2.2],[640,120,1.6]].map(([cx,cy,r],i)=>(
            <circle key={i} cx={cx} cy={cy} r={r} opacity="0.75" />
          ))}
        </g>
        <g fill="currentColor">
          <path className="ink-float" d="M470 40c1.2 16 5 24 20 28-15 4-18.8 12-20 28-1.2-16-5-24-20-28 15-4 18.8-12 20-28Z" />
          <path className="ink-float ink-float-b" d="M1090 190c1 13 4 19 16 22-12 3-15 9-16 22-1-13-4-19-16-22 12-3 15-9 16-22Z" />
          <path className="ink-float ink-float-b" d="M255 400c1 13 4 19 16 22-12 3-15 9-16 22-1-13-4-19-16-22 12-3 15-9 16-22Z" />
          <path className="ink-float" d="M760 120c.8 10 3.2 14.5 12.5 17-9.3 2.5-11.7 7-12.5 17-.8-10-3.2-14.5-12.5-17 9.3-2.5 11.7-7 12.5-17Z" />
        </g>
        <g stroke="currentColor" strokeWidth="1" opacity="0.45">
          <path d="M255 330v150M1090 300v130M470 150v90" />
        </g>
      </svg>

      <div className="ink-haze" aria-hidden="true" />

      <div className="ink-figure" aria-hidden="true">
        <div ref={innerRef} className="ink-figure-inner">
          <div className="ink-glow">
          </div>
          <div className="ink-photo">
            <img src="/images/hero-figure.png" alt="" draggable={false} className="h-full w-full max-w-none select-none" />
          </div>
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
