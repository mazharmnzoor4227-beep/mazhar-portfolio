'use client';

import { useEffect, useRef, useState } from 'react';
import { INK_CAP, layoutInkWord } from '@/content/inkGlyphs';
import { mulberry32, sparkle } from './inkArt';

type Props = { small: string; big: string; className?: string };

export default function SectionHeading({ small, big, className = '' }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [drawn, setDrawn] = useState(false);
  const word = layoutInkWord(big.toUpperCase(), 45);
  const pad = 300;
  const scriptW = Math.max(280, small.length * 92);
  const scriptX = (word.x0 + word.x1) / 2 - scriptW / 2;
  const x = Math.min(word.x0, scriptX) - pad;
  const right = Math.max(word.x1, scriptX + scriptW) + pad;
  const vb = { x, y: -1080, w: right - x, h: 1310 };
  const widthFactor = (vb.w / INK_CAP).toFixed(4);

  const rand = mulberry32(97 * big.length + big.charCodeAt(0));
  const n = () => (rand() + rand() + rand() + rand() - 2) / 1.15;
  const dots = [
    { x: word.x0 - 120, y: -320, sx: 130, sy: 190, n: 14 },
    { x: word.x1 + 120, y: -380, sx: 120, sy: 210, n: 16 },
    { x: (word.x0 + word.x1) / 2, y: -420, sx: (word.x1 - word.x0) * 0.55, sy: 300, n: 16 },
  ].flatMap((c) => Array.from({ length: c.n }, () => ({
    x: Math.round((c.x + n() * c.sx) * 100) / 100,
    y: Math.round((c.y + n() * c.sy) * 100) / 100,
    r: Math.round((2.4 + 11 * rand() ** 4) * 100) / 100,
  })));

  const stars = [
    { x: scriptX - 80, y: -860, r: 34 },
    { x: word.x1 + 70, y: -470, r: 16 },
  ];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.55 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative mx-auto max-w-full ${drawn ? 'is-drawn' : ''} ${className}`} style={{ width: `calc(var(--title-cap) * ${widthFactor})` }}>
      <h2 className="sr-only">{small} {big}</h2>
      <svg viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} className="heading-ink block h-auto w-full overflow-visible text-(--i-ink)" aria-hidden="true">
        <g className="heading-ink-bleed" filter="url(#ink-bleed)">
          {word.letters.map((l) => (
            <path key={`b-${l.x}`} d={l.d} transform={`translate(${l.x} 0)`} fill="currentColor" />
          ))}
        </g>
        <g filter="url(#ink-distress)">
          {word.letters.map((l, i) => (
            <path
              key={`l-${l.x}`}
              className="heading-ink-letter"
              d={l.d}
              transform={`translate(${l.x} 0)`}
              fill="currentColor"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinejoin="round"
              pathLength={1}
              style={{ ['--i' as string]: i }}
            />
          ))}
        </g>
        <text
          className="heading-ink-script"
          x={(word.x0 + word.x1) / 2}
          y={-790}
          textAnchor="middle"
          fill="currentColor"
          style={{ fontFamily: 'var(--font-parisienne), cursive', fontSize: 168 }}
        >
          {small}
        </text>
        {stars.map((s) => (
          <g key={s.x} transform={`translate(${s.x} ${s.y})`}>
            <path className="heading-ink-star" d={sparkle(s.r)} fill="currentColor" />
          </g>
        ))}
        {dots.map((d, i) => (
          <circle key={i} className="heading-ink-dot" cx={d.x} cy={d.y} r={d.r} fill="currentColor" />
        ))}
      </svg>
      <div className="relative mx-auto h-6 w-full" data-thread-swash aria-hidden="true" />
    </div>
  );
}
