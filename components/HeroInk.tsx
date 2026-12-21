'use client';

import { layoutInkWord, INK_CAP } from '@/content/inkGlyphs';
import { site } from '@/content/site';
import { GROW_FROM, curvePath, mulberry32, needle, sparkle, thornPath } from './inkArt';

const WORD = layoutInkWord(site.firstName.toUpperCase());
const letters = WORD.letters;
const xs = letters.map((l) => l.x);
const firstX = xs[0] ?? 0;
const lastX = xs[xs.length - 1] ?? 0;
const midX = (firstX + WORD.x0 + lastX + (letters.length ? 0 : 0) + WORD.x1) / 2;
const center = (WORD.x0 + WORD.x1) / 2;
const view = { x: center - 1580, y: -1040, w: 3160, h: 1840 };
const scriptX = center - 210;

function bez(start: [number, number], a: [number, number], s: [number, number]) {
  return {
    start,
    segs: [[start[0] + (2 / 3) * (a[0] - start[0]), start[1] + (2 / 3) * (a[1] - start[1]), s[0] + (2 / 3) * (a[0] - s[0]), s[1] + (2 / 3) * (a[1] - s[1]), s[0], s[1]]],
  };
}

const flourishes = [
  { c: bez([firstX - 314, -166], [firstX - 150, -200], [firstX + 106, -282]), w: 3.5, at: 0.5, dur: 1.3, thorns: { at: [0.12, 0.27, 0.42, 0.58, 0.74], len: 15 } },
  {
    c: {
      start: [firstX + 362, -233] as [number, number],
      segs: [
        [firstX + 260, -110, firstX + 120, 60, firstX - 40, 170],
        [firstX - 140, 240, firstX - 190, 380, firstX - 140, 432],
        [firstX - 95, 470, firstX - 10, 445, firstX + 40, 420],
      ],
    },
    w: 4,
    at: 0.15,
    dur: 2,
    thorns: { at: [0.3, 0.48, 0.66, 0.84], len: 16 },
  },
  {
    c: {
      start: [lastX + 200, -735] as [number, number],
      segs: [
        [lastX + 243, -820, lastX + 333, -870, lastX + 393, -862],
        [lastX + 473, -850, lastX + 528, -800, lastX + 519, -745],
        [lastX + 508, -680, lastX + 453, -610, lastX + 403, -555],
        [lastX + 343, -490, lastX + 273, -430, lastX + 183, -372],
      ],
    },
    w: 3.5,
    at: 0.9,
    dur: 2,
  },
  { c: { start: [lastX + 375, 6] as [number, number], segs: [[lastX + 492, 56, lastX + 632, 112, lastX + 802, 150]] }, w: 3.5, at: 1.2, dur: 1.3 },
];

const stars = [
  { x: scriptX - 70, y: -880, r: 40, up: 110, down: 150, left: 70, right: 60, at: 0 },
  { x: firstX + 222, y: 85, r: 36, up: 136, down: 688, left: 107, right: 107, at: 0.25 },
  { x: firstX - 6, y: -263, r: 26, up: 233, down: 577, left: 46, right: 46, at: 0.7 },
  { x: lastX + 61, y: 59, r: 16, up: 425, down: 226, left: 26, right: 26, at: 0.85 },
  { x: lastX + 446, y: -423, r: 14, up: 127, down: 0, left: 22, right: 22, at: 1.05 },
  { x: lastX + 446, y: -310, r: 22, up: 113, down: 80, left: 34, right: 34, at: 1.15 },
  { x: lastX + 467, y: 66, r: 13, up: 0, down: 0, left: 18, right: 18, at: 1.7 },
  { x: (xs[2] ?? firstX) + 348, y: -764, r: 0, up: 12, down: 56, left: 42, right: 42, at: 0.4 },
];

const dots = (() => {
  const rand = mulberry32(11);
  const n = () => (rand() + rand() + rand() + rand() - 2) / 1.15;
  const out: { x: number; y: number; r: number; at: number }[] = [];
  const clusters = [
    { x: firstX - 140, y: -250, sx: 220, sy: 300, n: 34 },
    { x: firstX + 260, y: 170, sx: 240, sy: 180, n: 22 },
    { x: scriptX - 40, y: -820, sx: 220, sy: 110, n: 12 },
    { x: (xs[3] ?? lastX) + 380, y: -650, sx: 220, sy: 180, n: 16 },
    { x: lastX + 430, y: -330, sx: 190, sy: 300, n: 40 },
    { x: lastX + 330, y: 110, sx: 280, sy: 130, n: 22 },
    { x: center, y: -380, sx: 1250, sy: 520, n: 46 },
  ];
  for (const c of clusters) {
    for (let i = 0; i < c.n; i++) out.push({ x: c.x + n() * c.sx, y: c.y + n() * c.sy, r: 2.2 + 12 * rand() ** 4, at: 2.2 * rand() });
  }
  return out;
})();

const marks = [
  { x: scriptX - 70, y: -745, r: 7, at: 0.6 },
  { x: lastX + 490, y: -174, r: 6, at: 1.4 },
];

const ticks = [
  ...[-560, -430, -300].map((y) => ({ x: (xs[1] ?? firstX) + 60, y, dir: -1 })),
  ...[-600, -470].map((y) => ({ x: lastX + 384, y, dir: 1 })),
].map((t, i) => ({ d: `M${t.x} ${t.y - 6} L${t.x + 17 * t.dir} ${t.y - 12} L${t.x} ${t.y + 6}Z`, at: 0.9 + 0.12 * i }));

const boxW = `calc(var(--cap) * ${(view.w / INK_CAP).toFixed(4)})`;
export const heroInkBox = {
  top: `calc(var(--cap-top) - calc(var(--cap) * ${((-INK_CAP - view.y) / INK_CAP).toFixed(4)}))`,
  width: `min(92vw, ${boxW})`,
  height: `calc(min(92vw, ${boxW}) * ${(view.h / view.w).toFixed(4)})`,
};

export default function HeroInk({ play }: { play: boolean }) {
  const draw = play ? 'is-drawn' : '';
  return (
    <svg viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} className={`hero-ink h-full w-full overflow-visible ${draw}`} aria-hidden="true">
      <g className="hero-ink-bleed" filter="url(#ink-bleed)">
        {letters.map((l) => (
          <path key={`b-${l.ch}-${l.x}`} d={l.d} transform={`translate(${l.x} 0)`} fill="currentColor" />
        ))}
      </g>
      <g filter="url(#ink-distress)">
        {letters.map((l, i) => (
          <path
            key={`l-${l.ch}-${l.x}`}
            className="hero-ink-letter"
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
        {flourishes.map((f, i) => (
          <g key={`f-${i}`}>
            <path
              className="hero-ink-flourish"
              d={curvePath(f.c)}
              fill="none"
              stroke="currentColor"
              strokeWidth={f.w}
              strokeLinecap="round"
              pathLength={1}
              style={{ ['--at' as string]: `${3.3 + f.at}s`, ['--dur' as string]: `${f.dur}s` }}
            />
            {f.thorns?.at.map((u, ti) => (
              <path
                key={ti}
                className="hero-ink-pop"
                d={thornPath(f.c, u, f.thorns!.len, ti % 2 ? 1 : -1)}
                fill="currentColor"
                style={{ ['--at' as string]: `${3.3 + f.at + 0.6 * f.dur * u}s` }}
              />
            ))}
          </g>
        ))}
        {ticks.map((t, i) => (
          <path key={`t-${i}`} className="hero-ink-pop" d={t.d} fill="currentColor" style={{ ['--at' as string]: `${3.3 + t.at}s` }} />
        ))}
      </g>
      {stars.map((s, i) => {
        const w = Math.max(4.5, 0.16 * s.r);
        return (
          <g key={`s-${i}`}>
            {(['up', 'down', 'left', 'right'] as const)
              .filter((d) => s[d] > 0)
              .map((d) => (
                <path
                  key={d}
                  className="hero-ink-needle"
                  d={needle(s.x, s.y, s[d], d, w)}
                  fill="currentColor"
                  style={{ ...GROW_FROM[d], ['--at' as string]: `${3.45 + s.at}s` }}
                />
              ))}
            {s.r > 0 ? (
              <g transform={`translate(${s.x} ${s.y})`}>
                <path className="hero-ink-star" d={sparkle(s.r)} fill="currentColor" style={{ ['--at' as string]: `${3.3 + s.at}s` }} />
              </g>
            ) : null}
          </g>
        );
      })}
      {[...marks, ...dots.map((d) => ({ ...d, at: d.at - 0.6 }))].map((d, i) => (
        <circle
          key={`d-${i}`}
          className="hero-ink-dot"
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill="currentColor"
          style={{ ['--at' as string]: `${3.3 + d.at}s` }}
        />
      ))}
      <circle data-thread-anchor="true" cx={stars[1].x} cy={stars[1].y + stars[1].down} r={1} fill="none" />
      <text
        className="hero-ink-script"
        x={center}
        y={-800}
        textAnchor="middle"
        fill="currentColor"
        style={{ fontFamily: 'var(--font-parisienne), cursive', fontSize: 520 }}
      >
        {site.wordmark}
      </text>
    </svg>
  );
}
