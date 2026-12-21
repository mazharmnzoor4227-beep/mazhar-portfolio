'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import SectionHeading from './SectionHeading';

const icons: Record<string, React.ReactNode> = {
  spark: (
    <>
      <path d="M10 14h12M10 24h12M10 34h12M26 24h12" opacity="0.5" />
      <path d="M22 14 38 24 22 34" opacity="0.5" />
      <circle cx="10" cy="14" r="3" fill="currentColor">
        <animate attributeName="opacity" values="0.35;1;0.35" dur="2.4s" begin="0s" repeatCount="indefinite" />
      </circle>
      <circle cx="10" cy="24" r="3" fill="currentColor">
        <animate attributeName="opacity" values="0.35;1;0.35" dur="2.4s" begin="0.3s" repeatCount="indefinite" />
      </circle>
      <circle cx="10" cy="34" r="3" fill="currentColor">
        <animate attributeName="opacity" values="0.35;1;0.35" dur="2.4s" begin="0.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="22" cy="24" r="3" fill="currentColor">
        <animate attributeName="opacity" values="0.35;1;0.35" dur="2.4s" begin="0.9s" repeatCount="indefinite" />
      </circle>
      <circle cx="38" cy="24" r="3" fill="currentColor">
        <animate attributeName="opacity" values="0.35;1;0.35" dur="2.4s" begin="1.2s" repeatCount="indefinite" />
      </circle>
    </>
  ),
  target: (
    <>
      <circle cx="24" cy="24" r="16">
        <animate attributeName="r" values="16;18;16" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="24" cy="24" r="9" opacity="0.6">
        <animate attributeName="r" values="9;7;9" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="24" cy="24" r="2.5" fill="currentColor" />
    </>
  ),
  search: (
    <>
      <path d="M24 5 40 14v20L24 43 8 34V14Z">
        <animateTransform attributeName="transform" type="rotate" values="0 24 24;360 24 24" dur="24s" repeatCount="indefinite" />
      </path>
      <circle cx="22" cy="22" r="6" opacity="0.8">
        <animate attributeName="cx" values="20;28;20" dur="4s" repeatCount="indefinite" />
      </circle>
      <path d="m27 27 5 5" opacity="0.8">
        <animateTransform attributeName="transform" type="translate" values="-2 0;6 0;-2 0" dur="4s" repeatCount="indefinite" />
      </path>
    </>
  ),
  layers: (
    <>
      <path d="M24 8 42 40H6Z" />
      <path d="M15 27h18" opacity="0.55">
        <animate attributeName="opacity" values="0.15;0.9;0.15" dur="2.2s" repeatCount="indefinite" />
      </path>
      <path d="M19.5 18h9" opacity="0.55">
        <animate attributeName="opacity" values="0.15;0.9;0.15" dur="2.2s" begin="0.5s" repeatCount="indefinite" />
      </path>
    </>
  ),
  figma: (
    <>
      <path d="M24 6 42 24 24 42 6 24Z">
        <animateTransform attributeName="transform" type="rotate" values="0 24 24;180 24 24;0 24 24" dur="8s" repeatCount="indefinite" />
      </path>
      <path d="M24 15 33 24l-9 9-9-9Z" opacity="0.65" fill="currentColor" fillOpacity="0.18" />
    </>
  ),
  grid: (
    <g>
      <circle cx="18" cy="24" r="11" opacity="0.85" />
      <circle cx="30" cy="24" r="11" opacity="0.85" />
      <animateTransform attributeName="transform" type="rotate" values="0 24 24;360 24 24" dur="14s" repeatCount="indefinite" />
    </g>
  ),
  compass: (
    <>
      <path d="M6 42h36" opacity="0.5" />
      <rect x="12" y="24" width="6" height="14" rx="1.5" fill="currentColor" fillOpacity="0.25">
        <animate attributeName="height" values="14;6.3;14" dur="2.8s" begin="0s" repeatCount="indefinite" />
        <animate attributeName="y" values="24;31.7;24" dur="2.8s" begin="0s" repeatCount="indefinite" />
      </rect>
      <rect x="21" y="14" width="6" height="24" rx="1.5" fill="currentColor" fillOpacity="0.25">
        <animate attributeName="height" values="24;10.8;24" dur="2.8s" begin="0.35s" repeatCount="indefinite" />
        <animate attributeName="y" values="14;27.2;14" dur="2.8s" begin="0.35s" repeatCount="indefinite" />
      </rect>
      <rect x="30" y="20" width="6" height="18" rx="1.5" fill="currentColor" fillOpacity="0.25">
        <animate attributeName="height" values="18;8.1;18" dur="2.8s" begin="0.7s" repeatCount="indefinite" />
        <animate attributeName="y" values="20;29.9;20" dur="2.8s" begin="0.7s" repeatCount="indefinite" />
      </rect>
    </>
  ),
};

const DESKTOP_XS = [0.06, 0.2063, 0.3529, 0.5, 0.6471, 0.7937, 0.94];
const DESKTOP_YS = [250, 150, 250, 150, 250, 150, 250];
function diamond(r: number) {
  const i = r * 0.09;
  const arm = r * 0.78;
  return `M0 ${-r} Q${i} ${-i} ${arm} 0 Q${i} ${i} 0 ${r} Q${-i} ${i} ${-arm} 0 Q${-i} ${-i} 0 ${-r}Z`;
}

type Layout = {
  mobile: boolean;
  w: number;
  h: number;
  segs: string[];
  nodes: { x: number; y: number; top: boolean }[];
  marks: { x: number; y: number; r: number }[];
};

function buildLayout(width: number, mobile: boolean): Layout {
  if (mobile) {
    const w = Math.max(280, Math.round(width));
    const left = w * 0.25;
    const right = w * 0.75;
    const rowY = [32, 172, 312, 452];
    const railR = w - 2;
    const railL = -13;
    const nodes = [
      { x: left, y: rowY[0], top: false },
      { x: right, y: rowY[0], top: false },
      { x: right, y: rowY[1], top: false },
      { x: left, y: rowY[1], top: false },
      { x: left, y: rowY[2], top: false },
      { x: right, y: rowY[2], top: false },
      { x: right, y: rowY[3], top: false },
    ];
    const segs = [
      `M${railL} ${rowY[0]} L${left} ${rowY[0]}`,
      `M${left} ${rowY[0]} L${right} ${rowY[0]}`,
      `M${right} ${rowY[0]} H${railR - 16} Q${railR} ${rowY[0]} ${railR} ${rowY[0] + 16} V${rowY[1] - 16} Q${railR} ${rowY[1]} ${railR - 16} ${rowY[1]} H${right}`,
      `M${right} ${rowY[1]} L${left} ${rowY[1]}`,
      `M${left} ${rowY[1]} H${railL + 16} Q${railL} ${rowY[1]} ${railL} ${rowY[1] + 16} V${rowY[2] - 16} Q${railL} ${rowY[2]} ${railL + 16} ${rowY[2]} H${left}`,
      `M${left} ${rowY[2]} L${right} ${rowY[2]}`,
      `M${right} ${rowY[2]} H${railR - 16} Q${railR} ${rowY[2]} ${railR} ${rowY[2] + 16} V${rowY[3] - 16} Q${railR} ${rowY[3]} ${railR - 16} ${rowY[3]} H${right}`,
    ];
    const marks = nodes.map((n, i) => ({
      x: n.x + 27,
      y: n.y - 27,
      r: i === 0 || i === nodes.length - 1 ? 8 : 6,
    }));
    return { mobile, w, h: 562, segs, nodes, marks };
  }

  const w = Math.max(640, Math.round(width));
  const nodes = DESKTOP_XS.map((x, i) => ({ x: x * w, y: DESKTOP_YS[i], top: DESKTOP_YS[i] === 150 }));
  const segs = [`M${-48} ${nodes[0].y} L${nodes[0].x} ${nodes[0].y}`];
  for (let i = 0; i < nodes.length - 1; i++) {
    segs.push(`M${nodes[i].x} ${nodes[i].y} L${nodes[i + 1].x} ${nodes[i + 1].y}`);
  }
  const marks = nodes.map((n, i) => ({ x: n.x, y: n.y, r: i === 0 || i === nodes.length - 1 ? 11 : 8 }));
  return { mobile, w, h: 370, segs, nodes, marks };
}

function SkillIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-7">
      {icons[name]}
    </svg>
  );
}

export default function CoreSkills() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const measure = () => {
      const mobile = window.innerWidth < 768;
      setLayout(buildLayout(wrap.clientWidth, mobile));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = wrap.getBoundingClientRect();
      const start = window.innerHeight * 0.88;
      const end = window.innerHeight * 0.22;
      const p = (start - rect.top) / Math.max(1, start - end);
      setProgress(Math.max(0, Math.min(1, p)));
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
  }, [layout]);

  const segs = layout?.segs ?? [];
  const drawn = progress * segs.length;

  return (
    <section id="skills" className="relative py-[clamp(32px,4.5vw,72px)]">
      <div className="ink-wrap" data-thread-lane="true">
        <SectionHeading small="core" big="SKILLS" />

        <div ref={wrapRef} className="relative mx-auto mt-12 w-full max-w-[1112px] md:mt-16" style={{ height: layout?.h ?? 370 }}>
          {layout ? (
            <>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 overflow-visible text-(--i-ink)"
                width={layout.w}
                height={layout.h}
              >
                {layout.segs.map((d, i) => {
                  const local = Math.max(0, Math.min(1, drawn - i));
                  return (
                    <path
                      key={d}
                      d={d}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      opacity={local > 0 ? 1 : 0}
                      pathLength={1}
                      strokeDasharray={`${local} 1`}
                    />
                  );
                })}
                {layout.marks.map((m, i) => {
                  const appear = Math.max(0, Math.min(1, drawn - i + 0.15));
                  return (
                    <g key={`${m.x}-${m.y}`} transform={`translate(${m.x} ${m.y})`}>
                      <path
                        d={diamond(m.r)}
                        fill="currentColor"
                        opacity={appear}
                        style={{
                          transform: `scale(${appear}) rotate(${(1 - appear) * -90}deg)`,
                          transformOrigin: '50% 50%',
                          transformBox: 'fill-box',
                        }}
                      />
                    </g>
                  );
                })}
              </svg>

              {site.skills.map((s, i) => {
                const node = layout.nodes[i];
                const appear = Math.max(0, Math.min(1, (progress - i * 0.08) / 0.18));
                if (layout.mobile) {
                  return (
                    <div
                      key={s.label}
                      data-skill-node
                      className="absolute flex flex-col items-center text-center"
                      style={{
                        left: node.x,
                        top: node.y - 24,
                        width: 'calc(50% - 24px)',
                        opacity: appear,
                        transform: `translate(-50%, ${(1 - appear) * 10}px)`,
                      }}
                    >
                      <span data-skill-center className="skill-dot mb-3 grid size-12 shrink-0 place-items-center rounded-full border border-(--i-ink)/25 bg-(--i-paper)">
                        <SkillIcon name={s.icon} />
                      </span>
                      <span>
                        <span className="block font-body text-[9px] uppercase tracking-[0.3em] text-(--i-ink)/45">0{i + 1}</span>
                        <span className="mt-1 block font-serif-accent text-[19px] italic leading-tight">{s.label}</span>
                      </span>
                    </div>
                  );
                }

                return (
                  <div
                    key={s.label}
                    data-skill-node
                    className={`skill-node absolute flex flex-col items-center text-center ${node.top ? 'pb-6' : 'pt-6'}`}
                    style={{
                      left: node.x,
                      top: node.y,
                      opacity: appear,
                      transform: node.top
                        ? `translate(-50%, calc(-100% + ${(1 - appear) * 10}px))`
                        : `translate(-50%, ${(1 - appear) * 10}px)`,
                    }}
                  >
                    {node.top ? null : (
                      <span data-skill-center className="skill-dot mb-3 grid size-12 shrink-0 place-items-center rounded-full border border-(--i-ink)/25 bg-(--i-paper)">
                        <SkillIcon name={s.icon} />
                      </span>
                    )}
                    <span>
                      <span className="block font-body text-[9px] uppercase tracking-[0.3em] text-(--i-ink)/45">0{i + 1}</span>
                      <span className="mt-1 block font-serif-accent text-[19px] italic leading-tight">{s.label}</span>
                    </span>
                    {node.top ? (
                      <span data-skill-center className="skill-dot order-last mt-3 grid size-12 shrink-0 place-items-center rounded-full border border-(--i-ink)/25 bg-(--i-paper)">
                        <SkillIcon name={s.icon} />
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
