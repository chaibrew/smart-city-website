// Deterministic geometry for the Mount Ainslie scene (viewBox 0 0 1600 900).
// Looking south-south-west from the lookout: War Memorial at the bottom, Anzac Parade
// running up the middle to Lake Burley Griffin, Parliament House on the axis beyond,
// Civic and Black Mountain (Telstra Tower) on the right, Brindabellas on the horizon.
// All values are computed once at module load, so server and client render identically.

export const W = 1600;
export const H = 900;
export const CX = 800;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;
/** Round to 2 decimals so server and browser print identical attribute values (avoids hydration mismatches). */
const r2 = (n: number) => Math.round(n * 100) / 100;

/** A ridge line made from a few seeded sine waves, closed down to the bottom of the frame. */
function ridge(seed: number, base: number, amp: number, opts: { step?: number; extra?: (x: number) => number } = {}) {
  const rnd = mulberry32(seed);
  const waves = Array.from({ length: 4 }, (_, i) => ({
    f: (0.0025 + rnd() * 0.004) * (i + 1),
    p: rnd() * Math.PI * 2,
    a: amp / (i + 1.3),
  }));
  const step = opts.step ?? 16;
  let d = `M0,${H} `;
  for (let x = 0; x <= W; x += step) {
    let y = base;
    for (const w of waves) y -= Math.sin(x * w.f + w.p) * w.a;
    if (opts.extra) y += opts.extra(x);
    d += `L${x},${r1(y)} `;
  }
  return d + `L${W},${H} Z`;
}

const gauss = (x: number, c: number, s: number) => Math.exp(-(((x - c) / s) ** 2));

export const paths = {
  rangeFar: ridge(11, 372, 22, { extra: (x) => -14 * gauss(x, 380, 200) }),
  rangeMid: ridge(23, 405, 26, { extra: (x) => -10 * gauss(x, 1450, 180) }),
  rangeNear: ridge(37, 455, 18, { extra: (x) => -26 * gauss(x, 300, 140) - 12 * gauss(x, 560, 90) }),
  // Black Mountain: a soft dome peaking under the tower at x=1180.
  blackMountain: (() => {
    let d = `M860,${H} `;
    for (let x = 860; x <= 1520; x += 10) {
      const y = 548 - 188 * gauss(x, 1180, 150) - 5 * Math.sin(x * 0.07) * gauss(x, 1180, 200) - 1.2 * Math.sin(x * 0.13);
      d += `L${x},${r1(y)} `;
    }
    return d + `L1520,${H} Z`;
  })(),
  // South side of the lake, rising gently to Capital Hill on the axis.
  southLand: (() => {
    let d = `M0,${H} `;
    for (let x = 0; x <= W; x += 20) {
      const y = 520 - 22 * gauss(x, CX, 110) + 10 * Math.sin(x * 0.006 + 1) - 8 * gauss(x, 420, 120);
      d += `L${x},${r1(y)} `;
    }
    return d + `L${W},${H} Z`;
  })(),
  lake:
    "M0,578 C260,571 520,583 700,588 L900,588 C1080,585 1320,575 1600,569 L1600,606 C1320,610 1080,606 900,604 L700,604 C520,607 260,603 0,600 Z",
  // North side, from the lake shore down to the lookout.
  northLand: "M0,600 C260,603 520,607 700,604 L900,604 C1080,606 1320,610 1600,606 L1600,900 L0,900 Z",
  parade: `M${CX - 104},800 L${CX + 104},800 L${CX + 14},606 L${CX - 14},606 Z`,
  paradeGravel: `M${CX - 50},800 L${CX + 50},800 L${CX + 6},606 L${CX - 6},606 Z`,
};

/** Perspective along Anzac Parade: t=0 at the Memorial (near), t=1 at the lake (far). */
export function paradeAt(t: number) {
  const k = (1 - t) ** 1.7;
  return { y: 606 + 194 * k, half: 14 + 90 * k, scale: 0.35 + 0.85 * k };
}

export type Light = { x: number; y: number; r: number; delay: number; warm?: boolean; o?: number };

const rnd = mulberry32(2611); // Wright's postcode

// 1. Anzac Parade lamps: the wave starts at the Memorial and runs to the lake.
export const paradeLamps: Light[] = [];
for (let i = 0; i < 24; i++) {
  const t = i / 23;
  const p = paradeAt(t);
  const delay = r2(0.35 + i * 0.045);
  const r = r2(0.8 + 2.2 * p.scale);
  paradeLamps.push({ x: r2(CX - p.half - 3 * p.scale), y: r2(p.y), r, delay, warm: true });
  paradeLamps.push({ x: r2(CX + p.half + 3 * p.scale), y: r2(p.y), r, delay, warm: true });
}

// 2. Bridges: Kings Avenue (left/east) and Commonwealth Avenue (right/west).
function bridge(x1: number, y1: number, x2: number, y2: number, n: number, start: number): Light[] {
  return Array.from({ length: n }, (_, i) => ({
    x: r2(x1 + ((x2 - x1) * i) / (n - 1)),
    y: r2(y1 + ((y2 - y1) * i) / (n - 1)),
    r: 1.3,
    delay: r2(start + i * 0.035),
    warm: true,
  }));
}
export const bridges = {
  kings: { d: "M610,604 L655,586", lights: bridge(610, 604, 655, 586, 9, 1.35) },
  commonwealth: { d: "M985,606 L948,586", lights: bridge(985, 606, 948, 586, 9, 1.45) },
};

// 3. Suburbs: Reid/Braddon/Campbell in front of the lake, Barton/Kingston/Forrest beyond,
//    and Woden/Weston on the far hills.
export const suburbs: Light[] = [];
function scatter(n: number, x0: number, x1: number, y0: number, y1: number, rMin: number, rMax: number, d0: number, d1: number, avoidParade = false) {
  for (let i = 0; i < n; i++) {
    const x = x0 + rnd() * (x1 - x0);
    const y = y0 + rnd() ** 0.8 * (y1 - y0);
    if (avoidParade) {
      const t = 1 - ((y - 606) / 194) ** (1 / 1.7);
      const p = paradeAt(Math.min(Math.max(t, 0), 1));
      if (Math.abs(x - CX) < p.half + 22) continue;
    }
    if (x > 1010 && x < 1330 && y > 586 && y < 660) continue; // Civic has its own lights
    const depth = (y - y0) / (y1 - y0);
    suburbs.push({
      x: r1(x),
      y: r1(y),
      r: r1(rMin + (rMax - rMin) * depth * (0.6 + rnd() * 0.6)),
      delay: r1(d0 + rnd() * (d1 - d0)),
      warm: rnd() > 0.18,
      o: 0.45 + rnd() * 0.55,
    });
  }
}
scatter(260, 0, 1600, 612, 840, 0.7, 2.1, 0.9, 2.3, true); // inner north
scatter(150, 0, 1600, 538, 578, 0.5, 1.0, 1.1, 2.4); // inner south
scatter(70, 0, 1500, 470, 528, 0.35, 0.7, 1.3, 2.5); // far hills

// 4. Parliamentary Triangle buildings on the south shore (left of the axis), simple blocks.
export const triangleBlocks = [
  { x: 676, y: 562, w: 34, h: 8 },
  { x: 716, y: 566, w: 22, h: 6 },
  { x: 862, y: 566, w: 30, h: 7 },
  { x: 900, y: 562, w: 20, h: 9 },
  { x: 560, y: 566, w: 26, h: 8 },
  { x: 520, y: 568, w: 18, h: 6 },
];

// 5. Civic: a cluster of towers on the right, between the lookout and Black Mountain.
export type Tower = { x: number; w: number; h: number; base: number; windows: Light[] };
export const civic: Tower[] = [];
{
  const xs = [1030, 1052, 1070, 1092, 1110, 1128, 1150, 1168, 1190, 1212, 1236, 1258, 1282, 1304];
  for (const x of xs) {
    const w = 12 + Math.round(rnd() * 12);
    const h = 18 + Math.round(rnd() * (Math.abs(x - 1160) < 70 ? 52 : 26));
    const base = 652 - Math.round(rnd() * 14);
    const windows: Light[] = [];
    for (let wy = base - h + 4; wy < base - 2; wy += 4) {
      for (let wx = x + 2; wx < x + w - 2; wx += 3.5) {
        if (rnd() > 0.55) windows.push({ x: r1(wx), y: r1(wy), r: 0.9, delay: r1(1.6 + rnd() * 0.9), warm: rnd() > 0.3 });
      }
    }
    civic.push({ x, w, h, base, windows });
  }
}

// 6. Telstra Tower lights, switched on last.
export const tower = { x: 1180, base: 336, dy: 26 };
export const towerLights: Light[] = [
  ...Array.from({ length: 7 }, (_, i) => ({ x: tower.x - 15 + i * 5, y: 268, r: 1.1, delay: 2.15 + i * 0.02, warm: false })),
  ...Array.from({ length: 5 }, (_, i) => ({ x: tower.x - 10 + i * 5, y: 278, r: 1, delay: 2.2 + i * 0.02, warm: false })),
  ...Array.from({ length: 9 }, (_, i) => ({ x: tower.x, y: 330 - i * 6, r: 0.7, delay: 2.1 + i * 0.015, warm: true })),
];

// 7. Network lines between landmarks.
export const nodes = {
  memorial: { x: CX, y: 776 },
  parliament: { x: CX, y: 418 },
  oldParliament: { x: CX, y: 550 },
  civic: { x: 1162, y: 592 },
  telstra: { x: tower.x, y: 248 },
  kings: { x: 632, y: 595 },
  commonwealth: { x: 966, y: 596 },
  carillon: { x: 540, y: 586 },
};
const arc = (a: { x: number; y: number }, b: { x: number; y: number }, lift = 0.18) => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 - Math.hypot(b.x - a.x, b.y - a.y) * lift;
  return `M${a.x},${a.y} Q${r1(mx)},${r1(my)} ${b.x},${b.y}`;
};
export const network = [
  arc(nodes.memorial, nodes.civic, 0.22),
  arc(nodes.civic, nodes.telstra, 0.12),
  arc(nodes.telstra, nodes.parliament, 0.16),
  arc(nodes.parliament, nodes.kings, 0.1),
  arc(nodes.kings, nodes.memorial, 0.12),
  arc(nodes.commonwealth, nodes.parliament, 0.12),
  arc(nodes.memorial, nodes.oldParliament, 0.05),
  arc(nodes.carillon, nodes.parliament, 0.18),
];

// 8. Stars (in a wider-than-frame field so the slow drift never shows an edge).
export const stars = Array.from({ length: 220 }, () => {
  const y = rnd() ** 1.4 * 440;
  return {
    x: r1(-200 + rnd() * 2000),
    y: r1(y),
    r: r1(0.4 + rnd() ** 3 * 1.6),
    o: r1(0.35 + rnd() * 0.65),
    tw: rnd() > 0.7 ? r1(2.5 + rnd() * 4) : 0,
  };
});

// 9. Hot air balloons for the sunrise view: a loose group on the right, clear of the copy.
// Smaller balloons are further away, so they are fainter.
export const balloons = [
  { x: 1085, y: 205, s: 0.95, o: 1, hue: ["#e4572e", "#f3a712", "#2e86ab"], bx: 40, by: -36, bd: 46 },
  { x: 1345, y: 150, s: 0.62, o: 0.95, hue: ["#f4a261", "#2b2d42", "#edf2f4"], bx: -36, by: -26, bd: 48 },
  { x: 930, y: 320, s: 0.44, o: 0.85, hue: ["#7b2cbf", "#f72585", "#ffd166"], bx: 30, by: -30, bd: 52 },
  { x: 1440, y: 290, s: 0.4, o: 0.8, hue: ["#2a9d8f", "#e9c46a", "#264653"], bx: -30, by: -24, bd: 41 },
  { x: 1215, y: 120, s: 0.28, o: 0.7, hue: ["#ef476f", "#ffd166", "#06d6a0"], bx: 26, by: -18, bd: 35 },
];

// 11. Homes among the gums north of the lake (sunrise only), one beside every third suburb light.
// Sized by distance; the side away from the sun is shaded.
const r2h = (n: number) => Math.round(n * 100) / 100;
export const homes = suburbs
  .filter((s) => s.y >= 538 && !(s.y > 578 && s.y < 612))
  .map((s) => {
    // Bigger nearer the lookout, tiny across the lake.
    const w = r2h(s.y >= 612 ? 3.5 + (s.r ?? 1) * 3.2 : 2 + (s.r ?? 1) * 1.6);
    return { x: r2h(s.x - w / 2), y: r2h(s.y - w * 0.3), w, h: r2h(w * 0.6), left: s.x < 1000, near: s.y >= 612 };
  });

// 12. Gentle rolling hills and valleys on the north side of the lake (sunrise only), back to front.
export const rollingHills = [
  { d: ridge(51, 640, 10, { step: 20 }), fill: "var(--s-hill-a)" },
  { d: ridge(63, 700, 14, { step: 20 }), fill: "var(--s-hill-b)" },
  { d: ridge(77, 770, 16, { step: 20 }), fill: "var(--s-hill-a)" },
];

// 10. The rising sun (sunrise only), just above the Brindabellas left of Black Mountain.
export const SUN = { x: 1000, y: 336 };
export const sparkles = Array.from({ length: 16 }, (_, i) => ({
  x: SUN.x - 112 + i * 14 + (i % 3) * 3,
  y: 588 + ((i * 7) % 15),
  w: 4 + (i % 3) * 2,
  o: r1(0.55 + ((i * 5) % 7) / 14),
  tw: r1(1.8 + ((i * 3) % 5) * 0.6),
}));

const SUN_X = 1000; // matches SUN.x

// 13. North of the lake at sunrise, as seen from Mount Ainslie: organised suburbs (street
// grids lined with homes, backyard trees, local shops and ovals) separated by belts of gum
// canopy, with Anzac Parade lined by trees. Sunrise only. Uses its own random stream so
// nothing above changes.
//
// Ground coordinates: u is sideways (in screen px at depth 1, where Anzac Parade is 208 px
// wide), D is distance from the lookout (1 = the War Memorial end of the parade). Things
// shrink by 1/D and rows bunch up towards the lake, so streets converge in perspective.
const toScreen = (u: number, D: number) => {
  const sc = 1 / D;
  return { x: CX + u * sc, y: 606 + (194 * (104 * sc - 14)) / 90 };
};
const toGround = (x: number, y: number) => {
  const D = 104 / (14 + (90 * (y - 606)) / 194);
  return { u: (x - CX) * D, D };
};
/** Half-width of Anzac Parade (with its verges) at height y. */
const paradeHalf = (y: number) => 14 + (90 * (y - 606)) / 194;

const GREENS = ["#3e5a32", "#4a6a39", "#557540", "#36502f", "#5f7c45", "#465f36"];
const GREEN_HI = ["#7f9450", "#8c9a55", "#77904c", "#96a05a"];
const ROOFS = ["#b4775a", "#a5654c", "#8d858f", "#c08b66", "#9c6b58"];
const STREET = "#cfc6b6";

type Suburb = { u0: number; u1: number; D0: number; D1: number; shops?: boolean; oval?: boolean };
// Left of the parade (negative u) and right of it; Civic sits at about u 800-1750, D 3.3-3.8.
const SUBURBS: Suburb[] = [
  { u0: -5400, u1: -2700, D0: 4.6, D1: 6.6, shops: true }, // far left
  { u0: -2300, u1: -420, D0: 4.4, D1: 6.6, oval: true },
  { u0: -2900, u1: -1150, D0: 2.4, D1: 3.9, shops: true },
  { u0: -900, u1: -300, D0: 2.2, D1: 3.9 },
  { u0: -1250, u1: -330, D0: 1.05, D1: 1.85, oval: true },
  { u0: 300, u1: 700, D0: 3.9, D1: 6.6 },
  { u0: 2000, u1: 4600, D0: 3.9, D1: 6.6, oval: true },
  { u0: 320, u1: 1500, D0: 1.9, D1: 3.0, shops: true },
  { u0: 1750, u1: 3300, D0: 1.7, D1: 3.1 },
  { u0: 340, u1: 1000, D0: 0.95, D1: 1.6 },
];
const inSuburb = (u: number, D: number) => SUBURBS.some((b) => u > b.u0 - 30 && u < b.u1 + 30 && D > b.D0 * 0.97 && D < b.D1 * 1.03);

type Shape = { y: number; layer: number; fill: string; d: string; opacity?: number };
const circleD = (x: number, y: number, r: number) =>
  `M${r2(x - r)},${r2(y)}a${r2(r)},${r2(r)} 0 1,0 ${r2(2 * r)},0a${r2(r)},${r2(r)} 0 1,0 ${r2(-2 * r)},0`;
const rectD = (x: number, y: number, w: number, h: number) => `M${r2(x)},${r2(y)}h${r2(w)}v${r2(h)}h${r2(-w)}Z`;
const quadD = (a: { x: number; y: number }, b: { x: number; y: number }, c: { x: number; y: number }, d: { x: number; y: number }) =>
  `M${r2(a.x)},${r2(a.y)}L${r2(b.x)},${r2(b.y)}L${r2(c.x)},${r2(c.y)}L${r2(d.x)},${r2(d.y)}Z`;

export const canopyPaths: { d: string; fill: string; opacity?: number }[] = (() => {
  const rand = mulberry32(2612);
  const pick = <T,>(a: T[]) => a[Math.floor(rand() * a.length)];
  const ground: Shape[] = []; // streets, ovals, car parks: lie flat, drawn first
  const shapes: Shape[] = []; // trees and buildings, drawn back to front
  const tree = (x: number, y: number, r: number) => {
    const dir = x < SUN_X ? 1 : -1;
    shapes.push({ y: y + r * 0.5, layer: 0, fill: pick(GREENS), d: circleD(x, y, r) });
    if (rand() < 0.7) shapes.push({ y: y + r * 0.5, layer: 1, fill: pick(GREEN_HI), d: circleD(x + dir * r * 0.28, y - r * 0.34, r * 0.52), opacity: 0.55 });
  };
  const building = (cx: number, base: number, w: number, h: number, roof: string | null) => {
    const x = cx - w / 2;
    const y = base - h;
    shapes.push({ y: base, layer: 2, fill: "var(--s-stone)", d: rectD(x, y, w, h) });
    shapes.push({ y: base, layer: 3, fill: "var(--s-shade)", d: rectD(cx < SUN_X ? x : x + w * 0.6, y, w * 0.4, h), opacity: 0.55 });
    if (roof) {
      shapes.push({ y: base, layer: 4, fill: roof, d: `M${r2(x - h * 0.25)},${r2(y)}L${r2(cx)},${r2(y - h * 0.7)}L${r2(x + w + h * 0.25)},${r2(y)}Z` });
    } else {
      shapes.push({ y: base, layer: 4, fill: "#e9e4da", d: rectD(x - 0.5, y - 1, w + 1, 1.4) }); // flat roof edge
    }
  };

  // Suburbs: rows of streets across the view (constant D) and side streets running away
  // from the viewer (constant u), homes on both sides of each street, trees in the backyards.
  for (const b of SUBURBS) {
    const rows: number[] = [];
    for (let D = b.D0; D <= b.D1; D *= 1.24) rows.push(D);
    const sideStreets: number[] = [];
    for (let u = b.u0 + 380; u < b.u1 - 200; u += 420 + rand() * 120) sideStreets.push(u);
    const shopRow = b.shops ? Math.floor(rows.length / 2) : -1;
    const ovalRow = b.oval ? Math.max(0, Math.floor(rows.length / 2) - 1) : -1;
    const featureU = (b.u0 + b.u1) / 2;

    // Streets.
    for (const D of rows) {
      const a = toScreen(b.u0, D);
      const c = toScreen(b.u1, D);
      const w = Math.max(0.7, 4.2 / D);
      ground.push({ y: a.y, layer: 0, fill: STREET, d: rectD(a.x, a.y - w / 2, c.x - a.x, w) });
    }
    for (const u of sideStreets) {
      const near = toScreen(u, b.D0);
      const far = toScreen(u, b.D1);
      const wn = 4.2 / b.D0 / 2;
      const wf = 4.2 / b.D1 / 2;
      ground.push({ y: near.y, layer: 0, fill: STREET, d: quadD({ x: far.x - wf, y: far.y }, { x: far.x + wf, y: far.y }, { x: near.x + wn, y: near.y }, { x: near.x - wn, y: near.y }) });
    }

    rows.forEach((D, ri) => {
      const next = rows[ri + 1] ?? D * 1.24;
      // Street trees on the nature strip, in front of the far-side homes.
      for (let u = b.u0 + 40; u < b.u1 - 40; u += 70 + rand() * 30) {
        if (sideStreets.some((sx) => Math.abs(u - sx) < 40)) continue;
        const p = toScreen(u, D * 1.012);
        tree(p.x, p.y - 2 / D, (7 + rand() * 3) / D);
      }
      // Oval: a playing field filling the block behind this street, around the middle.
      if (ri === ovalRow) {
        const mid = toScreen(featureU, (D + next) / 2);
        const rx = 150 / D;
        const ry = Math.max(2.5, toScreen(featureU, D).y - toScreen(featureU, next).y) * 0.36;
        ground.push({ y: mid.y, layer: 1, fill: "#8fae66", d: `M${r2(mid.x - rx)},${r2(mid.y)}a${r2(rx)},${r2(ry)} 0 1,0 ${r2(2 * rx)},0a${r2(rx)},${r2(ry)} 0 1,0 ${r2(-2 * rx)},0` });
        ground.push({ y: mid.y, layer: 2, fill: "#d8c39a", d: rectD(mid.x - 1.2 / D, mid.y - ry * 0.3, 2.4 / D + 0.4, ry * 0.6) });
      }
      for (const side of [1, -1] as const) {
        // side 1: homes on the far side of the street (higher on screen); -1: near side.
        const Dh = side === 1 ? D * 1.035 : D * 0.975;
        const base = toScreen(0, Dh).y + (side === 1 ? 0 : (6.5 / Dh) * 0.62);
        for (let u = b.u0 + 24; u < b.u1 - 24; ) {
          const step = 46 + rand() * 8;
          if (sideStreets.some((sx) => Math.abs(u - sx) < 34)) {
            u += step;
            continue;
          }
          if (ri === ovalRow && side === 1 && Math.abs(u - featureU) < 170) {
            u += step;
            continue;
          }
          const p = toScreen(u, Dh);
          // Local shops: one long flat-roofed building with a car park in front.
          if (ri === shopRow && side === 1 && Math.abs(u - featureU) < 110) {
            if (Math.abs(u - featureU) < step / 2) {
              const w = 200 / Dh;
              const h = 7 / Dh;
              ground.push({ y: base, layer: 1, fill: "#b9b3a8", d: rectD(p.x - w / 2, base - 0.2, w, Math.max(1.5, 3 / Dh)) });
              building(p.x, base - 0.4, w * 0.9, h, null);
            }
            u += step;
            continue;
          }
          if (rand() < 0.1) {
            tree(p.x, base - 5 / Dh, 13 / Dh); // a garden instead of a house
          } else {
            const w = (24 + rand() * 6) / Dh;
            building(p.x, base, w, w * 0.6, pick(ROOFS));
          }
          u += step;
        }
      }
      // Backyard trees between this street's far-side homes and the next street's near-side homes.
      if (ri < rows.length - 1 && ri !== ovalRow) {
        const Dm = Math.sqrt(D * next);
        for (let u = b.u0 + 20; u < b.u1 - 20; u += 22 + rand() * 18) {
          if (rand() < 0.12) continue;
          const p = toScreen(u + (rand() - 0.5) * 20, Dm * (0.97 + rand() * 0.06));
          tree(p.x, p.y, (12 + rand() * 6) / Dm);
        }
      }
    });
  }

  // Belts of gum canopy everywhere else north of the lake.
  let y = 614;
  while (y < 906) {
    const d = (y - 606) / 294;
    const dy = 5 + d * 11;
    const dx = 8 + d * 18;
    for (let x = -20 + rand() * dx; x < 1620; x += dx * (0.7 + rand() * 0.6)) {
      const jy = y + (rand() - 0.5) * dy * 0.8;
      if (jy <= 800 && Math.abs(x - CX) < paradeHalf(jy) + dx * 0.9) continue; // Anzac Parade and its avenue
      if (jy > 800 && Math.abs(x - CX) < 130) continue; // War Memorial grounds
      if (x > 1020 && x < 1320 && jy < 646) continue; // in front of Civic's towers
      const g = toGround(x, jy);
      if (inSuburb(g.u, g.D)) continue;
      tree(x, jy, dx * (0.7 + rand() * 0.4));
    }
    y += dy;
  }

  // Anzac Parade's avenue: two rows of trees on each side.
  for (let ay = 612; ay < 800; ) {
    const r = 2 + ((ay - 606) / 294) * 9;
    for (const side of [-1, 1]) {
      for (const row of [0, 1]) tree(CX + side * (paradeHalf(ay) + r * (0.9 + row * 1.5)), ay + row * r * 0.3, r * (0.9 + rand() * 0.2));
    }
    ay += r * 1.1;
  }

  // Combine into a few hundred paths: ground first, then objects in 10px distance bands,
  // one path per colour and layer within each band.
  const out: { d: string; fill: string; opacity?: number }[] = [];
  const flush = (list: Shape[]) => {
    const by = new Map<string, { fill: string; opacity?: number; d: string }>();
    for (const sh of [...list].sort((a, b) => a.layer - b.layer)) {
      const key = `${sh.layer}|${sh.fill}|${sh.opacity ?? 1}`;
      const cur = by.get(key);
      if (cur) cur.d += sh.d;
      else by.set(key, { fill: sh.fill, opacity: sh.opacity, d: sh.d });
    }
    out.push(...by.values());
  };
  flush(ground);
  const bands = new Map<number, Shape[]>();
  for (const sh of shapes) {
    const k = Math.floor(sh.y / 10);
    if (!bands.has(k)) bands.set(k, []);
    bands.get(k)!.push(sh);
  }
  for (const k of [...bands.keys()].sort((a, b) => a - b)) flush(bands.get(k)!);
  return out;
})();
