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
  const delay = 0.35 + i * 0.045;
  paradeLamps.push({ x: CX - p.half - 3 * p.scale, y: p.y, r: 0.8 + 2.2 * p.scale, delay, warm: true });
  paradeLamps.push({ x: CX + p.half + 3 * p.scale, y: p.y, r: 0.8 + 2.2 * p.scale, delay, warm: true });
}

// 2. Bridges: Kings Avenue (left/east) and Commonwealth Avenue (right/west).
function bridge(x1: number, y1: number, x2: number, y2: number, n: number, start: number): Light[] {
  return Array.from({ length: n }, (_, i) => ({
    x: x1 + ((x2 - x1) * i) / (n - 1),
    y: y1 + ((y2 - y1) * i) / (n - 1),
    r: 1.3,
    delay: start + i * 0.035,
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

// 9. Hot air balloons for the sunrise view.
export const balloons = [
  { x: 900, y: 175, s: 1.0, hue: ["#e4572e", "#f3a712", "#2e86ab"], bx: 70, by: -50, bd: 46 },
  { x: 650, y: 105, s: 0.5, hue: ["#3d5a80", "#ee6c4d", "#e0fbfc"], bx: 50, by: -30, bd: 38 },
  { x: 1050, y: 300, s: 0.55, hue: ["#7b2cbf", "#f72585", "#ffd166"], bx: -60, by: -40, bd: 52 },
  { x: 1390, y: 245, s: 0.5, hue: ["#2a9d8f", "#e9c46a", "#264653"], bx: -40, by: -36, bd: 41 },
  { x: 1470, y: 105, s: 0.66, hue: ["#f4a261", "#2b2d42", "#edf2f4"], bx: -50, by: -30, bd: 48 },
  { x: 770, y: 275, s: 0.36, hue: ["#4361ee", "#f8961e", "#f9c74f"], bx: 34, by: -28, bd: 44 },
  { x: 1230, y: 150, s: 0.38, hue: ["#ef476f", "#ffd166", "#06d6a0"], bx: 40, by: -24, bd: 35 },
];

// 10. Home network: lit homes linked to their nearest neighbours, plus links into the landmarks.
function homeNet(pool: Light[], count: number, seed: number, maxDist: number, startDelay: number) {
  const r = mulberry32(seed);
  const picked = [...pool].sort(() => r() - 0.5).slice(0, count);
  const links: { d: string; delay: number; len: number }[] = [];
  const seen = new Set<string>();
  picked.forEach((a, i) => {
    const near = picked
      .map((b, j) => ({ b, j, dist: Math.hypot(a.x - b.x, (a.y - b.y) * 1.8) }))
      .filter((o) => o.j !== i && o.dist < maxDist)
      .sort((p, q) => p.dist - q.dist)
      .slice(0, 2);
    for (const { b, j } of near) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2 - Math.hypot(b.x - a.x, b.y - a.y) * 0.12;
      links.push({ d: `M${a.x},${a.y} Q${r1(mx)},${r1(my)} ${b.x},${b.y}`, delay: r1(startDelay + ((1600 - Math.abs(a.x - CX)) / 1600) * 0.2 + r() * 0.9), len: Math.hypot(b.x - a.x, b.y - a.y) });
    }
  });
  return { nodes: picked, links };
}
const northPool = suburbs.filter((s) => s.y >= 640 && s.r > 1.1);
const southPool = suburbs.filter((s) => s.y >= 538 && s.y < 580);
export const homeNetNorth = homeNet(northPool, 70, 77, 150, 0.2);
export const homeNetSouth = homeNet(southPool, 34, 91, 120, 0.35);
// A few homes plugged into the landmark network.
const nearestTo = (pool: Light[], p: { x: number; y: number }) => pool.reduce((best, s) => (Math.hypot(s.x - p.x, s.y - p.y) < Math.hypot(best.x - p.x, best.y - p.y) ? s : best));
export const homeToLandmark = [
  [nearestTo(homeNetNorth.nodes, { x: 560, y: 720 }), nodes.memorial],
  [nearestTo(homeNetNorth.nodes, { x: 1040, y: 720 }), nodes.memorial],
  [nearestTo(homeNetNorth.nodes, { x: 1100, y: 680 }), nodes.civic],
  [nearestTo(homeNetNorth.nodes, { x: 420, y: 660 }), nodes.kings],
].map(([a, b]) => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 - Math.hypot(b.x - a.x, b.y - a.y) * 0.15;
  return `M${a.x},${a.y} Q${r1(mx)},${r1(my)} ${b.x},${b.y}`;
});
