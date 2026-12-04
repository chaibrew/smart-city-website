import type { CSSProperties } from "react";
import { INK, r1, seeded } from "./shared";

// A small trumpet-shaped jacaranda flower, pointing down from (0,0). Also used for the drifting petals.
const BELL = "M-1.4,0 C-1.6,6 -2.4,11 -3.4,14 C-6,16 -9,19 -8.5,22 C-6,21.5 -4.5,23.5 -2,22.6 C-0.5,24 1.5,24 2.6,22.6 C4.8,23.5 6.5,21.5 8.8,22 C9,19 6,16 3.4,14 C2.4,11 1.6,6 1.4,0 Z";
const BELL_BOX = "-10 -1 20 26";
const SHADES = ["#8f7fd0", "#9d8cdb", "#8473c7", "#a99be3"];
const DEEP = ["#6f5fb3", "#7868bd", "#6656a6"];
const shade = (t: number) => SHADES[Math.min(SHADES.length - 1, Math.floor(t * SHADES.length))];

const BARK = "#6b5040";
type P = [number, number];

// The canopy is a few overlapping masses (cx, cy, rx, ry) in the tree's 400x700 drawing.
const MASSES: [number, number, number, number][] = [
  [200, 150, 160, 105],
  [335, 105, 105, 95],
  [85, 265, 85, 62],
  [360, 245, 62, 82],
  [255, 265, 95, 62],
];

/** How far inside the canopy a point is: below 1 is inside. */
function depth(x: number, y: number) {
  return Math.min(...MASSES.map(([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2));
}

/** Points scattered on a jittered grid through the canopy, with a ragged edge. */
function scatter(rand: () => number, step: number, keep: number, edge: number) {
  const out: P[] = [];
  for (let y = -10; y < 380; y += step * 0.85) {
    for (let x = -20; x < 440; x += step) {
      const px = x + (rand() - 0.5) * step * 0.9;
      const py = y + (rand() - 0.5) * step * 0.9;
      if (depth(px, py) < edge + (rand() - 0.5) * 0.35 && rand() < keep) out.push([r1(px), r1(py)]);
    }
  }
  return out;
}

// --- Branches as tapered, filled shapes -------------------------------------------------------

function bez(p: P[], t: number): P {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return [a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0], a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1]];
}
function normal(p: P[], t: number): P {
  const u = 1 - t;
  const dx = 3 * u * u * (p[1][0] - p[0][0]) + 6 * u * t * (p[2][0] - p[1][0]) + 3 * t * t * (p[3][0] - p[2][0]);
  const dy = 3 * u * u * (p[1][1] - p[0][1]) + 6 * u * t * (p[2][1] - p[1][1]) + 3 * t * t * (p[3][1] - p[2][1]);
  const l = Math.hypot(dx, dy) || 1;
  return [-dy / l, dx / l];
}

type Limb = { p: P[]; w0: number; w1: number; flare?: number; seed: number };

/** Half-width of a limb at t, tapering, flaring at the base and slightly knobbly. */
function halfWidth(l: Limb, t: number, wob: number) {
  const flare = l.flare ? 1 + Math.max(0, 0.18 - t) * l.flare : 1;
  return ((l.w0 + (l.w1 - l.w0) * t) / 2) * flare * (1 + wob);
}

/** Outline of a band along the limb: centred at `off` (−1 left edge … 1 right edge), `frac` of its width. */
function band(l: Limb, off = 0, frac = 1, from = 0, to = 1) {
  const rand = seeded(l.seed);
  const n = 22;
  const left: P[] = [], right: P[] = [];
  for (let i = 0; i <= n; i++) {
    const t = from + ((to - from) * i) / n;
    const [x, y] = bez(l.p, t);
    const [nx, ny] = normal(l.p, t);
    const hw = halfWidth(l, t, (rand() - 0.5) * 0.12);
    const c = off * hw, h = frac * hw;
    left.push([x + nx * (c - h), y + ny * (c - h)]);
    right.push([x + nx * (c + h), y + ny * (c + h)]);
  }
  const f = (q: P) => `${r1(q[0])},${r1(q[1])}`;
  const tip = bez(l.p, Math.min(1, to + 0.02));
  return `M${left.map(f).join(" L")} Q${f(tip)} ${right.reverse().map(f).join(" L")} Z`;
}

/** Bark fissures: broken lines running along the limb at a few offsets. */
function fissures(l: Limb) {
  const rand = seeded(l.seed + 7);
  const lines: string[] = [];
  const count = Math.max(2, Math.round(l.w0 / 6));
  for (let k = 0; k < count; k++) {
    const off = -0.75 + (1.5 * (k + 0.5)) / count + (rand() - 0.5) * 0.15;
    let t = rand() * 0.15;
    while (t < 0.9) {
      const len = 0.08 + rand() * 0.18;
      const pts: string[] = [];
      for (let s = 0; s <= 4; s++) {
        const tt = Math.min(0.97, t + (len * s) / 4);
        const [x, y] = bez(l.p, tt);
        const [nx, ny] = normal(l.p, tt);
        const hw = halfWidth(l, tt, 0) * (off + (rand() - 0.5) * 0.12);
        pts.push(`${r1(x + nx * hw)},${r1(y + ny * hw)}`);
      }
      lines.push(`M${pts.join(" L")}`);
      t += len + 0.04 + rand() * 0.1;
    }
  }
  return lines.join(" ");
}

const LIMBS: Limb[] = [
  // Trunk: a gentle arc from the fork down and out past the right edge of the page
  { p: [[560, 660], [470, 620], [390, 560], [350, 458]], w0: 56, w1: 30, seed: 1 },
  // Main limbs
  { p: [[364, 492], [348, 452], [270, 368], [150, 306]], w0: 22, w1: 8, seed: 2 },
  { p: [[360, 490], [346, 446], [342, 302], [318, 188]], w0: 22, w1: 9, seed: 3 },
  { p: [[356, 480], [338, 436], [262, 300], [222, 170]], w0: 15, w1: 6, seed: 4 },
  { p: [[350, 340], [372, 294], [392, 262], [414, 230]], w0: 11, w1: 4, seed: 5 },
  // Twigs reaching into the canopy
  { p: [[156, 308], [112, 284], [72, 254], [28, 232]], w0: 8, w1: 2.6, seed: 6 },
  { p: [[252, 362], [232, 322], [202, 282], [168, 240]], w0: 9, w1: 3, seed: 7 },
  { p: [[320, 194], [310, 142], [330, 100], [362, 58]], w0: 9, w1: 3, seed: 8 },
  { p: [[224, 176], [202, 140], [170, 110], [128, 90]], w0: 6.5, w1: 2.4, seed: 9 },
  { p: [[330, 250], [298, 220], [270, 180], [262, 120]], w0: 7, w1: 2.4, seed: 10 },
  { p: [[200, 290], [160, 250], [130, 200], [110, 160]], w0: 6, w1: 2.2, seed: 11 },
];

// The three main limbs grow out of the trunk: their shading starts above the fork so no seams show.
const FORK = new Set([1, 2, 3]);

/** A burl where the trunk forks, and a healed knot lower down. */
const KNOTS: [number, number, number, number, number][] = [
  [436, 582, 6, 9, 120],
  [378, 514, 4, 6.5, 159],
];

function Branches() {
  return (
    <g>
      {/* Ink outlines first, so each limb's fill covers the seams where it meets another */}
      <g fill="none" stroke={INK} strokeWidth="2.4" strokeLinejoin="round">
        {LIMBS.map((l, i) => <path key={i} d={band(l)} />)}
      </g>
      {/* The fork limbs go under the trunk, so the trunk covers their bases and they grow out of it */}
      <g fill={BARK}>
        {[1, 2, 3, 0, ...LIMBS.map((_, i) => i).slice(4)].map((i) => <path key={i} d={band(LIMBS[i])} />)}
      </g>
      {/* Shadow down the right side, light catching the left */}
      <g fill="#3f2d23" opacity="0.55">
        {LIMBS.map((l, i) => <path key={i} d={band(l, 0.55, 0.42, FORK.has(i) ? 0.14 : 0.02, i === 0 ? 0.9 : 0.96)} />)}
      </g>
      <g fill="#a68a70" opacity="0.5">
        {LIMBS.map((l, i) => <path key={i} d={band(l, -0.6, 0.22, FORK.has(i) ? 0.16 : 0.04, i === 0 ? 0.88 : 0.9)} />)}
      </g>
      <path d={LIMBS.map(fissures).join(" ")} stroke={INK} strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.5" />
      {KNOTS.map(([x, y, rx, ry, rot], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <ellipse rx={rx} ry={ry} fill="#4a362b" stroke={INK} strokeWidth="0.8" />
          <ellipse rx={rx * 0.45} ry={ry * 0.5} fill="none" stroke={INK} strokeWidth="0.6" opacity="0.7" />
        </g>
      ))}
    </g>
  );
}

// --- Foliage and flowers ----------------------------------------------------------------------

/** A bipinnate, fern-like jacaranda frond along +x: a rachis with pinnae of tiny leaflets. */
function frondPaths(len: number, seed: number) {
  const rand = seeded(seed);
  const leaflets: string[] = [];
  const stalks: string[] = [`M0,0 Q${r1(len / 2)},${r1(-len * 0.06)} ${len},0`];
  const pairs = 7;
  for (let i = 0; i < pairs; i++) {
    const t = (i + 0.8) / (pairs + 0.6);
    const bx = r1(t * len), by = r1(-Math.sin(t * Math.PI) * len * 0.05);
    const pl = len * 0.3 * (1 - t * 0.55);
    for (const side of [-1, 1]) {
      const a = (side * (48 + rand() * 10) * Math.PI) / 180;
      const ex = r1(bx + Math.cos(a) * pl), ey = r1(by + Math.sin(a) * pl);
      stalks.push(`M${bx},${by} L${ex},${ey}`);
      // Leaflets in pairs along each pinna
      const n = 6;
      for (let j = 1; j <= n; j++) {
        const s = j / (n + 0.4);
        const lx = bx + Math.cos(a) * pl * s, ly = by + Math.sin(a) * pl * s;
        for (const ls of [-1, 1]) {
          const la = a + (ls * 65 * Math.PI) / 180;
          const ll = 3.4 * (1 - s * 0.35);
          const tx = r1(lx + Math.cos(la) * ll), ty = r1(ly + Math.sin(la) * ll);
          const mx = (lx + tx) / 2, my = (ly + ty) / 2;
          const ox = -Math.sin(la) * 1.1, oy = Math.cos(la) * 1.1;
          leaflets.push(`M${r1(lx)},${r1(ly)} Q${r1(mx + ox)},${r1(my + oy)} ${tx},${ty} Q${r1(mx - ox)},${r1(my - oy)} ${r1(lx)},${r1(ly)}Z`);
        }
      }
    }
  }
  return { leaflets: leaflets.join(" "), stalks: stalks.join(" ") };
}

/** A drooping panicle of bells hanging from (0,0); returns bell placements and a few stalks. */
function panicle(seed: number, n: number) {
  const rand = seeded(seed);
  const bells = Array.from({ length: n }, () => {
    const a = (rand() - 0.5) * 2.3;
    const r = 3 + Math.sqrt(rand()) * 17;
    return { x: r1(Math.sin(a) * r), y: r1(Math.cos(a) * r * 1.15 - 2), rot: Math.round((-a * 180) / Math.PI + (rand() - 0.5) * 30), k: Math.floor(rand() * 4) };
  }).sort((p, q) => p.y - q.y);
  const stalks = bells.filter((_, i) => i % 3 === 0).map((b) => `M0,-2 Q${r1(b.x * 0.3)},${r1(b.y * 0.5)} ${b.x},${b.y}`).join(" ");
  return { bells, stalks };
}

/** Reusable pieces in <defs>, so hundreds of flowers cost a short <use> each. */
function Defs() {
  const fronds = [frondPaths(46, 3), frondPaths(38, 5)];
  const clusters = [panicle(11, 15), panicle(12, 13), panicle(13, 17), panicle(14, 12)];
  return (
    <defs>
      {SHADES.map((c, i) => (
        <g key={i} id={`jb${i}`}>
          <path d={BELL} fill={c} transform="translate(1.3 1)" />
          <path d={BELL} fill="none" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
          <path d="M-5.6,19.6 C-2.6,18 2.6,18 5.6,19.6" stroke="#cfc4f4" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.8" />
        </g>
      ))}
      {DEEP.map((c, i) => (
        <g key={i} id={`jd${i}`}>
          <path d={BELL} fill={c} transform="translate(1.3 1)" />
          <path d={BELL} fill="none" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" opacity="0.8" />
        </g>
      ))}
      {clusters.map((c, i) => (
        <g key={i}>
          <g id={`jc${i}`}>
            <path d={c.stalks} stroke="#7f8a56" strokeWidth="0.9" fill="none" />
            {c.bells.map((b, j) => <use key={j} href={`#jb${b.k}`} transform={`translate(${b.x} ${b.y}) rotate(${b.rot}) scale(0.48)`} />)}
          </g>
          <g id={`jk${i}`}>
            {c.bells.map((b, j) => <use key={j} href={`#jd${b.k % 3}`} transform={`translate(${b.x} ${b.y}) rotate(${b.rot}) scale(0.48)`} />)}
          </g>
        </g>
      ))}
      {fronds.map((f, i) => (
        <g key={i}>
          <g id={`jf${i}`}>
            <path d={f.stalks} stroke={INK} strokeWidth="0.6" fill="none" />
            <path d={f.leaflets} fill={i ? "#6a9e57" : "#78ab62"} transform="translate(0.8 0.6)" />
            <path d={f.leaflets} fill="none" stroke={INK} strokeWidth="0.35" />
          </g>
          <g id={`jg${i}`}>
            <path d={f.stalks} stroke="#3b5232" strokeWidth="0.6" fill="none" />
            <path d={f.leaflets} fill="#4d7a44" />
            <path d={f.leaflets} fill="none" stroke={INK} strokeWidth="0.3" opacity="0.6" />
          </g>
        </g>
      ))}
    </defs>
  );
}

/** Lay out the canopy: a deep back layer behind the limbs and a bright front layer over them. */
function canopy() {
  const rand = seeded(42);
  const place = (pts: P[], kinds: string[], fronds: string[], frondShare: number, scale: [number, number]) =>
    pts.map(([x, y]) => {
      const isFrond = rand() < frondShare;
      const id = isFrond ? fronds[Math.floor(rand() * fronds.length)] : kinds[Math.floor(rand() * kinds.length)];
      // Fronds splay outward from the canopy's centre; panicles hang, leaning a little with the wind.
      const rot = isFrond ? Math.round((Math.atan2(y - 200, x - 260) * 180) / Math.PI + (rand() - 0.5) * 70) : Math.round((rand() - 0.6) * 40);
      const s = r1(scale[0] + rand() * (scale[1] - scale[0]));
      return { id, t: `translate(${x} ${y}) rotate(${rot}) scale(${s})` };
    });
  const back = place(scatter(rand, 26, 0.95, 1.05), ["jk0", "jk1", "jk2", "jk3"], ["jg0", "jg1"], 0.42, [1, 1.25]);
  const front = place(scatter(rand, 25, 0.8, 0.92), ["jc0", "jc1", "jc2", "jc3"], ["jf0", "jf1"], 0.3, [0.9, 1.15]);
  // Light falls from the upper left: draw the front layer from the top down so lower sprays overlap.
  front.sort((a, b) => Number(a.t.split(" ")[1].replace(")", "")) - Number(b.t.split(" ")[1].replace(")", "")));
  return { back, front };
}

/** The tree itself: a trunk rising from the bottom-right, forking into limbs under a dense canopy of blossom. */
function JacarandaTree() {
  const { back, front } = canopy();
  return (
    <svg viewBox="-10 -10 480 570" preserveAspectRatio="xMaxYMin meet" className="h-full w-auto" style={{ overflow: "visible" }}>
      <Defs />
      <g className="branch-sway" style={{ transformOrigin: "400px 700px" }}>
        <g>{back.map((u, i) => <use key={i} href={`#${u.id}`} transform={u.t} />)}</g>
        <Branches />
        <g>{front.map((u, i) => <use key={i} href={`#${u.id}`} transform={u.t} />)}</g>
      </g>
    </svg>
  );
}

/** A tiny trumpet flower as its own SVG, for petals in flight. */
function Petal({ fill, className, style }: { fill: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox={BELL_BOX} className={className} style={style}>
      <path d={BELL} fill={fill} stroke={INK} strokeWidth="0.8" />
    </svg>
  );
}

/**
 * A jacaranda tree on the right fifth of the header — the trunk rising from the bottom corner, a dense canopy of
 * blossom and fern-like leaves across the top — with a few flowers carried off by the wind, fading as they drift.
 * Sydney in spring. Place inside a `relative overflow-hidden` section. Purely decorative.
 */
export function JacarandaCanopy() {
  const rand = seeded(9);
  // Only a few, so they catch the eye without pulling it away from the page.
  const drifting = Array.from({ length: 7 }, (_, i) => ({
    right: r1(4 + rand() * 16),
    top: Math.round(150 + rand() * 170),
    dx: -Math.round(420 + rand() * 420),
    dy: Math.round(120 + rand() * 160),
    dur: r1(13 + rand() * 8),
    delay: r1(-i * 2.9 - rand() * 2),
    size: r1(6 + rand() * 3),
    fill: shade(rand()),
  }));

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden select-none xl:block">
      <div className="absolute bottom-0 right-0 top-28">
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
