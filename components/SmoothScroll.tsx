'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    // Keep ScrollTrigger (thread/headings) in sync with Lenis, driven by
    // GSAP's ticker — unsynced scrub was lagging/breaking after clicks.
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"], a[href^="/#"]');
      if (!target) return;
      const raw = target.getAttribute('href') ?? '';
      const hash = raw.includes('#') ? raw.slice(raw.indexOf('#')) : '';
      if (hash.length < 2) return;
      const el = document.querySelector(hash);
      if (!el) return;
      if (raw.startsWith('/#') && window.location.pathname !== '/') return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.2 });
      history.pushState(null, '', hash);
    };
    document.addEventListener('click', onClick);
    return () => {
      gsap.ticker.remove(tick);
      document.removeEventListener('click', onClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
