import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { GumBlossom, GumBud, GumLeaf, INK, InkStem, Inked, r1, seeded } from "./shared";

export type FloraKind = "wattle" | "waratah" | "gum" | "orchid" | "jacaranda" | "hibiscus";

/**
 * Australian bush flora sprigs for page headers (original illustrations).
 * Each sprig sways gently from the base of its stem; still for reduced motion.
 */
export function Flora({ kind, className }: { kind: FloraKind; className?: string }) {
  const Sprig = SPRIGS[kind];
  // Where each sprig's stem starts, as a fraction of its width (from the viewBox drawings below).
  const base = BASE_X[kind] / 280;
  return (
    <div aria-hidden className={cn("pointer-events-none relative select-none", className)}>
      {/* A smaller sprig behind, sharing the main stem's base and fanned out to the left */}
      <div
        className="absolute bottom-0 w-[60%] opacity-95"
        style={{ right: `${(1 - base) * 18}%`, transform: `rotate(${BACK_TURN[kind] ?? -34}deg)`, transformOrigin: `${base * 100}% 97%` }}
      >
        <Sprig seed={13} delay={-3} />
      </div>
      {/* The main sprig in front */}
      <div className="relative ml-auto w-[78%]">
        <Sprig />
      </div>
      {/* Where the two sprigs meet, one short stem they grow from, so the base forks instead of meeting at a point.
          None of the flowers stand on the ground: each is a cut sprig floating beside the heading. */}
      {/* The orchid's two canes rise side by side from one small rhizome, rather than forking */}
      {kind === "orchid" && (
        <div className="absolute bottom-0 right-0 w-[78%]">
          <OrchidRoots />
        </div>
      )}
      {FORKS[kind] && (
        <div className="absolute bottom-0 right-0 w-[78%]">
          <SprigFork {...FORKS[kind]} />
        </div>
      )}
      {/* The hibiscus keeps a grassy tuft where its stems meet, so the pair reads as one plant */}
      {GROUND.has(kind) && (
        <div className="absolute -bottom-1 w-[26%]" style={{ right: `${(1 - base) * 78 - 13}%` }}>
          <GrassTuft />
        </div>
      )}
    </div>
  );
}

type SprigProps = { seed?: number; delay?: number };

/**
 * Where the two sprigs meet, in the main sprig's 280x310 drawing. Both stems end at `base`: the main one arriving
 * along `up` (pointing up the stem), the one behind turned 34° anticlockwise. Each curves into one short stem that
 * carries on downward, thickening a little, so the pair reads as a single cut branch instead of meeting at a point.
 */
const FORKS: Partial<Record<FloraKind, { base: P; up: P; w: number; color: string }>> = {
  gum: { base: [260, 300], up: [-0.371, -0.928], w: 3, color: "#8a6c52" },
  waratah: { base: [140.5, 303], up: [0, -1], w: 9, color: "#8fa77e" },
};

function SprigFork({ base: B, up: u1, w, color }: { base: P; up: P; w: number; color: string }) {
  const at = (u: P, d: number): P => [r1(B[0] + u[0] * d), r1(B[1] + u[1] * d)];
  const unit = ([x, y]: P): P => { const l = Math.hypot(x, y); return [x / l, y / l]; };
  // The sprig behind is rotated 34° anticlockwise about the shared base
  const c = Math.cos((-34 * Math.PI) / 180), s = Math.sin((-34 * Math.PI) / 180);
  const u2: P = [u1[0] * c - u1[1] * s, u1[0] * s + u1[1] * c];
  const mid = unit([u1[0] + u2[0], u1[1] + u2[1]]);
  const down: P = [-mid[0], -mid[1]];
  const reach = 16 + w * 0.7;
  const end = at(down, reach);
  const paths: [string, number][] = [
    [`M${at(u1, reach)} Q${B} ${end}`, w],
    [`M${at(u2, reach)} Q${B} ${end}`, w],
    [`M${at(mid, 6)} L${end}`, w * 1.3],
  ];
  // Each stem's inner edge partway up, joined by a curve dipping towards the base: a rounded crotch, not a V.
  const dot = u1[0] * u2[0] + u1[1] * u2[1];
  const n1 = unit([u2[0] - dot * u1[0], u2[1] - dot * u1[1]]), n2 = unit([u1[0] - dot * u2[0], u1[1] - dot * u2[1]]);
  const edge = (u: P, n: P): P => { const [x, y] = at(u, reach * 0.72); return [r1(x + (n[0] * w) / 2), r1(y + (n[1] * w) / 2)]; };
  const crotch = [edge(u1, n1), at(mid, w * 0.6 + 3), edge(u2, n2)];
  return (
    <svg viewBox="0 0 280 310" className="h-auto w-full" style={{ overflow: "visible" }}>
      {/* All the ink first, then the colour, so no outline shows where the stems merge */}
      <g fill="none" strokeLinecap="round">
        {paths.map(([d, pw], i) => <path key={i} d={d} stroke={INK} strokeWidth={pw + 1.8} />)}
        {paths.map(([d, pw], i) => <path key={i} d={d} stroke={color} strokeWidth={pw} />)}
      </g>
      <path d={`M${crotch[0]} Q${crotch[1]} ${crotch[2]} L${B} Z`} fill={color} />
      <path d={`M${crotch[0]} Q${crotch[1]} ${crotch[2]}`} fill="none" stroke={INK} strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}
type P = [number, number];

/** A tuft of grass blades fanning up from (60,100), in the same ink-and-wash style. */
function GrassTuft() {
  const rand = seeded(5);
  const blades = Array.from({ length: 15 }, (_, i) => {
    const t = i / 14;
    const angle = (t - 0.5) * 140 + (rand() - 0.5) * 14; // degrees from vertical
    const len = 46 + Math.sin(t * Math.PI) * 40 + rand() * 12;
    const a = (angle * Math.PI) / 180;
    const x0 = 60 + (t - 0.5) * 22;
    const tip = [x0 + Math.sin(a) * len, 100 - Math.cos(a) * len];
    const bend = (angle > 0 ? 1 : -1) * 8; // blades droop outward
    const mid = [x0 + Math.sin(a) * len * 0.5 - bend * 0.3, 100 - Math.cos(a) * len * 0.5 - 4];
    const w = 3.2;
    return {
      d: `M${r1(x0 - w)},100 Q${r1(mid[0] - w * 0.6)},${r1(mid[1])} ${r1(tip[0] + bend * 0.4)},${r1(tip[1])} Q${r1(mid[0] + w * 0.6)},${r1(mid[1])} ${r1(x0 + w)},100 Z`,
      fill: i % 3 === 0 ? "#8ea876" : i % 3 === 1 ? "#a3ba8b" : "#7d9a68",
    };
  });
  // Draw the outer blades first so the upright ones sit in front.
  blades.sort((p, q) => Math.abs(Number(q.d.split(",")[0].slice(1)) - 60) - Math.abs(Number(p.d.split(",")[0].slice(1)) - 60));
  return (
    <svg viewBox="0 0 120 102" className="h-auto w-full" style={{ overflow: "visible" }}>
      {/* Sways with the flowers, pivoting at the root */}
      <g className="flora-sway" style={sway(60, 100, -1.5)}>
        {blades.map((b, i) => <Inked key={i} d={b.d} fill={b.fill} width={0.7} />)}
      </g>
    </svg>
  );
}

const sway = (x: number, y: number, delay = 0): CSSProperties => ({ transformOrigin: `${x}px ${y}px`, animationDelay: `${delay}s` });

/** Golden wattle: fluffy balls stippled in ink along arching stems, with narrow phyllodes. */
function Wattle({ seed = 7, delay = 0 }: SprigProps) {
  const rand = seeded(seed);
  // Two arching stems from the bottom right, balls clustered along them.
  const stems = [
    { d: "M250,300 C230,230 180,170 96,130", pts: [[214, 214], [196, 192], [176, 172], [154, 158], [132, 146], [110, 136]] },
    { d: "M250,300 C246,226 222,140 176,62", pts: [[244, 236], [240, 206], [232, 176], [222, 146], [208, 116], [192, 88]] },
  ];
  const balls: [number, number, number][] = [];
  for (const s of stems) {
    for (const [x, y] of s.pts) {
      const n = 6 + Math.floor(rand() * 4);
      for (let i = 0; i < n; i++) {
        balls.push([r1(x + (rand() - 0.5) * 30), r1(y + (rand() - 0.5) * 26), r1(4 + rand() * 3.5)]);
      }
    }
  }
  return (
    <svg viewBox="0 0 280 310" className="h-auto w-full">
      <g className="flora-sway" style={sway(250, 300, delay)}>
        {stems.map((s, i) => <InkStem key={i} d={s.d} w={1.8} color="#8a7550" />)}
        <GumLeaf x={226} y={250} len={64} angle={205} fill="#a3b892" />
        <GumLeaf x={236} y={206} len={58} angle={230} fill="#b0c39d" />
        <GumLeaf x={168} y={168} len={52} angle={200} fill="#a3b892" />
        <GumLeaf x={238} y={170} len={56} angle={300} fill="#b0c39d" />
        <GumLeaf x={214} y={128} len={50} angle={250} fill="#a3b892" />
        <GumLeaf x={132} y={148} len={46} angle={170} fill="#b0c39d" />
        {/* Washes first, then a stippled ink edge so each ball reads as fluffy */}
        {balls.map(([x, y, r], i) => <circle key={`w${i}`} cx={r1(x + 1.2)} cy={r1(y + 1)} r={r} fill={i % 3 ? "#efc54a" : "#f4d56e"} />)}
        {balls.map(([x, y, r], i) => (
          <circle key={`i${i}`} cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth="0.7" strokeDasharray="0.9 1.5" strokeLinecap="round" />
        ))}
      </g>
    </svg>
  );
}

/** A broad leaf from (0,0) along +x, as a path. */
const leafPath = (len: number, w: number) =>
  `M0,0 C${r1(len * 0.25)},${r1(-w)} ${r1(len * 0.75)},${r1(-w * 0.95)} ${len},0 C${r1(len * 0.72)},${r1(w * 0.8)} ${r1(len * 0.25)},${r1(w)} 0,0 Z`;

function BroadLeaf({ x, y, angle, len, w }: { x: number; y: number; angle: number; len: number; w: number }) {
  const veins = [0.25, 0.42, 0.59, 0.76]
    .map((t) => `M${r1(len * t)},0 l${r1(len * 0.1)},${r1(-w * 0.55)} M${r1(len * t)},0 l${r1(len * 0.1)},${r1(w * 0.5)}`)
    .join(" ");
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <Inked d={leafPath(len, w)} fill="#9db58c" />
      <path d={`M0,0 C${r1(len * 0.4)},-1 ${r1(len * 0.7)},-1 ${r1(len * 0.95)},0`} stroke={INK} strokeWidth="0.8" fill="none" />
      <path d={veins} stroke="#5e7a52" strokeWidth="0.7" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** Waratah: a cone of small curled florets cupped by flaring, pointed bracts. */
function Waratah({ delay = -2 }: SprigProps) {
  // Bract from (0,0) pointing up, with the tip flicking outward.
  const bract = (len: number, w: number, flick: number) =>
    `M${-w},0 C${r1(-w * 1.6)},${r1(-len * 0.35)} ${r1(-w * 0.6)},${r1(-len * 0.8)} ${flick},${-len} C${r1(w * 0.7)},${r1(-len * 0.75)} ${r1(w * 1.5)},${r1(-len * 0.35)} ${w},0 Z`;
  // Florets: little hooked strokes in rows across the cone, fewer towards the top.
  const florets: string[] = [];
  for (let row = 0; row < 8; row++) {
    const y = 104 - row * 7.5;
    const half = 38 * Math.sqrt(1 - (row / 8.6) ** 2);
    const n = Math.max(2, Math.round(half / 5));
    for (let i = 0; i <= n; i++) {
      const x = r1(140 - half + (i / n) * half * 2 + (row % 2 ? 2.5 : 0));
      florets.push(`M${r1(x - 3)},${r1(y + 1)} C${r1(x - 3)},${r1(y - 4)} ${r1(x + 3)},${r1(y - 4)} ${r1(x + 2)},${r1(y + 0.5)}`);
    }
  }
  const back = [-74, -56, -38, -20, 20, 38, 56, 74];
  const front = [-60, -40, -18, 0, 18, 40, 60];
  return (
    <svg viewBox="0 0 280 310" className="h-auto w-full">
      <g className="flora-sway" style={sway(140, 305, delay)}>
        {/* Stem and broad veined leaves */}
        <Inked d="M135,305 C137,250 135,190 136,124 L145,124 C145,190 147,250 146,305 Z" fill="#8fa77e" />
        <BroadLeaf x={137} y={176} angle={200} len={92} w={20} />
        <BroadLeaf x={144} y={160} angle={-24} len={98} w={21} />
        <BroadLeaf x={145} y={226} angle={-14} len={82} w={18} />
        <BroadLeaf x={136} y={262} angle={196} len={66} w={14} />
        <BroadLeaf x={140} y={200} angle={120} len={30} w={10} />
        {/* Back ring of bracts */}
        {back.map((a, i) => (
          <Inked key={`b${i}`} transform={`translate(140 118) rotate(${a})`} d={bract(66, 7, a < 0 ? -6 : 6)} fill="#c8324a" />
        ))}
        {/* Cone of florets */}
        <Inked d="M100,112 C96,76 116,44 140,42 C164,44 184,76 180,112 Z" fill="#d9475c" />
        <path d={florets.join(" ")} stroke="#8f1d30" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        <path d="M118,58 C124,50 132,47 140,46" stroke="#f08a96" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
        {/* Front bracts, overlapping the base of the cone */}
        {front.map((a, i) => (
          <g key={`f${i}`}>
            <Inked transform={`translate(140 130) rotate(${a})`} d={bract(56, 8, a < 0 ? -7 : a > 0 ? 7 : 0)} fill={i % 2 ? "#e4566a" : "#d8425a"} />
            <path transform={`translate(140 130) rotate(${a})`} d="M0,-4 L0,-40" stroke="#a82238" strokeWidth="0.8" opacity="0.7" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Red flowering gum: blossom clusters, pink buds and long gum leaves. */
function FloweringGum({ delay = -4 }: SprigProps) {
  return (
    <svg viewBox="0 0 280 310" className="h-auto w-full">
      <g className="flora-sway" style={sway(260, 300, delay)}>
        <InkStem d="M260,300 C236,240 200,190 140,150 M206,204 C190,160 196,120 210,84 M140,150 C116,138 92,138 70,146" w={2.4} />
        <GumLeaf x={236} y={252} len={66} angle={190} />
        <GumLeaf x={220} y={226} len={60} angle={250} fill="#adc0a2" />
        <GumLeaf x={176} y={176} len={58} angle={130} />
        <GumLeaf x={200} y={140} len={54} angle={300} fill="#adc0a2" />
        <GumLeaf x={110} y={140} len={50} angle={150} fill="#93ab88" />
        <GumBlossom x={140} y={146} r={22} seed={2} />
        <GumBlossom x={116} y={128} r={18} seed={4} />
        <GumBlossom x={162} y={130} r={15} seed={6} />
        <GumBlossom x={210} y={82} r={20} seed={8} />
        <GumBlossom x={228} y={98} r={14} seed={10} />
        <GumBlossom x={70} y={146} r={16} seed={12} />
        <GumBud x={96} y={112} />
        <GumBud x={88} y={122} s={0.9} />
        <GumBud x={192} y={70} />
        <GumBud x={56} y={134} s={0.85} />
      </g>
    </svg>
  );
}

/** A pink rock orchid flower (Dendrobium kingianum), simplified to a five-petalled star with a small centre. */
function OrchidFlower({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  const tepal = "M0,0 C-5,-6 -5.5,-18 0,-24 C5.5,-18 5,-6 0,0 Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a, i) => (
        <g key={i} transform={`rotate(${a})`}>
          <Inked d={tepal} fill={i % 2 ? "#eea0c1" : "#f3b8d0"} width={0.7} />
          <path d="M0,-3 L0,-14" stroke="#d66c9c" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        </g>
      ))}
      <circle r="2" fill="#f6e7a8" stroke={INK} strokeWidth="0.4" />
    </g>
  );
}

/** A closed orchid bud at the end of the spray, pointing along `rot` (0 is up). */
function OrchidBud({ x, y, rot, s = 1 }: { x: number; y: number; rot: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Inked d="M0,0 C-3.4,-3 -4,-8.5 0,-12 C4,-8.5 3.4,-3 0,0 Z" fill="#f0a9c8" width={0.7} />
      <path d="M0,-2 L0,-9" stroke="#d66c9c" strokeWidth="0.9" strokeLinecap="round" opacity="0.6" />
    </g>
  );
}

/**
 * A long strap leaf from (x, y) along `angle`: it arches by `bend` (positive curls clockwise) and, near the tip,
 * twists so its paler underside shows.
 */
function StrapLeaf({ x, y, angle, len, w, bend }: { x: number; y: number; angle: number; len: number; w: number; bend: number }) {
  const n = 18;
  const mid = (t: number): P => [t * len, bend * t * t * len * 0.01];
  const width = (t: number) => {
    // Full width through the middle, pinching where it twists (t≈0.78), then a narrow flipped tip.
    if (t < 0.78) return w * Math.min(1, t * 5) * (1 - 0.6 * Math.max(0, (t - 0.5) / 0.28) ** 1.4);
    return w * 0.42 * Math.sin(((t - 0.78) / 0.22) * Math.PI) ** 0.8;
  };
  const side = (from: number, to: number, sign: number) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const t = from + ((to - from) * i) / n;
      const [mx, my] = mid(t);
      return `${r1(mx)},${r1(my + sign * width(t) / 2)}`;
    });
  const blade = (from: number, to: number) => {
    const top = side(from, to, -1), bot = side(from, to, 1).reverse();
    return `M${top.join(" L")} L${bot.join(" L")} Z`;
  };
  const rib = Array.from({ length: n + 1 }, (_, i) => mid((0.04 + (0.74 * i) / n)).map(r1).join(",")).join(" L");
  // Strap leaves have long parallel veins, not a herringbone.
  const veins = [-0.22, 0.22]
    .map((o) => Array.from({ length: 10 }, (_, i) => { const t = 0.12 + (0.55 * i) / 9; const [mx, my] = mid(t); return `${r1(mx)},${r1(my + o * width(t))}`; }).join(" L"))
    .map((p) => `M${p}`)
    .join(" ");
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <Inked d={blade(0, 0.79)} fill="#9db58c" />
      <Inked d={blade(0.77, 1)} fill="#bccda9" width={0.8} />
      <path d={`M${rib}`} stroke="#5e7a52" strokeWidth="0.8" fill="none" strokeLinecap="round" />
      <path d={veins} stroke="#5e7a52" strokeWidth="0.5" fill="none" opacity="0.55" />
    </g>
  );
}

/**
 * Pink rock orchid: a pseudobulb cane — swollen at the base, ringed, tapering to a rounded tip — with arching strap
 * leaves and a spray of flowers that bunch and shrink towards its end, finishing in closed buds.
 */
function Orchid({ seed, delay = -1 }: SprigProps) {
  const behind = seed !== undefined;
  // Flowers alternate either side of the spray, each on a short stalk from it: [stalk x, y, flower x, y, size, turn]
  const flowers: [number, number, number, number, number, number][] = [
    [150, 196, 166, 190, 1, 12],
    [146, 178, 128, 173, 0.96, -16],
    [139, 157, 156, 149, 0.9, 20],
    [132, 140, 114, 136, 0.86, -10],
    [124, 122, 139, 113, 0.78, 28],
    [115, 107, 101, 103, 0.7, -24],
  ];
  return (
    <svg viewBox="0 0 280 310" className="h-auto w-full" style={{ overflow: "visible" }}>
      <g className="flora-sway" style={sway(150, 302, delay)}>
        {/* Leaves from the top of the cane; the sprig behind keeps just one, so the two sprays don't tangle */}
        <StrapLeaf x={153} y={238} angle={-62} len={126} w={17} bend={-9} />
        {!behind && <StrapLeaf x={148} y={242} angle={198} len={112} w={16} bend={12} />}
        {/* Pseudobulb */}
        <Inked d="M144,303 C139,292 140,272 146.5,242 C148,235 149.5,232 151,232 C152.5,232 154,235 155.5,242 C162,272 163,292 158,303 Q151,307 144,303 Z" fill="#a7b36f" />
        <path d="M143.5,287 Q151,290.5 158.5,287 M145,268 Q151,271 157.5,268 M146.8,251 Q151,253.4 155.4,251" stroke={INK} strokeWidth="0.6" fill="none" opacity="0.6" />
        <path d="M145,296 C143,284 144.5,268 148.5,246" stroke="#cdd59a" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.7" />
        {/* The spray, with each flower on a short stalk */}
        <InkStem d="M151,234 C150,200 146,176 138,154 C130,132 118,110 96,80" w={1.6} color="#86a05e" />
        <path d={flowers.map(([sx, sy, fx, fy]) => `M${sx},${sy} L${fx},${fy}`).join(" ")} stroke="#86a05e" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        <OrchidBud x={104} y={92} rot={-62} s={0.95} />
        <OrchidBud x={99} y={84} rot={10} s={0.8} />
        <OrchidBud x={96} y={80} rot={-36} s={0.65} />
        {flowers.map(([, , fx, fy, sz, rot], i) => <OrchidFlower key={i} x={fx} y={fy} s={sz} rot={rot} />)}
      </g>
    </svg>
  );
}

/** Where the orchid's two canes meet: a low mound of rhizome they both grow from. */
function OrchidRoots() {
  return (
    <svg viewBox="0 0 280 310" className="h-auto w-full" style={{ overflow: "visible" }}>
      <Inked d="M141,305 C143,300 159,300 161,305 C159,309 143,309 141,305 Z" fill="#94a061" />
    </svg>
  );
}

/** A pinnate jacaranda leaf: a rachis with pairs of small leaflets. */
export function PinnateLeaf({ x, y, angle, len }: { x: number; y: number; angle: number; len: number }) {
  const pairs = 9;
  const leaflet = "M0,0 C2,-2.6 7,-2.6 9,0 C7,2.2 2,2.2 0,0 Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0,0 L${len},0`} stroke={INK} strokeWidth="0.7" />
      {Array.from({ length: pairs }, (_, i) => {
        const t = r1(((i + 1) / (pairs + 1)) * len);
        return (
          <g key={i}>
            <Inked transform={`translate(${t} 0) rotate(-58)`} d={leaflet} fill="#78ab62" width={0.5} />
            <Inked transform={`translate(${t} 0) rotate(58)`} d={leaflet} fill="#6a9e57" width={0.5} />
          </g>
        );
      })}
      <Inked transform={`translate(${len} 0)`} d={leaflet} fill="#78ab62" width={0.5} />
    </g>
  );
}

/** Jacaranda: a pale, twisting branch with a large drooping cluster of violet bells and fern-like leaves. */
function Jacaranda({ delay = -5 }: SprigProps) {
  const rand = seeded(21);
  // The cluster hangs from (128,150) on the branch; each bell points away from that point, so the spray droops.
  const top: [number, number] = [128, 150];
  const bells: [number, number, number][] = [];
  for (let i = 0; i < 34; i++) {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    const x = 122 + Math.cos(a) * d * 52;
    const y = 200 + Math.sin(a) * d * 50;
    const rot = (Math.atan2(y - top[1], x - top[0]) * 180) / Math.PI - 90 + (rand() - 0.5) * 30;
    bells.push([r1(x), r1(y), r1(rot)]);
  }
  bells.sort((p, q) => p[1] - q[1]);
  // A trumpet: slim tube flaring into a lobed mouth.
  const bell = "M-1.4,0 C-1.6,6 -2.4,11 -3.4,14 C-6,16 -9,19 -8.5,22 C-6,21.5 -4.5,23.5 -2,22.6 C-0.5,24 1.5,24 2.6,22.6 C4.8,23.5 6.5,21.5 8.8,22 C9,19 6,16 3.4,14 C2.4,11 1.6,6 1.4,0 Z";
  return (
    <svg viewBox="0 0 280 310" className="h-auto w-full" style={{ overflow: "visible" }}>
      <g className="flora-sway" style={sway(230, 302, delay)}>
        <InkStem d="M232,302 C226,252 206,206 166,170 C140,148 106,128 70,104" w={7} color="#ddd4c3" />
        <InkStem d="M186,190 C196,160 210,140 230,122" w={3} color="#ddd4c3" />
        <PinnateLeaf x={212} y={140} angle={-74} len={72} />
        <PinnateLeaf x={196} y={210} angle={14} len={66} />
        <PinnateLeaf x={90} y={118} angle={-150} len={58} />
        {/* Panicle stalks */}
        <InkStem d="M128,150 C126,168 122,186 118,206 M128,150 C140,168 150,186 156,206 M128,150 C112,166 98,184 90,200" w={1.2} color="#7f9a5c" />
        {bells.map(([x, y, rot], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(1.25)`}>
            <Inked d={bell} fill={i % 3 ? "#8f7fd0" : "#a291de"} width={0.6} />
            <path d="M0,9 C0.3,13 0.4,17 0.2,21" stroke="#f3effc" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.75" />
            <path d="M-6.5,19.5 C-3,17.8 3,17.8 6.5,19.5" stroke="#c3b7f0" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.8" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Red hibiscus: a broad five-petalled bloom with a long stamen column, a bud and leaves. */
function Hibiscus({ delay = -3 }: SprigProps) {
  const petal = "M0,0 C-26,-8 -34,-40 -16,-52 C-6,-58 8,-57 16,-50 C32,-38 24,-8 0,0 Z";
  return (
    <svg viewBox="0 0 280 310" className="h-auto w-full">
      <g className="flora-sway" style={sway(150, 302, delay)}>
        <InkStem d="M150,302 C148,250 144,200 140,150 M146,214 C160,196 174,176 184,156" w={3} color="#7f9a5c" />
        <BroadLeaf x={147} y={246} angle={200} len={72} w={26} />
        <BroadLeaf x={145} y={206} angle={-24} len={66} w={24} />
        <BroadLeaf x={149} y={276} angle={-10} len={54} w={20} />
        {/* Bud */}
        <g transform="translate(184 156) rotate(28)">
          <Inked d="M0,0 C-7,-8 -7,-28 0,-36 C7,-28 7,-8 0,0 Z" fill="#e47a6b" />
          <Inked d="M-6,-2 L-4,-12 L0,-4 L4,-12 L6,-2 Z" fill="#8fa86a" width={0.7} />
        </g>
        {/* Bloom */}
        {[0, 72, 144, 216, 288].map((a, i) => (
          <g key={i} transform={`translate(140 120) rotate(${a})`}>
            <Inked d={petal} fill={i % 2 ? "#e85c49" : "#e1513f"} />
            <path d="M0,-4 L-9,-40 M0,-4 L0,-48 M0,-4 L10,-40 M0,-4 L-16,-30 M0,-4 L17,-30" stroke="#a8312a" strokeWidth="0.7" opacity="0.5" />
          </g>
        ))}
        <circle cx="140" cy="120" r="7" fill="#8f1f27" stroke={INK} strokeWidth="0.6" />
        <InkStem d="M140,120 C150,106 160,94 172,82" w={2} color="#f2a0a0" />
        {[[168, 80], [173, 77], [176, 82], [171, 86], [166, 84], [175, 87], [170, 74]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="1.7" fill="#f2c43a" stroke={INK} strokeWidth="0.4" />
        ))}
      </g>
    </svg>
  );
}

const SPRIGS: Record<FloraKind, (p: SprigProps) => React.JSX.Element> = {
  wattle: Wattle,
  waratah: Waratah,
  gum: FloweringGum,
  orchid: Orchid,
  jacaranda: Jacaranda,
  hibiscus: Hibiscus,
};
const GROUND = new Set<FloraKind>(["hibiscus"]);
// How far the sprig behind is turned anticlockwise from the main one. The orchid fans out wider so its spray clears.
const BACK_TURN: Partial<Record<FloraKind, number>> = { orchid: -44 };
const BASE_X: Record<FloraKind, number> = { wattle: 250, waratah: 140, gum: 260, orchid: 150, jacaranda: 230, hibiscus: 150 };
