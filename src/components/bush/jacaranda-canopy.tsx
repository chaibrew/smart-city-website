import type { CSSProperties } from "react";
import { PinnateLeaf } from "./flora";
import { INK, InkStem, Inked, r1, seeded } from "./shared";

// A small trumpet-shaped jacaranda flower, pointing down from (0,0).
const BELL = "M-1.4,0 C-1.6,6 -2.4,11 -3.4,14 C-6,16 -9,19 -8.5,22 C-6,21.5 -4.5,23.5 -2,22.6 C-0.5,24 1.5,24 2.6,22.6 C4.8,23.5 6.5,21.5 8.8,22 C9,19 6,16 3.4,14 C2.4,11 1.6,6 1.4,0 Z";
// A fallen petal / single flower seen from above.
const PETAL = "M6,0 C10,1 12,5 10,8 C8,10 4,10 2,8 C0,5 2,1 6,0 Z";

/** A loose panicle of bells hanging from the twig at (x, y). */
function Cluster({ x, y, seed, n = 13, spread = 1.1 }: { x: number; y: number; seed: number; n?: number; spread?: number }) {
  const rand = seeded(seed);
  const bells = Array.from({ length: n }, () => {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    const bx = x + Math.cos(a) * d * 20 * spread;
    const by = y + 20 + Math.sin(a) * d * 17 * spread;
    const rot = (Math.atan2(by - (y - 6), bx - x) * 180) / Math.PI - 90 + (rand() - 0.5) * 30;
    return [r1(bx), r1(by), r1(rot), i_shade(rand())] as const;
  }).sort((p, q) => p[1] - q[1]);
  return (
    <g>
      <path d={`M${x},${y} L${x - 8},${y + 22} M${x},${y} L${x + 1},${y + 26} M${x},${y} L${x + 10},${y + 20}`} stroke="#7f9a5c" strokeWidth="0.9" />
      {bells.map(([bx, by, rot, fill], i) => (
        <g key={i} transform={`translate(${bx} ${by}) rotate(${rot}) scale(0.72)`}>
          <Inked d={BELL} fill={fill} width={0.7} />
          <path d="M-6.5,19.5 C-3,17.8 3,17.8 6.5,19.5" stroke="#c3b7f0" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.8" />
        </g>
      ))}
    </g>
  );
}
const i_shade = (t: number) => (t < 0.33 ? "#8f7fd0" : t < 0.66 ? "#9d8cdb" : "#8473c7");

const CLUSTERS: [number, number, number, number?][] = [
  [318, 42, 1], [398, 62, 2], [356, 50, 3, 8], [222, 98, 4], [262, 110, 5, 8], [318, 236, 6], [200, 250, 7],
  [56, 114, 8], [30, 190, 9, 9], [96, 178, 10, 8], [500, 230, 11], [170, 168, 12, 9], [450, 92, 13, 8], [262, 200, 14, 7],
  [440, 134, 15, 9], [372, 146, 16, 10], [298, 158, 17, 9], [138, 170, 18, 10], [548, 116, 19, 8], [420, 72, 20, 9],
  [236, 174, 21, 9], [182, 238, 22, 8], [70, 182, 23, 8], [340, 236, 24, 8], [490, 200, 25, 8], [282, 120, 26, 8],
];

/**
 * A jacaranda branch reaching in from the right edge, in bloom, with petals drifting down
 * and settling along the bottom of the header — Sydney in spring. Purely decorative.
 * Place inside a `relative overflow-hidden` section; the branch hugs the right edge.
 */
export function JacarandaCanopy() {
  const rand = seeded(42);
  // Falling petals start under the branch and land on the header's bottom edge.
  const falling = Array.from({ length: 18 }, () => ({
    left: r1(46 + rand() * 50),
    rise: Math.round(220 + rand() * 160),
    dur: r1(9 + rand() * 8),
    delay: r1(-rand() * 16),
    dx1: Math.round((rand() - 0.5) * 60),
    dx2: Math.round((rand() - 0.5) * 90),
    dx3: Math.round((rand() - 0.5) * 70),
    land: Math.round(rand() * 360),
    size: r1(11 + rand() * 6),
  }));
  // Petals already on the ground.
  // Denser under the branch (towards the right), thinning out to the left, in a soft uneven drift.
  const landed = Array.from({ length: 52 }, () => ({
    left: r1(98 - Math.pow(rand(), 1.6) * 58),
    bottom: r1(Math.pow(rand(), 2) * 26),
    rot: Math.round(rand() * 360),
    size: r1(9 + rand() * 7),
    shade: i_shade(rand()),
  }));

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden select-none xl:block">
      {/* The branch, entering from the right edge */}
      <svg viewBox="0 0 620 380" className="absolute right-0 top-20 h-auto w-[min(48vw,680px)]" style={{ overflow: "visible" }}>
        <g className="branch-sway" style={{ transformOrigin: "640px 96px" }}>
          {/* Limb tapering into twigs */}
          <InkStem d="M660,92 C600,100 548,120 482,130" w={20} color="#7d5d48" />
          <InkStem d="M486,130 C432,138 382,140 332,150" w={13} color="#7d5d48" />
          <InkStem d="M336,150 C282,160 232,170 172,166" w={8} color="#7d5d48" />
          <InkStem d="M176,166 C122,162 82,172 30,190" w={4.5} color="#7d5d48" />
          <path d="M600,98 C580,104 560,110 540,116 M520,124 C505,128 495,128 480,131" stroke={INK} strokeWidth="0.7" opacity="0.5" fill="none" />
          <InkStem d="M470,130 C452,102 430,82 400,62 M402,62 C380,50 352,44 320,40" w={4} color="#7d5d48" />
          <InkStem d="M380,142 C370,180 350,210 320,236" w={3.6} color="#7d5d48" />
          <InkStem d="M302,155 C282,130 252,112 222,96" w={3.2} color="#7d5d48" />
          <InkStem d="M250,168 C240,200 226,226 200,250" w={2.8} color="#7d5d48" />
          <InkStem d="M120,168 C100,140 80,124 56,112" w={2.4} color="#7d5d48" />
          <InkStem d="M520,124 C530,160 520,200 500,230" w={3.2} color="#7d5d48" />
          <InkStem d="M430,138 C440,116 446,104 450,92 M262,166 C262,186 262,196 262,200 M272,164 C270,140 266,124 262,110" w={2} color="#7d5d48" />
          {/* Fern-like leaves */}
          <PinnateLeaf x={430} y={86} angle={-140} len={50} />
          <PinnateLeaf x={350} y={146} angle={110} len={46} />
          <PinnateLeaf x={290} y={152} angle={-120} len={44} />
          <PinnateLeaf x={150} y={168} angle={130} len={42} />
          <PinnateLeaf x={520} y={170} angle={160} len={46} />
          <PinnateLeaf x={340} y={220} angle={150} len={40} />
          <PinnateLeaf x={80} y={140} angle={-150} len={38} />
          <PinnateLeaf x={470} y={128} angle={-60} len={44} />
          <PinnateLeaf x={250} y={166} angle={70} len={40} />
          <PinnateLeaf x={200} y={166} angle={-100} len={42} />
          <PinnateLeaf x={560} y={110} angle={-110} len={40} />
          <PinnateLeaf x={110} y={170} angle={95} len={36} />
          <PinnateLeaf x={400} y={62} angle={-30} len={38} />
          {/* Flower clusters */}
          {CLUSTERS.map(([x, y, seed, n]) => <Cluster key={seed} x={x} y={y} seed={seed} n={n} />)}
        </g>
      </svg>

      {/* Petals drifting down */}
      {falling.map((p, i) => (
        <svg
          key={i}
          viewBox="0 0 12 10"
          className="petal-fall absolute"
          style={{
            left: `${p.left}%`, bottom: 6, width: p.size,
            "--rise": `${p.rise}px`, "--dx1": `${p.dx1}px`, "--dx2": `${p.dx2}px`, "--dx3": `${p.dx3}px`, "--land": `${p.land}deg`,
            animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`,
          } as CSSProperties}
        >
          <path d={PETAL} fill={i % 2 ? "#9d8cdb" : "#8f7fd0"} stroke={INK} strokeWidth="0.5" />
        </svg>
      ))}

      {/* Petals that have already landed along the bottom */}
      {landed.map((p, i) => (
        <svg key={`l${i}`} viewBox="0 0 12 10" className="absolute" style={{ left: `${p.left}%`, bottom: p.bottom, width: p.size, transform: `rotate(${p.rot}deg)`, opacity: 0.85 }}>
          <path d={PETAL} fill={p.shade} stroke={INK} strokeWidth="0.5" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Jacaranda petals gathered along the very bottom of a page, with a few still drifting down onto them.
 * Place inside a `relative` wrapper; it fills the wrapper's bottom edge. Purely decorative.
 */
export function PetalCarpet() {
  const rand = seeded(77);
  // Uneven drifts: petals bunch up in a few soft heaps across the width.
  const heaps = [12, 34, 58, 81, 95];
  const landed = Array.from({ length: 90 }, () => {
    const heap = heaps[Math.floor(rand() * heaps.length)];
    return {
      left: r1(Math.min(99, Math.max(0, heap + (rand() - 0.5) * 30))),
      bottom: r1(Math.pow(rand(), 2.2) * 30),
      rot: Math.round(rand() * 360),
      size: r1(9 + rand() * 7),
      shade: i_shade(rand()),
    };
  });
  const falling = Array.from({ length: 10 }, () => ({
    left: r1(4 + rand() * 92),
    rise: Math.round(110 + rand() * 60),
    dur: r1(9 + rand() * 7),
    delay: r1(-rand() * 14),
    dx1: Math.round((rand() - 0.5) * 40),
    dx2: Math.round((rand() - 0.5) * 60),
    dx3: Math.round((rand() - 0.5) * 50),
    land: Math.round(rand() * 360),
    size: r1(11 + rand() * 5),
  }));
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-44 select-none overflow-hidden">
      {falling.map((p, i) => (
        <svg
          key={i}
          viewBox="0 0 12 10"
          className="petal-fall absolute"
          style={{
            left: `${p.left}%`, bottom: 6, width: p.size,
            "--rise": `${p.rise}px`, "--dx1": `${p.dx1}px`, "--dx2": `${p.dx2}px`, "--dx3": `${p.dx3}px`, "--land": `${p.land}deg`,
            animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`,
          } as CSSProperties}
        >
          <path d={PETAL} fill={i % 2 ? "#9d8cdb" : "#8f7fd0"} stroke={INK} strokeWidth="0.5" />
        </svg>
      ))}
      {landed.map((p, i) => (
        <svg key={`l${i}`} viewBox="0 0 12 10" className="absolute" style={{ left: `${p.left}%`, bottom: p.bottom, width: p.size, transform: `rotate(${p.rot}deg)`, opacity: 0.85 }}>
          <path d={PETAL} fill={p.shade} stroke={INK} strokeWidth="0.5" />
        </svg>
      ))}
    </div>
  );
}
