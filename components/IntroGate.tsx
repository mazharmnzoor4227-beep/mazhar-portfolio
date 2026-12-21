'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import { SoundOff, SoundOn, Star } from './Icons';

type Props = { onEntered?: () => void };

export default function IntroGate({ onEntered }: Props) {
  const [soundOn, setSoundOn] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const audioRef = useRef<{ ctx: AudioContext; stop: () => void } | null>(null);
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

  const startAudio = useCallback(() => {
    if (!soundOn || audioRef.current) return;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctx();
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.018, ctx.currentTime + 1.8);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      const oscs = [110, 164.81, 220.5].map((f, i) => {
        const o = ctx.createOscillator();
        o.type = i === 2 ? 'triangle' : 'sine';
        o.frequency.value = f;
        const g = ctx.createGain();
        g.gain.value = i === 2 ? 0.25 : 0.6;
        o.connect(g);
        g.connect(filter);
        o.start();
        return o;
      });
      filter.connect(gain);
      gain.connect(ctx.destination);
      audioRef.current = {
        ctx,
        stop: () => {
          gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
          oscs.forEach((o) => o.stop(ctx.currentTime + 0.45));
          setTimeout(() => ctx.close().catch(() => {}), 600);
          audioRef.current = null;
        },
      };
    } catch {}
  }, [soundOn]);

  useEffect(() => () => audioRef.current?.stop(), []);

  const enter = useCallback(() => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    startAudio();
    document.documentElement.style.overflow = '';
    setLeaving(true);
    onEntered?.();
    setTimeout(() => {
      document.documentElement.dataset.inkGate = 'off';
    }, 900);
  }, [onEntered, startAudio]);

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
          aria-label="Enter the site, with sound"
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
      <p
        data-gate-in="4"
        role="button"
        tabIndex={0}
        aria-pressed={soundOn}
        onClick={(e) => { e.stopPropagation(); setSoundOn((v) => !v); }}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); setSoundOn((v) => !v); } }}
        className="absolute bottom-[max(28px,env(safe-area-inset-bottom))] flex cursor-pointer items-center gap-2 font-body text-[9px] uppercase tracking-[0.32em] text-(--i-ink)/45 md:text-[10px]"
      >
        {soundOn ? <SoundOn size={15} /> : <SoundOff size={15} />}
        {soundOn ? site.ui.soundOn : site.ui.soundOff}
      </p>
    </div>
  );
}
