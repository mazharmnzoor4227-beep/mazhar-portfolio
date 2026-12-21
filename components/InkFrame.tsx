'use client';

import { useEffect, useRef, useState } from 'react';

type Props = {
  flip?: boolean;
  className?: string;
};

const starPath = 'M0 -7 Q0.63 -0.63 5.46 0 Q0.63 0.63 0 7 Q-0.63 0.63 -5.46 0 Q-0.63 -0.63 0 -7Z';

/**
 * Draws an editorial hand-inked rounded frame and corner stars around a card media box.
 */
export default function InkFrame({ flip = false, className = '' }: Props) {
  const ref = useRef<SVGSVGElement | null>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const svg = ref.current;
    const parent = svg?.parentElement;
    if (!svg || !parent) return;

    const update = () => {
      const r = parent.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        setSize({ w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 });
      }
    };
    update();

    const ro = new ResizeObserver(update);
    ro.observe(parent);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
    } else {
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
    }

    return () => ro.disconnect();
  }, []);

  const { w, h } = size;
  const r = 14;
  const d =
    w > 40 && h > 40
      ? flip
        ? `M0.6 ${Math.min(48, h * 0.24)} V${r + 0.6} A${r} ${r} 0 0 1 ${r + 0.6} 0.6 H${w - r - 0.6} A${r} ${r} 0 0 1 ${w - 0.6} ${r + 0.6} V${h - r - 0.6} A${r} ${r} 0 0 1 ${w - r - 0.6} ${h - 0.6} H${r + 0.6} A${r} ${r} 0 0 1 0.6 ${h - r - 0.6} V${Math.round(h * 0.56)}`
        : `M${w - 0.6} ${Math.min(48, h * 0.24)} V${r + 0.6} A${r} ${r} 0 0 0 ${w - r - 0.6} 0.6 H${r + 0.6} A${r} ${r} 0 0 0 0.6 ${r + 0.6} V${h - r - 0.6} A${r} ${r} 0 0 0 ${r + 0.6} ${h - 0.6} H${w - r - 0.6} A${r} ${r} 0 0 0 ${w - 0.6} ${h - r - 0.6} V${Math.round(h * 0.44)}`
      : '';

  const c1 = flip ? { x: w, y: 0 } : { x: 0, y: 0 };
  const c2 = flip ? { x: 0, y: h } : { x: w, y: h };

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      width={w || undefined}
      height={h || undefined}
      className={`pointer-events-none absolute inset-0 z-10 size-full overflow-visible text-(--i-ink)/80 ${className}`}
    >
      {d ? (
        <>
          <path
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            pathLength={1}
            style={{
              strokeDasharray: 1,
              strokeDashoffset: visible ? 0 : 1,
              opacity: visible ? 0.75 : 0,
              transition: 'stroke-dashoffset 1.25s cubic-bezier(0.22, 1, 0.36, 1) 0.1s, opacity 0.4s ease',
            }}
          />
        </>
      ) : null}
    </svg>
  );
}
