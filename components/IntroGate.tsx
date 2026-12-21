'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import { Star } from './Icons';

type Props = { onEntered?: () => void };

export default function IntroGate({ onEntered }: Props) {
  const [leaving, setLeaving] = useState(false);
  const enteredRef = useRef(false);

  useEffect(() => {
    if (document.documentElement.dataset.inkGate === 'off') {
      enteredRef.current = true;
      onEntered?.();
      return;
    }
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, [onEntered]);

  const enter = useCallback(() => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    document.documentElement.style.overflow = '';
    setLeaving(true);
    onEntered?.();
    setTimeout(() => {
      document.documentElement.dataset.inkGate = 'off';
    }, 900);
  }, [onEntered]);

  return (
    <div
      className={`ink-gate ${leaving ? 'is-leaving' : ''}`}
      onClick={enter}
      role="dialog"
      aria-modal="true"
      aria-label="Intro"
    >
      <p data-gate-in="1" className="font-body text-[9px] uppercase tracking-[0.35em] text-(--i-ink)/45 md:text-[10px]">
        {site.name} — Portfolio ’{site.yearTag}
      </p>
      <p data-gate-in="2" className="mt-3 font-script text-[clamp(64px,15vw,132px)] leading-[1.15]">
        {site.wordmark}
      </p>
      <div data-gate-in="3" className="mt-10">
        <button
          type="button"
          autoFocus
          aria-label="Enter the site"
          onClick={(e) => { e.stopPropagation(); enter(); }}
          className="ink-gate-enter group relative inline-flex items-center gap-3 px-2 pb-3 font-serif-accent text-[clamp(1.7rem,3vw,2.3rem)] italic leading-none outline-none"
        >
          {site.ui.enter}
          <Star size={16} className="ink-gate-star -translate-y-1 text-(--i-ink)/80" />
          <svg viewBox="0 0 240 18" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-1 h-4 w-full overflow-visible" aria-hidden="true">
            <path className="ink-gate-underline" d="M6 11C48 4 92 15 128 8s68-4 106 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
