'use client';

import { useEffect, useRef, useState } from 'react';

type Geometry = {
  w: number;
  h: number;
  d: string;
  arrows: { x: number; y: number }[];
  endDot: { x: number; y: number };
};

/**
 * ONE continuous scroll-drawn ink line for the whole page, like the
 * reference. It leaves the hero, waves under each section heading,
 * weaves through every skill icon, and ends in a dot above the footer.
 * There is no second line anywhere: the skills section has no line of
 * its own, this thread is the line through the icons. Small arrowheads
 * point DOWN on the long vertical runs only — never at a wave end.
 *
 * Performance / hang fixes:
 * - Height is measured from the footer's bottom, never scrollHeight,
 *   and the SVG is clipped to that height, so it can never extend the
 *   page (that caused the huge white area below the footer).
 * - No ResizeObserver on the root (it looped with the SVG and froze
 *   the page after Work filter changes). Remeasure is debounced and
 *   triggered by resize / load / fonts / an explicit event that Work
 *   dispatches after filtering.
 * - Progress is restored from the real scroll position whenever the
 *   geometry changes, so filtering Work never breaks the thread.
 */
export default function PageThread() {
  const pathRef = useRef<SVGPathElement | null>(null);
  const arrowRefs = useRef<(SVGPathElement | null)[]>([]);
  const dotRef = useRef<SVGCircleElement | null>(null);
  const [geom, setGeom] = useState<Geometry | null>(null);

  useEffect(() => {
    let timer = 0;
    const measure = () => {
      const root = document.querySelector('.ink-site') as HTMLElement | null;
      const hero = document.getElementById('home');
      const footer = document.querySelector('footer[data-thread-end]') as HTMLElement | null;
      const marks = [...document.querySelectorAll('[data-thread-swash]')] as HTMLElement[];
      if (!root || !hero || !footer || marks.length < 3) return;

      const mobile = window.innerWidth < 768;
      const rootRect = root.getBoundingClientRect();
      const w = Math.round(root.clientWidth);
      const relTop = (el: Element) => el.getBoundingClientRect().top - rootRect.top;
      const relBottom = (el: Element) => el.getBoundingClientRect().bottom - rootRect.top;
      // Page height = footer bottom. Never scrollHeight (SVG feedback loop).
      const h = Math.round(relBottom(footer));

      const edge = mobile ? 13 : Math.max(28, Math.round(w * 0.045));
      const leftX = edge;
      const rightX = w - edge;

      const ys = marks.map((m) => Math.round(relTop(m) + 10));
      const startY = Math.round(relBottom(hero) - (mobile ? 130 : 170));
      const yEnd = Math.round(relTop(footer) - 30);

      // Visible skill icon centres, in order (mobile or desktop set).
      const skillPts = ([...document.querySelectorAll('[data-skill-center]')] as HTMLElement[])
        .filter((el) => el.offsetParent !== null)
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { x: Math.round(r.left - rootRect.left + r.width / 2), y: Math.round(r.top - rootRect.top + r.height / 2) };
        })
        .sort((a, b) => a.y - b.y || a.x - b.x);
      // Desktop zigzag order is left-to-right, mobile snake is row order;
      // both are already DOM order, so re-sort only if it looks wrong.
      const domPts = ([...document.querySelectorAll('[data-skill-center]')] as HTMLElement[])
        .filter((el) => el.offsetParent !== null)
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { x: Math.round(r.left - rootRect.left + r.width / 2), y: Math.round(r.top - rootRect.top + r.height / 2) };
        });
      const pts = domPts.length ? domPts : skillPts;

      const wave = (x1: number, x2: number, y: number) => {
        const seg = 6;
        let d = '';
        for (let i = 1; i <= seg; i++) {
          const xa = x1 + ((x2 - x1) * (i - 1)) / seg;
          const xb = x1 + ((x2 - x1) * i) / seg;
          const ya = y + Math.sin(((i - 1) / seg) * Math.PI * 2) * 4;
          const yb = y + Math.sin((i / seg) * Math.PI * 2) * 4;
          d += ` C ${Math.round(xa + (xb - xa) / 3)} ${Math.round(ya)}, ${Math.round(xb - (xb - xa) / 3)} ${Math.round(yb)}, ${Math.round(xb)} ${Math.round(yb)}`;
        }
        return d;
      };
      const smoothThrough = (points: { x: number; y: number }[]) => {
        let d = '';
        for (let i = 0; i < points.length - 1; i++) {
          const p0 = points[Math.max(0, i - 1)], p1 = points[i], p2 = points[i + 1], p3 = points[Math.min(points.length - 1, i + 2)];
          const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
          const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
          d += ` C ${Math.round(c1x)} ${Math.round(c1y)}, ${Math.round(c2x)} ${Math.round(c2y)}, ${p2.x} ${p2.y}`;
        }
        return d;
      };

      let side = leftX;
      let d = `M ${Math.round(w * 0.3)} ${startY} C ${Math.round(w * 0.18)} ${startY + 40}, ${leftX} ${startY + 30}, ${leftX} ${startY + 110}`;
      const arrows: { x: number; y: number }[] = [];
      let prevY = startY + 110;

      ys.forEach((y, i) => {
        const other = side === leftX ? rightX : leftX;
        const dir = other > side ? 1 : -1;
        d += ` L ${side} ${y - 46}`;
        if (y - 46 - prevY > 260) arrows.push({ x: side, y: Math.round((prevY + y - 46) / 2) });
        d += ` C ${side} ${y - 8}, ${side + dir * 90} ${y + 6}, ${side + dir * 150} ${y + 2}`;
        d += wave(side + dir * 150, other - dir * 150, y + 2);
        d += ` C ${other - dir * 90} ${y - 2}, ${other} ${y + 8}, ${other} ${y + 52}`;
        side = other;
        prevY = y + 52;

        // After the SKILLS heading (index 1), the same single line weaves
        // through every skill icon, then crosses back under the section
        // to the side the next heading wave starts from.
        if (i === 1 && pts.length > 1) {
          const first = pts[0];
          d += ` L ${side} ${first.y}`;
          d += smoothThrough([{ x: side, y: first.y }, ...pts]);
          const last = pts[pts.length - 1];
          const crossY = Math.max(...pts.map((p) => p.y)) + (mobile ? 118 : 96);
          const backX = side; // wave ended on this side; next wave starts here too after crossing back
          d += ` C ${last.x} ${last.y + 70}, ${last.x} ${crossY}, ${Math.round((last.x + backX) / 2)} ${crossY}`;
          d += ` C ${Math.round((last.x + backX) / 2)} ${crossY}, ${backX} ${crossY}, ${backX} ${crossY + 46}`;
          prevY = crossY + 46;
        }
      });

      d += ` L ${side} ${yEnd - 34}`;
      if (yEnd - 34 - prevY > 260) arrows.push({ x: side, y: Math.round((prevY + yEnd - 34) / 2) });
      const endX = side === leftX ? Math.round(w * 0.3) : Math.round(w * 0.7);
      d += ` C ${side} ${yEnd - 4}, ${endX + (side === leftX ? 70 : -70)} ${yEnd}, ${endX} ${yEnd}`;

      setGeom((prev) =>
        prev && prev.w === w && Math.abs(prev.h - h) < 2 && prev.d === d
          ? prev
          : { w, h, d, arrows, endDot: { x: endX, y: yEnd } },
      );
    };
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => requestAnimationFrame(measure), 90);
    };

    schedule();
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('load', schedule);
    window.addEventListener('thread:remeasure', schedule);
    document.fonts?.ready.then(schedule).catch(() => {});
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('load', schedule);
      window.removeEventListener('thread:remeasure', schedule);
    };
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    if (!path || !geom) return;
    const len = path.getTotalLength();
    if (!len) return;

    const render = (progress: number) => {
      const p = Math.max(0, Math.min(1, progress));
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len - p * len}`;
      arrowRefs.current.forEach((el, i) => {
        if (el) el.style.opacity = p * geom.h >= geom.arrows[i].y ? '0.9' : '0';
      });
      if (dotRef.current) dotRef.current.style.opacity = p > 0.985 ? '0.9' : '0';
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      render(1);
      return;
    }

    // Direct scroll sync (no GSAP scrub lag): the drawn head of the line
    // is tied to the real scroll position on every frame, so the arrow
    // always travels with the user — never left above, never run ahead.
    const samples: { y: number; len: number }[] = [];
    const N = 500;
    for (let i = 0; i <= N; i++) {
      const l = (i / N) * len;
      samples.push({ y: path.getPointAtLength(l).y, len: l });
    }
    const lenAtY = (targetY: number) => {
      let lo = 0, hi = samples.length - 1;
      if (targetY <= samples[0].y) return samples[0].len;
      if (targetY >= samples[hi].y) return len;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (samples[mid].y < targetY) lo = mid + 1; else hi = mid;
      }
      const a = samples[Math.max(0, lo - 1)], b = samples[lo];
      const f = b.y === a.y ? 0 : (targetY - a.y) / (b.y - a.y);
      return a.len + f * (b.len - a.len);
    };
    let raf = 0;
    const update = () => {
      raf = 0;
      const headY = window.scrollY + window.innerHeight * 0.72;
      const drawn = lenAtY(headY);
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len - drawn}`;
      arrowRefs.current.forEach((el, i) => {
        if (el) el.style.opacity = headY >= geom.arrows[i].y ? '0.9' : '0';
      });
      if (dotRef.current) dotRef.current.style.opacity = headY >= geom.endDot.y - 40 ? '0.9' : '0';
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [geom]);

  if (!geom) return null;

  return (
    <svg
      aria-hidden="true"
      width={geom.w}
      height={geom.h}
      viewBox={`0 0 ${geom.w} ${geom.h}`}
      className="pointer-events-none absolute left-0 top-0 z-[5] overflow-hidden text-(--i-ink)"
      style={{ height: geom.h }}
    >
      <path ref={pathRef} d={geom.d} fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" opacity="0.85" />
      {geom.arrows.map((a, i) => (
        <path
          key={i}
          ref={(el) => {
            arrowRefs.current[i] = el;
          }}
          d={`M${a.x - 4.5} ${a.y - 6} L${a.x + 4.5} ${a.y - 6} L${a.x} ${a.y + 6} Z`}
          fill="currentColor"
          style={{ opacity: 0, transition: 'opacity .25s ease' }}
        />
      ))}
      <circle
        ref={dotRef}
        cx={geom.endDot.x}
        cy={geom.endDot.y}
        r="3"
        fill="currentColor"
        style={{ opacity: 0, transition: 'opacity .3s ease' }}
      />
    </svg>
  );
}
