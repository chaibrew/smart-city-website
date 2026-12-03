// Small drawing helpers shared by the bush birds and flora. All decorative (aria-hidden).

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

/** A long, narrow eucalyptus leaf from (x, y) pointing along angle (degrees). */
export function GumLeaf({ x, y, len, angle, fill = "#6f9a80", vein = "#55806a" }: { x: number; y: number; len: number; angle: number; fill?: string; vein?: string }) {
  const w = len * 0.17;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0,0 C${r1(len * 0.3)},${r1(-w)} ${r1(len * 0.72)},${r1(-w * 0.9)} ${len},0 C${r1(len * 0.72)},${r1(w * 0.7)} ${r1(len * 0.3)},${r1(w)} 0,0 Z`} fill={fill} />
      <path d={`M2,0 L${r1(len * 0.92)},0`} stroke={vein} strokeWidth="0.8" />
    </g>
  );
}

/** A red flowering gum blossom: a pompom of fine red stamens with a gold centre. */
export function GumBlossom({ x, y, r, seed = 1, color = "#e0322b" }: { x: number; y: number; r: number; seed?: number; color?: string }) {
  const rand = seeded(seed);
  const n = 22;
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + rand() * 0.2;
        const len = r * (0.75 + rand() * 0.25);
        const ex = r1(Math.cos(a) * len);
        const ey = r1(Math.sin(a) * len * 0.9);
        return (
          <g key={i}>
            <line x1={r1(Math.cos(a) * r * 0.2)} y1={r1(Math.sin(a) * r * 0.2)} x2={ex} y2={ey} stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <circle cx={ex} cy={ey} r="1.2" fill="#f6c84a" />
          </g>
        );
      })}
      <circle r={r1(r * 0.3)} fill="#c9a23a" />
      <circle r={r1(r * 0.16)} fill="#f3d35c" />
    </g>
  );
}

/** A flowering gum bud: pink cap on a green cup. */
export function GumBud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-3,0 C-3,4 3,4 3,0 Z" fill="#8a9a5a" />
      <circle cx="0" cy="-2" r="3.4" fill="#ef8fae" />
      <circle cx="-1" cy="-3" r="1" fill="#f9c6d6" />
    </g>
  );
}
