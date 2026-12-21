'use client';

import { useEffect, useRef, useState } from 'react';
import { sparkle } from './inkArt';

export default function InkFrame({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  const ref = useRef<SVGSVGElement | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const svg = ref.current;
    const parent = svg?.parentElement;
    if (!svg || !parent) return;
    const update = () => {
      const r = parent.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) setSize({ w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(parent);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return () => ro.disconnect();
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(parent);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const { w, h } = size;
  const inset = 1.2;
  const r = 16;
  const outer =
    w > 40 && h > 40
      ? `M${inset + r} ${inset} H${w - inset - r} A${r} ${r} 0 0 1 ${w - inset} ${inset + r} V${h - inset - r} A${r} ${r} 0 0 1 ${w - inset - r} ${h - inset} H${inset + r} A${r} ${r} 0 0 1 ${inset} ${h - inset - r} V${inset + r} A${r} ${r} 0 0 1 ${inset + r} ${inset}`
      : '';
  const innerPad = 8;
  const ir = 12;
  const inner =
    w > 40 && h > 40
      ? `M${innerPad + ir} ${innerPad} H${w - innerPad - ir} A${ir} ${ir} 0 0 1 ${w - innerPad} ${innerPad + ir} V${h - innerPad - ir} A${ir} ${ir} 0 0 1 ${w - innerPad - ir} ${h - innerPad} H${innerPad + ir} A${ir} ${ir} 0 0 1 ${innerPad} ${h - innerPad - ir} V${innerPad + ir} A${ir} ${ir} 0 0 1 ${innerPad + ir} ${innerPad}`
      : '';

  const stars = flip
    ? [{ x: w - 2, y: 2 }, { x: 2, y: h - 2 }]
    : [{ x: 2, y: 2 }, { x: w - 2, y: h - 2 }];

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      width={w || undefined}
      height={h || undefined}
      className={`pointer-events-none absolute inset-0 z-10 size-full overflow-visible text-(--i-ink) ${className}`}
    >
      {outer ? (
        <>
          <path d={outer} fill="none" stroke="currentColor" strokeWidth="1.15" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: visible ? 0 : 1, opacity: visible ? 0.9 : 0, transition: 'stroke-dashoffset 1.25s cubic-bezier(0.22, 1, 0.36, 1) 0.1s, opacity 0.4s ease' }} />
          <path d={inner} fill="none" stroke="currentColor" strokeWidth="1" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: visible ? 0 : 1, opacity: visible ? 0.55 : 0, transition: 'stroke-dashoffset 1.25s cubic-bezier(0.22, 1, 0.36, 1) 0.22s, opacity 0.4s ease' }} />
          {stars.map((s, i) => (
            <g key={i} transform={`translate(${s.x} ${s.y})`} opacity={visible ? 1 : 0} style={{ transition: 'opacity 0.4s ease 0.8s' }}>
              <path d={sparkle(7)} fill="currentColor" />
            </g>
          ))}
        </>
      ) : null}
    </svg>
  );
}
