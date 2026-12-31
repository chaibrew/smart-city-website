import type { CSSProperties } from "react";
import { r1, seeded } from "./shared";

// A small trumpet-shaped jacaranda flower, pointing down from (0,0). Also used for the drifting petals.
const BELL = "M-1.4,0 C-1.6,6 -2.4,11 -3.4,14 C-6,16 -9,19 -8.5,22 C-6,21.5 -4.5,23.5 -2,22.6 C-0.5,24 1.5,24 2.6,22.6 C4.8,23.5 6.5,21.5 8.8,22 C9,19 6,16 3.4,14 C2.4,11 1.6,6 1.4,0 Z";
const BELL_BOX = "-10 -1 20 26";
const BELL_INK = "#3a2f63";
const SHADES = ["#8f7fd0", "#9d8cdb", "#8473c7", "#a99be3"];
const DEEP = ["#55479a", "#5d4fa3", "#4d408f"];
// Light falls from above: pale lilac on top of each clump, the usual purples through the middle, deep violet underneath.
const TONES = {
  l: ["#b0a3ec", "#b9adf1", "#a698e6", "#c0b5f4"],
  m: SHADES,
  s: ["#6d5eb4", "#6354a9", "#7566bb", "#6758ad"],
  // The undersides of the sheets of blossom, in deep shadow
  x: ["#55489c", "#4e4193", "#5b4ea3", "#514596"],
  // Clumps further back: softer and a little bluer, as if seen through more air
  f: ["#8782c6", "#918dcf", "#7d78bc", "#9893d3"],
} as const;
type Tone = keyof typeof TONES;
const shade = (t: number) => SHADES[Math.min(SHADES.length - 1, Math.floor(t * SHADES.length))];

// Dark grey-brown, nearly a silhouette against the blossom, as jacaranda wood reads in full flower
const BARK = "#3d3430";
// Outline of the wood: the page ink in light mode, but a dark brown in dark mode, where the pale ink would rim every
// limb and twig in white
const BARK_INK = "var(--bark-ink)";
type P = [number, number];

// The canopy is separate clumps of blossom (cx, cy, rx, ry) at the ends of the limbs, with sky between them:
// a wide umbrella with a fairly flat top, drooping at the outer left and off the right edge.
const MASSES: [number, number, number, number][] = [
  [70, 220, 64, 50],
  [172, 180, 80, 56],
  // Three gentle domes across the top, dipping between them
  [284, 88, 86, 66],
  [408, 86, 80, 52],
  [538, 58, 88, 60],
  [622, 166, 62, 64],
  [122, 288, 44, 34],
  // The lower tier, on the branch that forks off low down
  [352, 314, 70, 42],
  [436, 384, 44, 28],
];

// The middle dome and the clump off the right edge sit further back, behind the limbs.
const FAR = new Set([3, 5]);

// How heavily each clump flowers: the main crown is thick with blossom; the outer tip, the drooping clump and the
// lower tier are younger growth, smaller and looser.
const VIGOR = [0.7, 0.9, 1, 1, 1, 0.85, 0.6, 0.75, 0.65];

const massDepth = ([cx, cy, rx, ry]: (typeof MASSES)[number], x: number, y: number) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;

/**
 * Each clump is really a few smaller puffs of blossom (x, y, r, clump index) at different twig ends, mostly around its
 * top and outer shell, so its outline is lumpy and there is thinner blossom and a little sky between the puffs.
 */
const PUFFS: [number, number, number, number][] = (() => {
  const rand = seeded(77);
  const out: [number, number, number, number][] = [];
  MASSES.forEach(([cx, cy, rx, ry], i) => {
    const v = VIGOR[i];
    // Jacaranda blossom grows in loose, roughly level layers, each a row of small puffs, the lower layers stepping
    // out a little past the ones above. A puff missing here and there leaves a hole through the sheet.
    const tiers = ry > 55 ? 3 : 2;
    for (let j = 0; j < tiers; j++) {
      const ty = cy - ry * 0.5 + (ry * 1.05 * j) / Math.max(1, tiers - 1) * (tiers > 2 ? 1 : 0.85);
      const span = rx * (0.62 + j * 0.12 + (rand() - 0.5) * 0.15);
      const n = Math.max(2, Math.round((span / 17) * v));
      for (let k = 0; k < n; k++) {
        if (n > 2 && rand() < 0.16) continue;
        const x = cx - span + (2 * span * (k + 0.5)) / n + (rand() - 0.5) * 12;
        const y = ty + (rand() - 0.5) * ry * 0.22 + Math.abs(x - cx) / rx * ry * 0.18;
        const r = ((rx + ry) / 2) * (0.27 + rand() * 0.1) * (0.8 + v * 0.2);
        out.push([r1(x), r1(y), r1(r), i]);
      }
    }
  });
  return out;
})();

/** Gaps right through the blossom, a couple per big clump, where twigs and sky show. */
const HOLES: [number, number, number][] = (() => {
  const rand = seeded(91);
  const out: [number, number, number][] = [];
  MASSES.forEach(([cx, cy, rx, ry], i) => {
    const n = rx > 70 ? 2 : rx > 55 ? 1 : 0;
    for (let k = 0; k < n; k++) {
      const a = rand() * Math.PI * 2;
      out.push([r1(cx + Math.cos(a) * rx * (0.25 + rand() * 0.3)), r1(cy + Math.sin(a) * ry * 0.3), r1(((rx + ry) / 2) * (0.11 + rand() * 0.06))]);
    }
    void i;
  });
  return out;
})();
const inHole = (x: number, y: number) => HOLES.some(([hx, hy, r]) => (x - hx) ** 2 + ((y - hy) * 1.4) ** 2 < r * r);

/** How far inside the blossom a point is: below 1 is inside a puff. */
function depth(x: number, y: number) {
  return Math.min(...PUFFS.map(([px, py, r]) => ((x - px) ** 2 + (y - py) ** 2) / r ** 2));
}

/** The clump a point belongs to. */
function clumpOf(x: number, y: number) {
  return MASSES.reduce((best, m) => (massDepth(m, x, y) < massDepth(best, x, y) ? m : best));
}

/** Points scattered on a jittered grid through the canopy, with a ragged edge. */
function scatter(rand: () => number, step: number, keep: number, edge: number) {
  const out: P[] = [];
  for (let y = -20; y < 420; y += step * 0.85) {
    for (let x = -20; x < 700; x += step) {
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

/**
 * Jacaranda limbs don't curve smoothly: they run a little way, turn at an elbow, run on, turn back. So each limb's
 * centre line is pushed sideways by a triangle wave, zero at both ends so the joins at the forks stay put.
 */
function zig(l: Limb, t: number) {
  const k = 2 + (l.seed % 2);
  const ph = ((l.seed * 0.37) % 1) * 2;
  const w = ((t * k + ph) % 2) - 1;
  const tri = 1 - 2 * Math.abs(w);
  const len = Math.hypot(l.p[3][0] - l.p[0][0], l.p[3][1] - l.p[0][1]);
  return tri * Math.sin(Math.PI * t) * Math.min(7, len * 0.045);
}

/** A point on the limb's (zig-zagging) centre line. */
function centre(l: Limb, t: number): P {
  const [x, y] = bez(l.p, t);
  const [nx, ny] = normal(l.p, t);
  const z = zig(l, t);
  return [x + nx * z, y + ny * z];
}

/** `d` is how many forks out from the main limb this one grows (0 is the main limb itself). */
type Limb = { p: P[]; w0: number; w1: number; d: number; flare?: number; seed: number };

/** Half-width of a limb at t, tapering, flaring at the base and slightly knobbly. */
function halfWidth(l: Limb, t: number, wob: number) {
  const flare = l.flare ? 1 + Math.max(0, 0.18 - t) * l.flare : 1;
  return ((l.w0 + (l.w1 - l.w0) * t) / 2) * flare * (1 + wob);
}

/** Outline of a band along the limb: centred at `off` (−1 left edge … 1 right edge), `frac` of its width. */
function band(l: Limb, off = 0, frac = 1, from = 0, to = 1) {
  const rand = seeded(l.seed);
  const n = 36;
  const left: P[] = [], right: P[] = [];
  for (let i = 0; i <= n; i++) {
    const t = from + ((to - from) * i) / n;
    const [x, y] = centre(l, t);
    const [nx, ny] = normal(l.p, t);
    const hw = halfWidth(l, t, (rand() - 0.5) * 0.12);
    const c = off * hw, h = frac * hw;
    left.push([x + nx * (c - h), y + ny * (c - h)]);
    right.push([x + nx * (c + h), y + ny * (c + h)]);
  }
  const f = (q: P) => `${r1(q[0])},${r1(q[1])}`;
  const tip = centre(l, Math.min(1, to + 0.02));
  return `M${left.map(f).join(" L")} Q${f(tip)} ${right.reverse().map(f).join(" L")} Z`;
}

/** Which edge of a limb faces the light (up, and a little to the left): 1 or -1 along its normal. */
function litSide(l: Limb) {
  const [nx, ny] = normal(l.p, 0.5);
  return -0.45 * nx - ny > 0 ? 1 : -1;
}

/**
 * A strip of light or shade along one edge of a limb (`side`), `depth` of the half-width deep. It thins away to
 * nothing at both ends, so it fades out before a fork instead of stopping in a square block.
 */
function strip(l: Limb, side: number, depth: number, from: number, to: number) {
  const n = 36;
  const outer: P[] = [], inner: P[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, t = from + (to - from) * u;
    const [x, y] = centre(l, t);
    const [nx, ny] = normal(l.p, t);
    const hw = halfWidth(l, t, 0) * side;
    const e = Math.min(1, u / 0.3, (1 - u) / 0.3);
    const a = 0.92 * hw, b = (0.92 - depth * e * e * (3 - 2 * e)) * hw;
    outer.push([x + nx * a, y + ny * a]);
    inner.push([x + nx * b, y + ny * b]);
  }
  const f = (q: P) => `${r1(q[0])},${r1(q[1])}`;
  return `M${outer.map(f).join(" L")} L${inner.reverse().map(f).join(" L")} Z`;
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
        const [x, y] = centre(l, tt);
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
  // The main limb: a thick bough coming in from a tree that stands just off the right edge of the page
  { p: [[722, 404], [680, 390], [636, 370], [602, 342]], w0: 44.2, w1: 27, d: 0, seed: 1 },
  // Soon after it enters, it forks: an upper bough rising to the flat top of the canopy …
  { p: [[616, 353], [572, 320], [524, 290], [486, 244]], w0: 30, w1: 23.4, d: 1, seed: 13 },
  // … and a lower branch reaching out to the left under it, carrying its own, lower clumps of blossom
  // (its base starts well inside the main limb, so it peels away from the underside with no corner showing)
  { p: [[652, 377], [612, 382], [532, 392], [466, 372]], w0: 24, w1: 14.3, d: 1, seed: 14 },
  // (sagging first, then kinking back up towards the light)
  { p: [[470, 374], [440, 354], [400, 334], [362, 320]], w0: 14.3, w1: 7.8, d: 2, seed: 18 },
  // The upper bough forks unevenly: one long limb reaching far out to the left, almost level …
  { p: [[506, 266], [452, 248], [396, 244], [338, 256]], w0: 18.2, w1: 12.3, d: 2, seed: 2 },
  // (it dips, then changes its mind and heads up and out again, the way jacaranda limbs zig-zag)
  { p: [[342, 256], [300, 244], [236, 234], [160, 206]], w0: 12.3, w1: 7.2, d: 3, seed: 17 },
  // … the bough carrying on upward, bending back to the left …
  { p: [[488, 252], [474, 196], [446, 152], [424, 104]], w0: 22.1, w1: 9.8, d: 2, seed: 3 },
  // … and a steeper limb rising to the right
  { p: [[566, 322], [574, 276], [588, 226], [606, 170]], w0: 13, w1: 4.5, d: 2, seed: 4 },
  // The upright bough splits again, left and right, under the flat top of the canopy
  { p: [[428, 114], [400, 90], [352, 78], [300, 62]], w0: 8.5, w1: 3.2, d: 3, seed: 5 },
  { p: [[430, 116], [446, 84], [476, 58], [514, 42]], w0: 8.5, w1: 3.2, d: 3, seed: 6 },
  // Off the long limb: one rising, one drooping, and its tip sagging under the weight of the flowers
  { p: [[340, 252], [326, 214], [302, 172], [262, 140]], w0: 8.5, w1: 2.6, d: 3, seed: 7 },
  { p: [[216, 226], [196, 248], [162, 266], [124, 276]], w0: 5.9, w1: 2, d: 4, seed: 8 },
  { p: [[166, 208], [128, 196], [92, 200], [54, 222]], w0: 7.2, w1: 2, d: 4, seed: 9 },
  // Off the lower branch: a twig hanging down, and one lifting into the clump at its end
  { p: [[468, 380], [458, 392], [442, 398], [426, 396]], w0: 5.9, w1: 2, d: 2, seed: 15 },
  { p: [[420, 346], [404, 326], [382, 308], [352, 296]], w0: 5.9, w1: 2, d: 3, seed: 16 },
  // Twigs
  { p: [[358, 80], [340, 62], [318, 50], [290, 46]], w0: 3.9, w1: 1.6, d: 4, seed: 10 },
  { p: [[596, 202], [572, 170], [556, 130], [548, 92]], w0: 5.2, w1: 2, d: 3, seed: 11 },
  { p: [[452, 162], [420, 156], [384, 146], [350, 126]], w0: 5.2, w1: 2, d: 3, seed: 12 },
];

// Fill the outermost limbs first, so each limb covers the bases of those growing out of it and they blend in.
const FILL_ORDER = LIMBS.map((_, i) => i).sort((a, b) => LIMBS[b].d - LIMBS[a].d);

/** A burl on the bough, and a healed knot on the upper bough. */
const KNOTS: [number, number, number, number, number][] = [
  [666, 384, 5, 7.5, 108],
  [512, 286, 3.2, 5, 140],
];

function Branches() {
  return (
    <g>
      {/* Ink outlines first, so each limb's fill covers the seams where it meets another */}
      <g fill="none" stroke={BARK_INK} strokeWidth="2.4" strokeLinejoin="round">
        {LIMBS.map((l, i) => <path key={i} d={band(l)} />)}
      </g>
      {/* The fork limbs go under the trunk, so the trunk covers their bases and they grow out of it. Each limb is lit
          from above, like the blossom: light along its upper edge, shade underneath */}
      {FILL_ORDER.map((i) => {
        const l = LIMBS[i], lit = litSide(l);
        return (
          <g key={i}>
            <path d={band(l)} fill={BARK} />
            <path d={strip(l, -lit, 0.85, 0, 1)} fill="#211a17" opacity="0.6" />
            <path d={strip(l, lit, 0.45, 0.02, 0.98)} fill="#6a5e57" opacity="0.45" />
          </g>
        );
      })}
      <path d={LIMBS.map(fissures).join(" ")} stroke={BARK_INK} strokeWidth="0.6" fill="none" strokeLinecap="round" opacity="0.35" />
      {KNOTS.map(([x, y, rx, ry, rot], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <ellipse rx={rx} ry={ry} fill="#2c2420" stroke={BARK_INK} strokeWidth="0.8" />
          <ellipse rx={rx * 0.45} ry={ry * 0.5} fill="none" stroke={BARK_INK} strokeWidth="0.6" opacity="0.7" />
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
    const pl = len * 0.42 * (1 - t * 0.6);
    for (const side of [-1, 1]) {
      const a = (side * (48 + rand() * 10) * Math.PI) / 180;
      const ex = r1(bx + Math.cos(a) * pl), ey = r1(by + Math.sin(a) * pl);
      stalks.push(`M${bx},${by} L${ex},${ey}`);
      // Leaflets in pairs along each pinna
      const n = 8;
      for (let j = 1; j <= n; j++) {
        const s = j / (n + 0.4);
        const lx = bx + Math.cos(a) * pl * s, ly = by + Math.sin(a) * pl * s;
        for (const ls of [-1, 1]) {
          const la = a + (ls * 65 * Math.PI) / 180;
          const ll = 3.2 * (1 - s * 0.35);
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

/**
 * A panicle: a short stem hanging from (0,0) with flowers on little stalks all along it, alternating sides — widest
 * near the top and narrowing to a few small flowers at the tip, like a loose cone. Returns the flowers and stalks.
 */
function panicle(seed: number, n: number) {
  const rand = seeded(seed);
  const len = 15 + rand() * 5;
  const lean = (rand() - 0.5) * 5;
  const at = (s: number): P => [lean * s * s, s * len];
  const bells = Array.from({ length: n }, (_, i) => {
    const s = 0.08 + (0.92 * i) / (n - 1);
    const side = i % 2 ? 1 : -1;
    const [sx, sy] = at(s);
    const reach = (1 - s) * 6 + 1.5 + rand() * 1.5;
    return {
      x: r1(sx + side * reach),
      y: r1(sy + rand() * 2),
      // Flowers hang down and out to their side, the lower ones more nearly straight down
      rot: Math.round(-side * (25 + (1 - s) * 35 + (rand() - 0.5) * 16)),
      sc: r1(0.5 - s * 0.14),
      sx: r1(sx),
      sy: r1(sy),
      k: Math.floor(rand() * 4),
    };
  });
  const [ex, ey] = at(1);
  const stalks = `M0,-2 Q${r1(lean * 0.3)},${r1(len / 2)} ${r1(ex)},${r1(ey)} ` + bells.map((b) => `M${b.sx},${b.sy} L${b.x},${b.y}`).join(" ");
  return { bells, stalks };
}

/** Reusable pieces in <defs>, so hundreds of flowers cost a short <use> each. */
function Defs() {
  const clusters = [panicle(11, 15), panicle(12, 13), panicle(13, 17), panicle(14, 12)];
  const fronds = [frondPaths(42, 3), frondPaths(34, 5)];
  return (
    <defs>
      {(Object.keys(TONES) as Tone[]).map((tone) =>
        TONES[tone].map((c, i) => (
          <g key={tone + i} id={`jb${tone}${i}`}>
            <path d={BELL} fill={c} transform="translate(1.3 1)" />
            {/* Outlined in deep violet, not the page ink: in dark mode the pale ink rims every small flower and
                washes the whole tree out */}
            <path d={BELL} fill="none" stroke={BELL_INK} strokeWidth="0.9" strokeLinejoin="round" />
            <path d="M-5.6,19.6 C-2.6,18 2.6,18 5.6,19.6" stroke={tone === "s" || tone === "x" ? "#a99be3" : "#d6ccf8"} strokeWidth="1.4" fill="none" strokeLinecap="round" opacity={tone === "x" ? 0.25 : tone === "s" ? 0.4 : tone === "l" ? 0.75 : 0.55} />
          </g>
        )),
      )}
      {DEEP.map((c, i) => (
        <g key={i} id={`jd${i}`}>
          <path d={BELL} fill={c} transform="translate(1.3 1)" />
          <path d={BELL} fill="none" stroke={BELL_INK} strokeWidth="0.9" strokeLinejoin="round" opacity="0.8" />
        </g>
      ))}
      {clusters.map((c, i) => (
        <g key={i}>
          {(Object.keys(TONES) as Tone[]).map((tone) => (
            <g key={tone} id={`jc${tone}${i}`}>
              <path d={c.stalks} stroke="#6a5a7e" strokeWidth="0.7" fill="none" strokeLinecap="round" />
              {c.bells.map((b, j) => <use key={j} href={`#jb${tone}${b.k}`} transform={`translate(${b.x} ${b.y}) rotate(${b.rot}) scale(${b.sc})`} />)}
            </g>
          ))}
          <g id={`jk${i}`}>
            {c.bells.map((b, j) => <use key={j} href={`#jd${b.k % 3}`} transform={`translate(${b.x} ${b.y}) rotate(${b.rot}) scale(${b.sc})`} />)}
          </g>
        </g>
      ))}
      {/* New spring leaves: fresh, light green, with a dark green outline in both modes */}
      {fronds.map((f, i) => (
        <g key={i} id={`jf${i}`}>
          <path d={f.stalks} stroke="#5f8a3c" strokeWidth="0.7" fill="none" />
          <path d={f.leaflets} fill={i ? "#8fc25f" : "#9ccb68"} transform="translate(0.6 0.5)" />
          <path d={f.leaflets} fill="none" stroke="#3f6128" strokeWidth="0.35" />
        </g>
      ))}
    </defs>
  );
}

/**
 * Turn for a panicle (which hangs straight down at 0°). Deep inside a clump it just hangs; towards the edge it turns
 * to point outward along (ox, oy), drooping slightly, so its stem end stays inside the clump. `edge` runs 0 (centre)
 * to 1 (edge).
 */
function outward(ox: number, oy: number, edge: number, rand: () => number) {
  const w = Math.min(1, Math.max(0, (edge - 0.35) / 0.4));
  const ol = Math.hypot(ox, oy + 0.5) || 1;
  const vx = (w * ox) / ol, vy = 1 - w + (w * (oy + 0.5)) / ol;
  const deg = (Math.atan2(vy, vx) * 180) / Math.PI;
  return Math.round(deg - 90 + (rand() - 0.5) * 36);
}

/** Whether (x, y) lies on or just beside one of the thick limbs, where a spray would look stuck on the bark. */
function overLimb(x: number, y: number) {
  return LIMBS.some((l) => {
    if (l.w1 < 7) return false;
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      const [bx, by] = centre(l, t);
      if (Math.hypot(x - bx, y - by) < halfWidth(l, t, 0) + 6) return true;
    }
    return false;
  });
}

/**
 * Bare, zig-zagging twigs off the limbs, mostly drooping, each with a few sprays hanging from its joints and tip: the
 * fine dark network seen below and between the clumps of a real jacaranda, with blossom along it, not only at the ends.
 */
function hangers(rand: () => number) {
  const twigs: { d: string; w: number; far: boolean }[] = [];
  const sprays: { id: string; t: string; y: number; far: boolean; behind?: boolean }[] = [];
  const f = (q: P) => `${r1(q[0])},${r1(q[1])}`;
  const hang = (x: number, y: number, size: number) => {
    // Low down, under the canopy, the flowers are in shade
    const tone = y > 300 || rand() < 0.4 ? "s" : "m";
    sprays.push({ id: `jc${tone}${Math.floor(rand() * 4)}`, t: `translate(${r1(x)} ${r1(y)}) rotate(${Math.round((rand() - 0.5) * 30)}) scale(${r1((0.9 + rand() * 0.25) * size)})`, y, far: false, behind: overLimb(x, y) || overLimb(x, y + 14) });
  };
  /** A twig of `segs` straight runs from o, heading `ang`, turning at each elbow; returns its joints. */
  const grow = (o: P, ang: number, segs: number, w: number, fork: boolean) => {
    let p = o, a = ang, turn = rand() < 0.5 ? 1 : -1;
    const joints: P[] = [];
    for (let k = 0; k < segs; k++) {
      const len = 11 + rand() * 7;
      const q: P = [p[0] + Math.cos(a) * len, p[1] + Math.sin(a) * len];
      twigs.push({ d: `M${f(p)} L${f(q)}`, w: r1(Math.max(0.8, w * (1.25 - (1.25 * k) / (segs + 0.5)))), far: false });
      joints.push(q);
      p = q;
      // Turn at the elbow the other way each time, sagging a little as the twig thins
      a += turn * (0.3 + rand() * 0.25) + 0.08 * Math.cos(a);
      turn = -turn;
      if (fork && k === 2 && rand() < 0.6) grow(q, a - turn * 0.7, 3, w * 0.6, false).forEach((j, i, all) => i === all.length - 1 && hang(j[0], j[1], 0.85));
    }
    return joints;
  };
  LIMBS.forEach((l) => {
    if (l.d > 3 || l.w0 < 8) return;
    for (const t of [0.28, 0.52, 0.76]) {
      if (rand() > 0.6) continue;
      const o = centre(l, t);
      const [nx, ny] = normal(l.p, t);
      const [tx, ty] = [ny, -nx];
      // Mostly off the underside, drooping; now and then up off the top
      const s = (ny > 0 ? 1 : -1) * (rand() < 0.72 ? 1 : -1);
      const dx = nx * s * 0.8 + tx * 0.6, dy = ny * s * 0.8 + ty * 0.6;
      const segs = 4 + Math.floor(rand() * 3);
      const joints = grow(o, Math.atan2(dy, dx), segs, Math.min(2.6, l.w1 * 0.3 + 1), true);
      joints.forEach(([x, y], i) => {
        // A little bunch at the tip, not a lone spray
        if (i === joints.length - 1) {
          hang(x, y, 1);
          hang(x + (rand() - 0.5) * 10, y - 2 - rand() * 3, 0.9);
          if (rand() < 0.5) hang(x + (rand() - 0.5) * 12, y - 4, 0.85);
        }
        // Bare for most of its length, flowering towards the end
        else if (i === joints.length - 2 && rand() < 0.6) hang(x, y, 0.85);
      });
    }
  });
  return { twigs, sprays };
}

/** Lay out the canopy: a deep back layer, then sprays on twigs in front of the limbs. */
function canopy() {
  const rand = seeded(42);
  type Placed = { id: string; t: string; y: number; far: boolean; behind?: boolean };
  const place = (pts: P[], kinds: (tone: Tone) => string[], scale: [number, number]): Placed[] =>
    pts.map(([x, y]) => {
      const m = clumpOf(x, y);
      const [cx, cy, rx, ry] = m;
      const far = FAR.has(MASSES.indexOf(m));
      // How far down its clump a point is: 0 at the top, 1 at the bottom.
      const t = (y - (cy - ry)) / (2 * ry) + (rand() - 0.5) * 0.24;
      const tone: Tone = far ? "f" : t < 0.28 ? "l" : t > 0.8 ? "x" : t > 0.58 ? "s" : "m";
      const options = kinds(tone);
      const id = options[Math.floor(rand() * options.length)];
      const ox = (x - cx) / rx, oy = (y - cy) / ry, ol = Math.hypot(ox, oy) || 1;
      const rot = outward(ox / ol, oy / ol, ol, rand);
      const s = r1(scale[0] + rand() * (scale[1] - scale[0]));
      return { id, t: `translate(${x} ${y}) rotate(${rot}) scale(${s})`, y, far };
    });
  // The deep layer behind the limbs fills in between the front sprays. It stays well inside the front blossom,
  // since its flowers have no stalks of their own.
  const back = place(scatter(rand, 20, 0.75, 0.8).filter(([x, y]) => !inHole(x, y)), () => ["jk0", "jk1", "jk2", "jk3"], [1, 1.25]);
  // In front of the limbs, every spray hangs from a thin twig. A twig runs from a limb tip inside each clump out to
  // each of its puffs, then splits into a few short fingers; sprays hang along the fingers and their ends point
  // onward. So the blossom is thickest at the twig ends, thinner between the puffs, and nothing floats.
  const front: Placed[] = [];
  const twigs: { d: string; w: number; far: boolean }[] = [];
  // The outer half of each finger is drawn again over the blossom, and the end sprays over that, so the edge sprays
  // are seen hanging from a twig instead of sitting loose past the end of one buried in flowers.
  const over: { d: string; w: number; far: boolean }[] = [];
  const ends: Placed[] = [];
  const q = (a: P, c: P, e: P, t: number): P => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * e[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * e[1]];
  const spray = (x: number, y: number, rot: number, far: boolean, m: (typeof MASSES)[number], size = 1, into = front, local = 0.5) => {
    if (inHole(x, y)) return;
    const [, cy, , ry] = m;
    // Lit from above: down the clump as a whole, and down each layer of it too, so every sheet of blossom has a bright
    // top and a shadowed underside.
    const t = ((y - (cy - ry)) / (2 * ry)) * 0.5 + local * 0.5 + (rand() - 0.5) * 0.16;
    const tone: Tone = far ? "f" : t < 0.3 ? "l" : t > 0.78 ? "x" : t > 0.58 ? "s" : "m";
    const id = `jc${tone}${Math.floor(rand() * 4)}`;
    // A spray over a thick limb goes behind it rather than sitting on the bark with no twig
    into.push({ id, t: `translate(${r1(x)} ${r1(y)}) rotate(${rot}) scale(${r1((1.05 + rand() * 0.25) * size)})`, y, far, behind: overLimb(x, y) });
  };
  /** A slightly bowed twig from o to e; returns its control point. */
  const twig = (o: P, e: P, w: number, far: boolean): P => {
    const dx = e[0] - o[0], dy = e[1] - o[1], len = Math.hypot(dx, dy) || 1;
    const bow = (rand() - 0.5) * 0.3 * len;
    const c: P = [(o[0] + e[0]) / 2 - (dy / len) * bow, (o[1] + e[1]) / 2 + (dx / len) * bow + len * 0.06];
    twigs.push({ d: `M${r1(o[0])},${r1(o[1])} Q${r1(c[0])},${r1(c[1])} ${r1(e[0])},${r1(e[1])}`, w, far });
    return c;
  };
  PUFFS.forEach(([px, py, pr, i]) => {
    const m = MASSES[i];
    const far = FAR.has(i);
    const v = VIGOR[i];
    // Grow from the nearest limb tip inside this clump (or its middle, low down, if none ends there)
    const tips = LIMBS.filter((l) => l.d >= 1 && massDepth(m, l.p[3][0], l.p[3][1]) < 1.1).map((l) => l.p[3]);
    const origins: P[] = tips.length ? tips : [[m[0], m[1] + m[3] * 0.3]];
    const o = origins.reduce((b, p) => (Math.hypot(p[0] - px, p[1] - py) < Math.hypot(b[0] - px, b[1] - py) ? p : b));
    const hub: P = [px, py];
    const c = twig(o, hub, 1.5, far);
    // A sparse spray or two along the way in, so the space between puffs isn't bare
    const len = Math.hypot(px - o[0], py - o[1]);
    for (let k = 1; k <= Math.floor(len / 26); k++) {
      if (rand() < 0.55) {
        const [x, y] = q(o, c, hub, 0.45 + (0.4 * k) / Math.max(1, Math.floor(len / 26)));
        spray(x, y, Math.round((rand() - 0.6) * 40), far, m, 0.9);
      }
    }
    // Fingers out from the hub, with sprays along them: dense in the puff, thinning towards its edge
    const fingers = Math.round((3 + pr / 7) * (0.6 + v * 0.4));
    for (let k = 0; k < fingers; k++) {
      const ang = ((k + rand() * 0.7) / fingers) * Math.PI * 2;
      const fl = pr * (0.65 + rand() * 0.5);
      // Spreading sideways more than up or down, and shortest underneath: each puff is a flat-bottomed layer
      const e: P = [px + Math.cos(ang) * fl * 1.3, py + Math.sin(ang) * fl * (Math.sin(ang) > 0 ? 0.5 : 0.75)];
      const lt = (y: number) => Math.min(1, Math.max(0, (y - (py - pr * 0.75)) / (pr * 1.25)));
      const fc = twig(hub, e, 1, far);
      const n = Math.max(1, Math.round((fl / 7) * v));
      for (let j = 0; j < n; j++) {
        const [x, y] = q(hub, fc, e, (j + 0.3 + rand() * 0.4) / n);
        spray(x, y, Math.round((rand() - 0.6) * 40), far, m, 1, front, lt(y));
      }
      // The outer half of the finger, seen over the blossom: split the curve at its middle
      const mid = q(hub, fc, e, 0.5), fc2: P = [(fc[0] + e[0]) / 2, (fc[1] + e[1]) / 2];
      if (!far && !overLimb(e[0], e[1])) over.push({ d: `M${r1(mid[0])},${r1(mid[1])} Q${r1(fc2[0])},${r1(fc2[1])} ${r1(e[0])},${r1(e[1])}`, w: 0.9, far });
      // The finger's end spray continues outward, a little smaller: a soft, loose edge
      spray(e[0], e[1], outward(Math.cos(ang), Math.sin(ang), 1, rand), far, m, 0.8, far || overLimb(e[0], e[1]) ? front : ends, lt(e[1]));
      // Now and then a fresh leaf from the same twig end, on the sides and underside of the clump only, drooping
      // outward: a touch of spring green around the blossom, never in the middle of it.
      const outer = massDepth(m, e[0], e[1]) > 0.35 && e[1] > m[1] - m[3] * 0.3;
      if (outer && Math.sin(ang) > -0.35 && rand() < 0.18) {
        const deg = Math.round((Math.atan2(Math.sin(ang) + 0.6, Math.cos(ang)) * 180) / Math.PI + (rand() - 0.5) * 30);
        // Drawn over the sprays around it, so the leaf reaches out past the blossom rather than hiding in it
        front.push({ id: `jf${Math.floor(rand() * 2)}`, t: `translate(${r1(e[0])} ${r1(e[1])}) rotate(${deg}) scale(${r1(0.9 + rand() * 0.25)})`, y: e[1] + 40, far, behind: overLimb(e[0], e[1]) });
      }
    }
  });
  // Every twig ends in blossom: a few sprays drawn over each limb's tip, so no branch stops short in the open,
  // even where its clump sits behind the limbs.
  LIMBS.forEach((l) => {
    const [ex, ey] = l.p[3];
    // Only real tips inside a clump (not a kink or fork part-way along a limb)
    if (l.d < 2 || Math.min(...MASSES.map((m) => massDepth(m, ex, ey))) > 1) return;
    const far = FAR.has(MASSES.indexOf(clumpOf(ex, ey)));
    for (let k = 0; k < 3; k++) {
      const x = r1(ex + (rand() - 0.5) * 16), y = r1(ey + (rand() - 0.5) * 12);
      const id = `jc${far ? "f" : "m"}${Math.floor(rand() * 4)}`;
      front.push({ id, t: `translate(${x} ${y}) rotate(${Math.round((rand() - 0.6) * 40)}) scale(${r1(0.85 + rand() * 0.2)})`, y, far: false });
    }
  });
  const h = hangers(rand);
  front.push(...h.sprays);
  // Light falls from above: draw from the top down so lower sprays overlap.
  front.sort((a, b) => a.y - b.y);
  ends.sort((a, b) => a.y - b.y);
  // These grow from the middle of a limb, so they are drawn behind it and come out from its edge
  return { back, twigs, hanging: h.twigs, over, ends, far: front.filter((u) => u.far), behind: front.filter((u) => !u.far && u.behind), near: front.filter((u) => !u.far && !u.behind) };
}

/** Thin twigs through the clumps: all the ink first, then the bark, so they join without seams. */
function Twigs({ list }: { list: { d: string; w: number }[] }) {
  return (
    <g fill="none" strokeLinecap="round">
      {list.map((t, i) => <path key={i} d={t.d} stroke={BARK_INK} strokeWidth={t.w + 1.3} />)}
      {list.map((t, i) => <path key={i} d={t.d} stroke={BARK} strokeWidth={t.w} />)}
    </g>
  );
}

// The drawing reaches a little past its 640 x 440 frame (twig tips, the bough running off the right edge), so the
// image file gets a wider frame, ART, and is placed so the 640 x 440 frame still lands where the tree was designed.
const FRAME = { x: 0, y: -10, w: 640, h: 440 };
const ART = { x: -20, y: -30, w: 760, h: 525 };

/**
 * The bough as a standalone SVG: a bough arching in from off the right edge, forking into limbs under wide clumps of
 * blossom. It's served as an image file (see app/bush), not written into the page: it is thousands of shapes, and
 * inline it made the calculators page five times the size of the others. `barkInk` is the outline of the wood.
 */
export function JacarandaArt({ barkInk }: { barkInk: string }) {
  const { back, twigs, hanging, over, ends, far, behind, near } = canopy();
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`${ART.x} ${ART.y} ${ART.w} ${ART.h}`} width={ART.w} height={ART.h} data-bark-ink={barkInk}>
      <Defs />
      <g>{back.map((u, i) => <use key={i} href={`#${u.id}`} transform={u.t} />)}</g>
      {/* Clumps further back sit behind the limbs, a little faded */}
      <g opacity="0.85">
        <Twigs list={twigs.filter((t) => t.far)} />
        {far.map((u, i) => <use key={i} href={`#${u.id}`} transform={u.t} />)}
      </g>
      <Twigs list={hanging} />
      <g>{behind.map((u, i) => <use key={i} href={`#${u.id}`} transform={u.t} />)}</g>
      <Branches />
      <Twigs list={twigs.filter((t) => !t.far)} />
      <g>{near.map((u, i) => <use key={i} href={`#${u.id}`} transform={u.t} />)}</g>
      <Twigs list={over} />
      <g>{ends.map((u, i) => <use key={i} href={`#${u.id}`} transform={u.t} />)}</g>
    </svg>
  );
}

const pct = (n: number) => `${r1((n * 100) * 1000) / 1000}%`;

function JacarandaTree() {
  // Where the wider ART frame sits, relative to the 640 x 440 design frame
  const place: CSSProperties = {
    left: pct((ART.x - FRAME.x) / FRAME.w),
    top: pct((ART.y - FRAME.y) / FRAME.h),
    width: pct(ART.w / FRAME.w),
    height: pct(ART.h / FRAME.h),
    maxWidth: "none",
  };
  return (
    // The sway turns this wrapper, so the browser just rotates the finished picture. The pivot is where the bough
    // enters, just off the right edge. The wrapper is the size of the design frame, so the pivot stays put.
    <div className="branch-sway relative h-full" style={{ aspectRatio: `${FRAME.w} / ${FRAME.h}`, transformOrigin: "109% 93%" }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a decorative SVG; next/image adds nothing here */}
      <img src="/bush/jacaranda-light.svg" alt="" loading="lazy" decoding="async" className="absolute dark:hidden" style={place} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/bush/jacaranda-dark.svg" alt="" loading="lazy" decoding="async" className="absolute hidden dark:block" style={place} />
    </div>
  );
}

/** A tiny trumpet flower as its own SVG, for petals in flight. */
function Petal({ fill, className, style }: { fill: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox={BELL_BOX} className={className} style={style}>
      <path d={BELL} fill={fill} stroke={BELL_INK} strokeWidth="0.8" />
    </svg>
  );
}

/**
 * A jacaranda bough arching into the header from a tree just off the right edge — a wide, flat-topped canopy of
 * blossom clumps and fern-like leaves with sky between them — with a few flowers carried off by the wind.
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
