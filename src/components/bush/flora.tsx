import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { GumBlossom, GumBud, GumLeaf, r1, seeded } from "./shared";

export type FloraKind = "wattle" | "waratah" | "gum";

/**
 * Australian bush flora sprigs for page headers (original illustrations).
 * Each sprig sways gently from the base of its stem; still for reduced motion.
 */
export function Flora({ kind, className }: { kind: FloraKind; className?: string }) {
  const Sprig = kind === "wattle" ? Wattle : kind === "waratah" ? Waratah : FloweringGum;
  // Where each sprig's stem starts, as a fraction of its width (from the viewBox drawings below).
  const base = kind === "wattle" ? 250 / 280 : kind === "waratah" ? 150 / 280 : 260 / 280;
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

/** Golden wattle: fluffy yellow balls along arching stems with narrow phyllodes. */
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
        {stems.map((s, i) => <path key={i} d={s.d} stroke="#6b5a3e" strokeWidth="2.6" fill="none" strokeLinecap="round" />)}
        <GumLeaf x={226} y={250} len={64} angle={205} fill="#6f9a6b" vein="#5a8257" />
        <GumLeaf x={236} y={206} len={58} angle={230} fill="#7fa978" vein="#5a8257" />
        <GumLeaf x={168} y={168} len={52} angle={200} fill="#6f9a6b" vein="#5a8257" />
        <GumLeaf x={238} y={170} len={56} angle={300} fill="#7fa978" vein="#5a8257" />
        <GumLeaf x={214} y={128} len={50} angle={250} fill="#6f9a6b" vein="#5a8257" />
        <GumLeaf x={132} y={148} len={46} angle={170} fill="#7fa978" vein="#5a8257" />
        {balls.map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill="#f2bd12" />
            <circle cx={r1(x - r * 0.3)} cy={r1(y - r * 0.3)} r={r1(r * 0.55)} fill="#ffe066" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Waratah: a crimson dome of tightly packed flowers ringed by large red bracts. */
function Waratah({ delay = -2 }: SprigProps) {
  // Dome florets in rows, smaller towards the top.
  const florets: [number, number, number][] = [];
  for (let row = 0; row < 7; row++) {
    const y = 120 - row * 11;
    const half = 44 - row * row * 0.9;
    const n = Math.max(2, Math.round(half / 6));
    for (let i = 0; i <= n; i++) florets.push([r1(140 - half + (i / n) * half * 2 + (row % 2) * 3), y, r1(6.4 - row * 0.4)]);
  }
  // Bracts fan out sideways and droop, like a collar under the dome (0deg points up).
  const bracts = [-128, -108, -88, -70, 70, 88, 108, 128, -150, 150];
  return (
    <svg viewBox="0 0 280 310" className="h-auto w-full">
      <g className="flora-sway" style={sway(150, 305, delay)}>
        <path d="M150,305 C148,250 144,200 140,150" stroke="#4f6b45" strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* Serrated leaves */}
        <path d="M146,262 l-34,-10 l4,-5 l-16,-6 l5,-4 l-16,-8 l6,-3 l-14,-10 C108,218 136,240 146,252 Z" fill="#4f7a52" />
        <path d="M147,238 l34,-14 l-4,-4 l16,-8 l-5,-4 l16,-9 l-6,-3 l14,-12 C190,192 160,214 147,228 Z" fill="#5d8a5c" />
        <path d="M150,292 l32,-8 l-3,-5 l15,-5 l-4,-4 l14,-8 C180,266 160,280 150,284 Z" fill="#4f7a52" />
        <path d="M149,280 l-28,-4 l3,-5 l-13,-3 l4,-4 l-12,-6 C120,256 140,270 149,274 Z" fill="#5d8a5c" />
        <g transform="translate(140 136) scale(1.3) translate(-140 -136)">
        {/* Ring of bracts */}
        {bracts.map((a, i) => (
          <path key={i} transform={`translate(140 128) rotate(${a})`} d="M0,0 C-12,-10 -10,-44 0,-60 C10,-44 12,-10 0,0 Z" fill={i % 2 ? "#e0304a" : "#c81d38"} />
        ))}
        {/* Dome */}
        <path d="M94,130 C94,70 186,70 186,130 Z" fill="#9c0f26" />
        {florets.map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill="#d81f3d" />
            <path d={`M${x},${r1(y - r)} q${r1(r * 0.6)},${r1(-r * 0.6)} ${r1(r * 1.1)},${r1(-r * 0.2)}`} stroke="#ff5a6a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          </g>
        ))}
        <path d="M100,132 C120,140 160,140 180,132" stroke="#7a0b1e" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

/** Red flowering gum: blossom clusters, pink buds and long gum leaves. */
function FloweringGum({ delay = -4 }: SprigProps) {
  return (
    <svg viewBox="0 0 280 310" className="h-auto w-full">
      <g className="flora-sway" style={sway(260, 300, delay)}>
        <path d="M260,300 C236,240 200,190 140,150 M206,204 C190,160 196,120 210,84 M140,150 C116,138 92,138 70,146" stroke="#7b5b45" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        <GumLeaf x={236} y={252} len={66} angle={190} />
        <GumLeaf x={220} y={226} len={60} angle={250} fill="#7fa98d" />
        <GumLeaf x={176} y={176} len={58} angle={130} />
        <GumLeaf x={200} y={140} len={54} angle={300} fill="#7fa98d" />
        <GumLeaf x={110} y={140} len={50} angle={150} fill="#5f8a70" />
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
