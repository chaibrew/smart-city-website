import type { District } from "@/lib/locations";

// Hand-placed geometry for the areas map (viewBox 0 0 800 940, north at the top).
// Directions are right, distances are not: the suburbs near our office are spread out so their names fit,
// and Murrumbateman and Cooma are pulled in to the edges.
export const W = 800;
export const H = 940;

type Pt = [number, number];

/** A soft closed shape through the given points (Catmull-Rom to Bezier). */
export function blob(pts: Pt[]) {
  const n = pts.length;
  const f = (v: number) => Math.round(v * 10) / 10;
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [pts[(i - 1 + n) % n], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]];
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]},${p2[1]}`;
  }
  return d + "Z";
}

export const land = blob([[34, 120], [170, 22], [420, 14], [600, 50], [766, 150], [786, 340], [770, 560], [786, 760], [700, 880], [520, 926], [300, 922], [120, 870], [28, 700], [16, 480], [22, 280]]);

// label: where the district name sits. Canberra's three areas are labelled by their own names instead.
export const districtShapes: { key: District; shapes: string[]; label?: { x: number; y: number; lines: string[] } }[] = [
  {
    key: "molonglo",
    shapes: [blob([[48, 440], [92, 372], [190, 352], [262, 386], [288, 452], [276, 532], [222, 590], [120, 596], [56, 536]])],
    label: { x: 168, y: 336, lines: ["Molonglo Valley"] },
  },
  {
    key: "woden",
    shapes: [blob([[268, 620], [312, 556], [400, 540], [498, 562], [520, 640], [494, 718], [410, 752], [300, 748], [246, 694]])],
    label: { x: 404, y: 784, lines: ["Woden and Weston Creek"] },
  },
  {
    key: "canberra",
    shapes: [
      blob([[384, 130], [420, 76], [500, 66], [558, 108], [556, 172], [494, 208], [420, 194]]),
      blob([[176, 248], [222, 192], [310, 186], [362, 232], [350, 296], [276, 318], [200, 304]]),
      blob([[190, 838], [228, 800], [312, 796], [372, 826], [366, 880], [288, 904], [212, 890]]),
    ],
  },
  {
    key: "nsw",
    shapes: [
      blob([[566, 580], [620, 528], [706, 532], [752, 596], [756, 700], [716, 776], [628, 786], [568, 740], [550, 660]]),
      blob([[70, 120], [110, 76], [210, 70], [270, 104], [250, 146], [150, 162]]),
      blob([[476, 866], [520, 836], [596, 840], [624, 874], [584, 906], [508, 904]]),
    ],
    label: { x: 660, y: 510, lines: ["Nearby NSW"] },
  },
];

/** Where each suburb's house stands. Names sit to the right, or centred underneath when "below" is set. */
export const places: Record<string, { x: number; y: number; below?: boolean }> = {
  "whitlam-act-mortgage-brokers": { x: 132, y: 398 },
  "mortgage-brokers-denman-prospect": { x: 78, y: 466 },
  "mortgage-broker-coombs-3": { x: 178, y: 508 },
  "wright-mortgage-brokers": { x: 116, y: 556 },
  "act-curtin-mortgage-broker": { x: 324, y: 590 },
  "2605-garran-mortgage-broker": { x: 418, y: 626 },
  "woden-act-mortgage-broker": { x: 342, y: 656 },
  "mortgage-broker-2611-weston": { x: 274, y: 706 },
  "mortgage-broker-act-phillip": { x: 404, y: 704 },
  "gungahlin-2912-mortgage-broker": { x: 471, y: 122, below: true },
  "mortgage-brokers-belconnen": { x: 268, y: 238, below: true },
  "mortgage-broker-tuggeranong": { x: 282, y: 838, below: true },
  "queanbeyan-mortgage-broker": { x: 594, y: 594 },
  "2620-tralee-mortgage-brokers": { x: 592, y: 660 },
  "mortgage-brokers-googong-nsw": { x: 628, y: 734 },
  "murrumbateman-mortgage-brokers": { x: 168, y: 100, below: true },
  "mortgage-brokers-nsw-cooma": { x: 548, y: 862, below: true },
};

/** Road signpost for the places that are nowhere near the map. */
export const signpost = {
  x: 680,
  top: 178,
  base: 372,
  planks: [
    { slug: "mortgage-broker-cairns-qld", y: 196, dir: 1 },
    { slug: "wollongong-mortgage-brokers", y: 240, dir: 1 },
    { slug: "mortgage-alice-springs", y: 284, dir: -1 },
  ],
} as const;

export const water = {
  murrumbidgee: "M24,392 C64,470 22,548 52,622 C82,690 150,700 162,770 C172,826 150,880 176,912",
  molonglo: "M24,410 C80,430 110,424 158,432 C210,440 240,424 292,446",
  lake: "M286,446 C308,426 342,440 372,434 C404,428 420,446 452,440 C486,434 512,446 548,438 C572,434 580,456 556,464 C520,476 486,462 452,470 C418,478 396,462 366,468 C334,474 300,474 286,446Z",
};

export const border = "M22,300 C90,250 140,200 214,160 C290,120 340,60 440,44 C520,32 580,60 586,130 C592,220 600,300 640,372 C690,430 720,470 610,500 C540,520 536,600 534,680 C534,760 470,800 440,860 C430,890 420,910 410,924";

export const hills = [
  { x: 372, y: 392, s: 1 },
  { x: 590, y: 404, s: 0.95 },
  { x: 92, y: 742, s: 0.75 },
  { x: 112, y: 806, s: 0.95 },
  { x: 92, y: 846, s: 0.6 },
  { x: 152, y: 250, s: 0.7 },
  { x: 704, y: 846, s: 0.9 },
  { x: 330, y: 110, s: 0.7 },
];

export const trees: Pt[] = [
  [330, 344], [424, 392], [540, 398], [632, 408], [470, 268], [506, 300], [416, 250], [120, 222], [104, 288], [58, 340],
  [130, 700], [202, 650], [224, 770], [136, 840], [420, 830], [452, 806], [660, 822], [742, 812], [640, 870], [300, 60],
  [352, 140], [620, 110], [566, 250], [610, 300], [740, 380], [736, 468], [590, 472], [228, 620], [394, 890], [300, 150],
];
