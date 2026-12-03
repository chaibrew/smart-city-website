import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { GumBlossom, GumBud, GumLeaf, INK, InkStem, Inked, r1, seeded } from "./shared";

export type FloraKind = "wattle" | "waratah" | "gum";

/**
 * Australian bush flora sprigs for page headers (original illustrations).
 * Each sprig sways gently from the base of its stem; still for reduced motion.
 */
export function Flora({ kind, className }: { kind: FloraKind; className?: string }) {
  const Sprig = kind === "wattle" ? Wattle : kind === "waratah" ? Waratah : FloweringGum;
  // Where each sprig's stem starts, as a fraction of its width (from the viewBox drawings below).
  const base = kind === "wattle" ? 250 / 280 : kind === "waratah" ? 140 / 280 : 260 / 280;
  return (
    <div aria-hidden className={cn("pointer-events-none relative select-none", className)}>
      {/* The main sprig, plus a smaller one sharing the same stem base and fanned out to the left: a little bunch */}
      <div className="ml-auto w-[78%]">
        <Sprig />
      </div>
      <div
        className="absolute bottom-0 w-[60%] opacity-95"
        style={{ right: `${(1 - base) * 18}%`, transform: "rotate(-34deg)", transformOrigin: `${base * 100}% 97%` }}
      >
        <Sprig seed={13} delay={-3} />
      </div>
    </div>
  );
}

type SprigProps = { seed?: number; delay?: number };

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
