import type { CSSProperties } from "react";
import { PinnateLeaf } from "./flora";
import { INK, InkStem, Inked, r1, seeded } from "./shared";

// A small trumpet-shaped jacaranda flower, pointing down from (0,0). Also used for the drifting petals.
const BELL = "M-1.4,0 C-1.6,6 -2.4,11 -3.4,14 C-6,16 -9,19 -8.5,22 C-6,21.5 -4.5,23.5 -2,22.6 C-0.5,24 1.5,24 2.6,22.6 C4.8,23.5 6.5,21.5 8.8,22 C9,19 6,16 3.4,14 C2.4,11 1.6,6 1.4,0 Z";
const BELL_BOX = "-10 -1 20 26";
const SHADES = ["#8f7fd0", "#9d8cdb", "#8473c7", "#a99be3"];
const shade = (t: number) => SHADES[Math.min(SHADES.length - 1, Math.floor(t * SHADES.length))];

// The canopy is a few overlapping masses (cx, cy, rx, ry) in the tree's 400x700 drawing.
const MASSES: [number, number, number, number][] = [
  [190, 160, 150, 100],
  [330, 110, 110, 90],
  [90, 280, 90, 60],
  [370, 250, 60, 80],
  [250, 270, 90, 60],
];

function inMass(rand: () => number): [number, number] {
  const [cx, cy, rx, ry] = MASSES[Math.floor(rand() * MASSES.length)];
  const a = rand() * Math.PI * 2;
  const d = Math.sqrt(rand());
  return [cx + Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry];
}

/** The tree itself: a trunk rising from the bottom-right, forking into limbs under a canopy of blossom. */
function JacarandaTree() {
  const rand = seeded(42);
  // Soft washes of violet that build up the canopy's mass, painted off-register.
  const washes = Array.from({ length: 46 }, () => {
    const [x, y] = inMass(rand);
    return { x: r1(x), y: r1(y), r: r1(20 + rand() * 24), fill: shade(rand()) };
  });
  // Individual trumpet flowers sprinkled over the washes for detail.
  const bells = Array.from({ length: 150 }, () => {
    const [x, y] = inMass(rand);
    return { x: r1(x), y: r1(y), rot: Math.round((rand() - 0.5) * 70), fill: shade(rand()) };
  }).sort((p, q) => p.y - q.y);

  return (
    <svg viewBox="0 0 400 700" className="h-auto w-full" style={{ overflow: "visible" }}>
      <g className="branch-sway" style={{ transformOrigin: "400px 700px" }}>
        {/* Trunk and limbs */}
        <InkStem d="M430,720 C398,640 376,560 356,470" w={36} color="#6e5241" />
        <InkStem d="M358,476 C344,420 324,380 302,340" w={26} color="#6e5241" />
        <InkStem d="M306,348 C272,300 232,250 172,196" w={14} color="#6e5241" />
        <InkStem d="M312,350 C320,290 322,220 316,140" w={12} color="#6e5241" />
        <InkStem d="M302,360 C242,350 162,330 82,306" w={9} color="#6e5241" />
        <InkStem d="M176,200 C140,170 110,150 70,140 M316,146 C330,110 350,80 380,56 M230,250 C220,220 214,190 214,160 M120,320 C90,300 60,290 30,292" w={5} color="#6e5241" />
        <path d="M402,660 C392,620 384,580 376,540 M386,640 C378,610 372,580 366,550 M346,440 C338,412 326,388 314,368" stroke={INK} strokeWidth="0.8" opacity="0.45" fill="none" strokeLinecap="round" />

        {/* Canopy washes */}
        {washes.map((w, i) => <circle key={i} cx={w.x} cy={w.y} r={w.r} fill={w.fill} opacity="0.45" transform="translate(1.5 1.2)" />)}
        {/* Fern-like leaves peeking out at the edges */}
        <PinnateLeaf x={60} y={140} angle={-160} len={44} />
        <PinnateLeaf x={40} y={292} angle={170} len={40} />
        <PinnateLeaf x={214} y={70} angle={-100} len={40} />
        <PinnateLeaf x={380} y={56} angle={-60} len={38} />
        <PinnateLeaf x={130} y={330} angle={130} len={38} />
        <PinnateLeaf x={300} y={330} angle={110} len={36} />
        <PinnateLeaf x={150} y={90} angle={-130} len={34} />
        {/* Individual flowers */}
        {bells.map((b, i) => (
          <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.rot}) scale(0.5)`}>
            <Inked d={BELL} fill={b.fill} width={0.9} />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** A tiny trumpet flower as its own SVG, for petals in flight or on the ground. */
function Petal({ fill, className, style }: { fill: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox={BELL_BOX} className={className} style={style}>
      <path d={BELL} fill={fill} stroke={INK} strokeWidth="0.8" />
    </svg>
  );
}

/**
 * A jacaranda tree on the right fifth of the header — the trunk rising from the bottom corner, a canopy of
 * blossom across the top — with a few flowers carried off by the wind, fading as they drift across the page.
 * Sydney in spring. Place inside a `relative overflow-hidden` section. Purely decorative.
 */
export function JacarandaCanopy() {
  const rand = seeded(9);
  // Only a few, so they catch the eye without pulling it away from the page.
  const drifting = Array.from({ length: 7 }, (_, i) => ({
    right: r1(4 + rand() * 16),
    top: Math.round(70 + rand() * 200),
    dx: -Math.round(420 + rand() * 420),
    dy: Math.round(120 + rand() * 160),
    dur: r1(13 + rand() * 8),
    delay: r1(-i * 2.9 - rand() * 2),
    size: r1(6 + rand() * 3),
    fill: shade(rand()),
  }));

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden select-none xl:block">
      <div className="absolute bottom-0 right-0 w-[clamp(260px,21vw,420px)]">
        <JacarandaTree />
      </div>
      {drifting.map((p, i) => (
        <Petal
          key={i}
          fill={p.fill}
          className="petal-blow absolute"
          style={{
            right: `${p.right}%`, top: p.top, width: p.size,
            "--dx": `${p.dx}px`, "--dy": `${p.dy}px`,
            animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
