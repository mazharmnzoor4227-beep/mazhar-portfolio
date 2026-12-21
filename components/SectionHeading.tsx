'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from './Icons';

type Props = { small: string; big: string; className?: string };

/**
 * Section heading like the reference: small script word overlapping the top
 * of a huge ink-display word whose fill inks in left-to-right, scrubbed by
 * scroll (outline first, solid ink as it passes). The page thread line
 * passes in a wave underneath — no separate underline.
 */
export default function SectionHeading({ small, big, className = '' }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--fill', '100%');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const state = { fill: 0 };
    el.style.setProperty('--fill', '0%');
    const tween = gsap.to(state, {
      fill: 100,
      ease: 'none',
      onUpdate: () => el.style.setProperty('--fill', `${state.fill.toFixed(1)}%`),
      scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 38%', scrub: 0.4 },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div ref={ref} className={`ink-heading relative ${className}`}>
      <div className="relative inline-block">
        <h2 aria-label={`${small} ${big}`} className="m-0 font-normal">
          <span aria-hidden="true" className="head-small">{small}</span>
          <span aria-hidden="true" className="head-big">{big}</span>
        </h2>
        <Star size={14} className="absolute -right-8 top-[58%] text-(--i-ink)" />
      </div>
      {/* marker the page thread uses to pass underneath this heading */}
      <div className="relative mx-auto h-6 w-full" data-thread-swash aria-hidden="true" />
    </div>
  );
}
