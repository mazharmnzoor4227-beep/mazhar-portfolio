export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function sparkle(r: number) {
  const i = r * 0.09;
  const arm = r * 0.78;
  return `M0 ${-r} Q${i} ${-i} ${arm} 0 Q${i} ${i} 0 ${r} Q${-i} ${i} ${-arm} 0 Q${-i} ${-i} 0 ${-r}Z`;
}

export function needle(x: number, y: number, len: number, dir: 'up' | 'down' | 'left' | 'right', w: number) {
  if (dir === 'up') return `M${x} ${y} L${x - w} ${y - len} L${x + w} ${y - len} Z`;
  if (dir === 'down') return `M${x} ${y} L${x - w} ${y + len} L${x + w} ${y + len} Z`;
  if (dir === 'left') return `M${x} ${y} L${x - len} ${y - w} L${x - len} ${y + w} Z`;
  return `M${x} ${y} L${x + len} ${y - w} L${x + len} ${y + w} Z`;
}

export const GROW_FROM: Record<string, { transformOrigin: string }> = {
  up: { transformOrigin: '50% 100%' },
  down: { transformOrigin: '50% 0%' },
  left: { transformOrigin: '100% 50%' },
  right: { transformOrigin: '0% 50%' },
};

type Curve = { start: [number, number]; segs: number[][] };

export function curvePath(c: Curve) {
  return `M${c.start[0]} ${c.start[1]}` + c.segs.map((e) => ` C${e.join(' ')}`).join('');
}

function pointOn(c: Curve, t: number) {
  const n = Math.min(Math.floor(t), c.segs.length - 1);
  const i = t - n;
  const r = n === 0 ? c.start : ([c.segs[n - 1][4], c.segs[n - 1][5]] as [number, number]);
  const [a, s, o, l, cx, d] = c.segs[n];
  const u = 1 - i;
  const p: [number, number] = [
    u * u * u * r[0] + 3 * u * u * i * a + 3 * u * i * i * o + i * i * i * cx,
    u * u * u * r[1] + 3 * u * u * i * s + 3 * u * i * i * l + i * i * i * d,
  ];
  const tx = 3 * u * u * (a - r[0]) + 6 * u * i * (o - a) + 3 * i * i * (cx - o);
  const ty = 3 * u * u * (s - r[1]) + 6 * u * i * (l - s) + 3 * i * i * (d - l);
  const m = Math.hypot(tx, ty) || 1;
  return { p, t: [tx / m, ty / m] as [number, number] };
}

export function thornPath(c: Curve, at: number, len: number, flip: number) {
  const { p, t } = pointOn(c, at);
  const o: [number, number] = [-t[1] * flip, t[0] * flip];
  const l = 0.42 * len;
  const tip = [p[0] + o[0] * len + t[0] * len * 0.5, p[1] + o[1] * len + t[1] * len * 0.5];
  return `M${p[0] - t[0] * l} ${p[1] - t[1] * l} L${tip[0]} ${tip[1]} L${p[0] + t[0] * l} ${p[1] + t[1] * l}Z`;
}
