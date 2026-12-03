// Drawing helpers shared by the bush birds and flora, in a natural-history-plate style:
// fine ink outlines over colour washes printed slightly off-register. All decorative (aria-hidden).

/** The ink colour: dark on the light theme, soft cream on the dark theme (set in globals.css). */
export const INK = "var(--plate-ink)";

/** Deterministic random numbers, so server and browser draw the same thing. */
export function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const r1 = (n: number) => Math.round(n * 10) / 10;

/** A shape as a colour wash nudged off-register, under a fine ink outline. */
export function Inked({ d, fill, transform, width = 1, ink = INK }: { d: string; fill: string; transform?: string; width?: number; ink?: string }) {
  return (
    <g transform={transform}>
      <path d={d} fill={fill} transform="translate(1.3 1)" />
      <path d={d} fill="none" stroke={ink} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
}

/** A stem or twig: a wash line with a fine ink edge on each side. */
export function InkStem({ d, w, color = "#8a6c52" }: { d: string; w: number; color?: string }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={w + 1.8} />
      <path d={d} stroke={color} strokeWidth={w} />
    </g>
  );
}

/** A long, narrow eucalyptus leaf (or wattle phyllode) from (x, y) along angle (degrees). */
export function GumLeaf({ x, y, len, angle, fill = "#9fb594" }: { x: number; y: number; len: number; angle: number; fill?: string }) {
  const w = len * 0.17;
  const d = `M0,0 C${r1(len * 0.3)},${r1(-w)} ${r1(len * 0.72)},${r1(-w * 0.9)} ${len},0 C${r1(len * 0.72)},${r1(w * 0.7)} ${r1(len * 0.3)},${r1(w)} 0,0 Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <Inked d={d} fill={fill} width={0.9} />
      <path d={`M2,0 L${r1(len * 0.9)},0`} stroke={INK} strokeWidth="0.6" opacity="0.8" />
    </g>
  );
}

/** A red flowering gum blossom: a pompom of fine inked stamens with pale tips around a cupped centre. */
export function GumBlossom({ x, y, r, seed = 1, color = "#c9463d" }: { x: number; y: number; r: number; seed?: number; color?: string }) {
  const rand = seeded(seed);
  const n = 22;
  const wash: string[] = [];
  const tips: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rand() * 0.2;
    const len = r * (0.75 + rand() * 0.25);
    const ex = r1(Math.cos(a) * len);
    const ey = r1(Math.sin(a) * len * 0.9);
    wash.push(`M${r1(Math.cos(a) * r * 0.2)},${r1(Math.sin(a) * r * 0.2)} L${ex},${ey}`);
    tips.push([ex, ey]);
  }
  const lines = wash.join(" ");
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r1(r * 0.85)} fill={color} opacity="0.28" transform="translate(1.3 1)" />
      <path d={lines} stroke={color} strokeWidth="1.6" strokeLinecap="round" transform="translate(0.8 0.6)" />
      <path d={lines} stroke={INK} strokeWidth="0.5" strokeLinecap="round" opacity="0.7" />
      {tips.map(([tx, ty], i) => <circle key={i} cx={tx} cy={ty} r="1.2" fill="#e8c35a" stroke={INK} strokeWidth="0.4" />)}
      <circle r={r1(r * 0.28)} fill="#b99a4a" stroke={INK} strokeWidth="0.8" />
    </g>
  );
}

/** A flowering gum bud: pale pink cap on a green cup, inked. */
export function GumBud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Inked d="M-3.2,0 C-3.2,4.6 3.2,4.6 3.2,0 Z" fill="#9aa771" width={0.7} />
      <Inked d="M-3.4,0 C-3.6,-4 -1.6,-6.6 0,-6.6 C1.6,-6.6 3.6,-4 3.4,0 Z" fill="#e3a3b4" width={0.7} />
    </g>
  );
}
