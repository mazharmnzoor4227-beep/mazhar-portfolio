'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { site } from '@/content/site';
import Reveal from './Reveal';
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



const tops = [250, 150, 250, 150, 250, 150, 250];
const xs = [6.0, 20.63, 35.29, 50.0, 64.71, 79.37, 94.0];

export default function CoreSkills() {
  const rootRef = useRef<HTMLElement | null>(null);
  const pts = xs.map((x, i) => ({ x: (x / 100) * 1112, y: tops[i] }));
  const mobPts = [
    { x: 84, y: 46 }, { x: 254, y: 46 }, { x: 254, y: 186 }, { x: 84, y: 186 },
    { x: 84, y: 326 }, { x: 254, y: 326 }, { x: 254, y: 466 },
  ];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = [...root.querySelectorAll<HTMLElement>('[data-skill-node]')];
    const tweens: gsap.core.Tween[] = [];
    nodes.forEach((node, i) => {
      tweens.push(gsap.fromTo(node, { opacity: 0, scale: 0.6 }, {
        opacity: 1, scale: 1, ease: 'none',
        scrollTrigger: { trigger: root, start: `top ${78 - i * 4}%`, end: `top ${62 - i * 4}%`, scrub: 0.4 },
      }));
    });
    return () => tweens.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
  }, []);

  return (
    <section id="skills" ref={rootRef} className="relative py-[clamp(32px,4.5vw,72px)]">
      <div className="ink-wrap" data-thread-lane="true">
        <SectionHeading small="core" big="SKILLS" />

        <Reveal className="relative mx-auto mt-12 hidden h-[370px] max-w-[1112px] md:mt-16 md:block">
          <svg viewBox="0 0 1112 370" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden="true">
            {pts.map((p, i) => {
              const r = i === 0 ? 10 : 7.5;
              const inner = r * 0.09;
              const arm = r * 0.78;
              return (
                <path
                  key={i}
                  transform={`translate(${p.x.toFixed(1)} ${p.y})`}
                  d={`M0 ${-r} Q${inner} ${-inner} ${arm} 0 Q${inner} ${inner} 0 ${r} Q${-inner} ${inner} ${-arm} 0 Q${-inner} ${-inner} 0 ${-r}Z`}
                  fill="var(--i-ink)"
                />
              );
            })}
          </svg>
          {site.skills.map((s, i) => (
            <div
              key={s.label}
              data-skill-node className={`skill-node ${tops[i] === 150 ? '-translate-y-full pb-4' : 'pt-4'}`}
              style={{ left: `${xs[i]}%`, top: `${tops[i]}px` }}
            >
              {tops[i] === 150 ? null : (
                <span data-skill-center className="skill-dot mb-3 grid size-12 shrink-0 place-items-center rounded-full border border-(--i-ink)/30 bg-transparent">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-7">
                    {icons[s.icon]}
                  </svg>
                </span>
              )}
              <span>
                <span className="block font-body text-[9px] uppercase tracking-[0.3em] text-(--i-ink)/45">0{i + 1}</span>
                <span className="mt-1 block font-serif-accent text-[19px] italic leading-tight">{s.label}</span>
              </span>
              {tops[i] === 150 ? (
                <span data-skill-center className="skill-dot order-last mt-3 grid size-12 shrink-0 place-items-center rounded-full border border-(--i-ink)/30 bg-transparent">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-7">
                    {icons[s.icon]}
                  </svg>
                </span>
              ) : null}
            </div>
          ))}
        </Reveal>

        <div className="relative mx-auto mt-10 h-[560px] max-w-[338px] md:hidden">
          <svg viewBox="0 0 338 560" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden="true">
            {mobPts.map((p, i) => (
              <path key={i} transform={`translate(${p.x} ${p.y})`} d="M0 -7 Q0.8 -0.8 6 0 Q0.8 0.8 0 7 Q-0.8 0.8 -6 0 Q-0.8 -0.8 0 -7Z" fill="var(--i-ink)" />
            ))}
          </svg>
          {site.skills.map((s, i) => {
            const pos = [
              { left: 84, top: 46 }, { left: 254, top: 46 },
              { left: 254, top: 186 }, { left: 84, top: 186 },
              { left: 84, top: 326 }, { left: 254, top: 326 },
              { left: 254, top: 466 },
            ][i];
            return (
              <div key={s.label} data-skill-node className="absolute flex w-[130px] -translate-x-1/2 flex-col items-center text-center" style={{ left: pos.left, top: pos.top - 22 }}>
                <span data-skill-center className="grid size-11 shrink-0 place-items-center rounded-full border border-(--i-ink)/30 bg-transparent">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-6">
                    {icons[s.icon]}
                  </svg>
                </span>
                <span className="mt-2 block font-body text-[9px] uppercase tracking-[0.3em] text-(--i-ink)/45">0{i + 1}</span>
                <span className="mt-0.5 block font-serif-accent text-[19px] italic leading-tight">{s.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
