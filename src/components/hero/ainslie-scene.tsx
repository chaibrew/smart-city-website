"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { memo, useRef, useSyncExternalStore, type CSSProperties } from "react";
import {
  balloons,
  bridges,
  civic,
  CX,
  type Light,
  network,
  nodes,
  paradeLamps,
  paths,
  homes,
  canopyPaths,
  rollingHills,
  sparkles,
  suburbs,
  SUN,
  tower,
  towerLights,
  triangleBlocks,
} from "./scene-data";

const VB = "0 0 1600 900";

/** Shade on the side of a building facing away from the sun (sunrise only; invisible at night). */
const shade = { fill: "var(--s-shade)", style: { opacity: "var(--s-shade-o)" } as CSSProperties };
/** Which side of something at x faces away from the sun. */
const awaySide = (x: number) => (x < SUN.x ? "left" : "right");
const svgCls = "absolute inset-0 size-full overflow-visible";

const lampStyle = (l: Light): CSSProperties =>
  ({ "--d": `${l.delay}s`, "--o": l.o ?? 1 }) as CSSProperties;

function Lamps({ lights, cool = false }: { lights: Light[]; cool?: boolean }) {
  return (
    <>
      {lights.map((l, i) => (
        <circle
          key={i}
          className="lamp"
          cx={l.x}
          cy={l.y}
          r={l.r}
          style={lampStyle(l)}
          fill={cool || l.warm === false ? "#d9ecff" : "var(--s-light)"}
        />
      ))}
    </>
  );
}


/** Lake surface y at a given x (top edge), matching paths.lake. */
const lakeTop = (x: number) => (x < 700 ? 578 + (x / 700) * 10 : x > 900 ? 588 - ((x - 900) / 700) * 19 : 588);

const reflectionSources: Light[] = [
  ...bridges.kings.lights,
  ...bridges.commonwealth.lights,
  ...suburbs.filter((s) => s.y > 560 && s.y < 580),
  { x: CX, y: 418, r: 2, delay: 1.7 },
  { x: CX - 20, y: 548, r: 1.5, delay: 1.55 },
  { x: CX + 20, y: 548, r: 1.5, delay: 1.55 },
  { x: tower.x, y: 294, r: 2.5, delay: 2.3 },
];

/** A home: stone walls, terracotta roof, shaded on the side away from the sun. */
function Home({ x, y, w, h, left, roof = "var(--s-roof)" }: { x: number; y: number; w: number; h: number; left: boolean; roof?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="var(--s-stone)" />
      <rect x={left ? x : x + w * 0.6} y={y} width={w * 0.4} height={h} fill="var(--s-shade)" opacity="0.55" />
      <path d={`M${x - h * 0.25},${y} L${x + w / 2},${y - h * 0.7} L${x + w + h * 0.25},${y} Z`} fill={roof} />
    </g>
  );
}

/** Telstra Tower's silhouette, drawn once lit and once clipped for its shaded side. */
function TowerShape() {
  return (
    <>
      <path d={`M${tower.x - 5},${tower.base} L${tower.x - 2.4},284 L${tower.x + 2.4},284 L${tower.x + 5},${tower.base} Z`} />
      <rect x={tower.x - 10} y="256" width="20" height="6" rx="2" />
      <rect x={tower.x - 19} y="263" width="38" height="7" rx="2.5" />
      <rect x={tower.x - 16} y="272" width="32" height="5" rx="2" />
      <rect x={tower.x - 13} y="279" width="26" height="4" rx="2" />
      <rect x={tower.x - 1.6} y="220" width="3.2" height="37" />
      <rect x={tower.x - 0.6} y="194" width="1.2" height="27" />
    </>
  );
}

export const FarLayer = memo(function FarLayer({ play, reduce }: { play: boolean; reduce: boolean }) {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className={svgCls} aria-hidden>
      <defs>
        <radialGradient id="horizon" cx="50%" cy="100%" r="70%">
          <stop offset="0%" stopColor="var(--s-sky-hor)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--s-sky-hor)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sun" cx="18%" cy="88%" r="45%">
          <stop offset="0%" stopColor="var(--s-sun)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--s-sun)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sunHalo">
          <stop offset="0%" stopColor="#fff3d4" stopOpacity="0.95" />
          <stop offset="22%" stopColor="#ffdc9c" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffc27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bmShade" gradientUnits="userSpaceOnUse" x1="1090" y1="0" x2="1250" y2="0">
          <stop offset="0%" stopColor="var(--s-bm-lit)" />
          <stop offset="100%" stopColor="var(--s-bm)" />
        </linearGradient>
        <clipPath id="towerShadeClip">
          <rect x={tower.x} y="0" width="60" height="900" />
        </clipPath>
        <clipPath id="axisShadeClip">
          <rect x={CX - 140} y="0" width="140" height="900" />
        </clipPath>
        <filter id="mistBlur" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect x="-400" y="120" width="2400" height="420" fill="url(#horizon)" />
      <rect x="-400" y="0" width="2400" height="600" fill="url(#sun)" />

      {/* Rising sun behind the ranges (sunrise only) */}
      <g style={{ opacity: "var(--s-sunrise-o)" }}>
        <circle cx={SUN.x} cy={SUN.y} r="210" fill="url(#sunHalo)" />
        <circle cx={SUN.x} cy={SUN.y} r="30" fill="#fff6e2" />
      </g>

      {/* Hot air balloons: sunrise only */}
      <g style={{ opacity: "var(--s-balloon-o)" }}>
        {balloons.map((b, i) => (
          <g
            key={i}
            className={reduce ? "" : "animate-balloon"}
            style={{ "--bx": `${b.bx}px`, "--by": `${b.by}px`, "--bd": `${b.bd}s` } as CSSProperties}
          >
            <g transform={`translate(${b.x} ${b.y}) scale(${b.s})`} opacity={b.o}>
              <path d="M0,-34 C22,-34 30,-16 26,0 C22,14 10,22 6,30 L-6,30 C-10,22 -22,14 -26,0 C-30,-16 -22,-34 0,-34 Z" fill={b.hue[0]} />
              <path d="M0,-34 C10,-34 13,-16 11,0 C9,14 4,22 3,30 L-3,30 C-4,22 -9,14 -11,0 C-13,-16 -10,-34 0,-34 Z" fill={b.hue[1]} />
              <path d="M-26,0 C-22,14 -10,22 -6,30 L6,30 C10,22 22,14 26,0 Z" fill={b.hue[2]} opacity="0.55" />
              <path d="M-5,31 L-4,38 M5,31 L4,38" stroke="#5b4636" strokeWidth="0.8" />
              <rect x="-4.5" y="38" width="9" height="6" rx="1" fill="#6b4f3a" />
            </g>
          </g>
        ))}
      </g>

      <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--s-sky-hor)" stopOpacity="0" />
        <stop offset="100%" stopColor="var(--s-sky-hor)" stopOpacity="0.55" />
      </linearGradient>
      <path d={paths.rangeFar} fill="var(--s-range-far)" />
      <rect x="-200" y="360" width="2000" height="70" fill="url(#haze)" />
      <path d={paths.rangeMid} fill="var(--s-range-mid)" />
      <rect x="-200" y="400" width="2000" height="80" fill="url(#haze)" opacity="0.7" />
      <path d={paths.rangeNear} fill="var(--s-range-near)" />
      <rect x="-200" y="450" width="2000" height="70" fill="url(#haze)" opacity="0.45" />
      {/* Morning mist in the valleys */}
      <g filter="url(#mistBlur)" fill="#fff" style={{ opacity: "calc(var(--s-mist-o) * 0.6)" }}>
        <ellipse cx="330" cy="470" rx="430" ry="9" />
        <ellipse cx="1260" cy="466" rx="400" ry="8" />
      </g>

      {/* Black Mountain and Telstra Tower */}
      <path d={paths.blackMountain} fill="url(#bmShade)" />
      <g filter="url(#mistBlur)" fill="#fff" style={{ opacity: "calc(var(--s-mist-o) * 0.5)" }}>
        <ellipse cx="1060" cy="528" rx="320" ry="10" />
      </g>
      <g data-landmark="telstra-tower" transform={`translate(0 ${tower.dy})`}>
        <g fill="var(--s-tower)">
          <TowerShape />
        </g>
        <g clipPath="url(#towerShadeClip)" {...shade}>
          <TowerShape />
        </g>
        <g filter="url(#glow)">
          <Lamps lights={towerLights} />
          <circle
            className={`lamp ${reduce ? "" : "beacon"}`}
            cx={tower.x}
            cy="194"
            r="2.2"
            fill="#ff4d4d"
            style={{ "--d": "2.4s" } as CSSProperties}
          />
        </g>
      </g>

      {/* South shore and Capital Hill */}
      <path d={paths.southLand} fill="var(--s-south)" />
      <g filter="url(#glow)">
        <Lamps lights={suburbs.filter((s) => s.y < 532)} />
      </g>

      {/* Parliament House */}
      <g data-landmark="parliament-house">
        <path d={`M${CX - 108},507 Q${CX},494 ${CX + 108},507 L${CX + 108},511 L${CX - 108},511 Z`} fill="var(--s-stone-dim)" />
        <path d={`M${CX - 96},506 Q${CX},484 ${CX + 96},506`} fill="none" stroke="var(--s-stone)" strokeWidth="1.6" />
        <rect x={CX - 26} y="500" width="52" height="8" fill="var(--s-stone)" />
        <g clipPath="url(#axisShadeClip)" {...shade}>
          <path d={`M${CX - 108},507 Q${CX},494 ${CX + 108},507 L${CX + 108},511 L${CX - 108},511 Z`} />
          <rect x={CX - 26} y="500" width="52" height="8" />
        </g>
        <g className="lit-stroke" stroke="var(--s-tower)" strokeWidth="1.1" style={{ "--d": "1.7s" } as CSSProperties}>
          <line x1={CX - 20} y1="503" x2={CX} y2="414" />
          <line x1={CX + 20} y1="503" x2={CX} y2="414" />
          <line x1={CX - 8} y1="505" x2={CX} y2="414" />
          <line x1={CX + 8} y1="505" x2={CX} y2="414" />
          <line x1={CX} y1="414" x2={CX} y2="398" />
        </g>
        <path d={`M${CX},398 l13,1.5 l-1,4 l1,3.5 l-13,-1 Z`} fill="var(--s-stone)" />
        <g filter="url(#glow)">
          <Lamps
            lights={[
              { x: CX, y: 414, r: 2.4, delay: 1.7, warm: false },
              ...Array.from({ length: 9 }, (_, i) => ({ x: CX - 80 + i * 20, y: 507, r: 1.1, delay: 1.6 + i * 0.02 })),
            ]}
          />
        </g>
      </g>

      {/* Old Parliament House and the Parliamentary Triangle */}
      <rect x={CX - 42} y="540" width="84" height="11" fill="var(--s-stone)" />
      <rect x={CX - 14} y="536" width="28" height="5" fill="var(--s-stone)" />
      <g clipPath="url(#axisShadeClip)" {...shade}>
        <rect x={CX - 42} y="540" width="84" height="11" />
        <rect x={CX - 14} y="536" width="28" height="5" />
      </g>
      {triangleBlocks.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="var(--s-stone)" />
          <rect x={awaySide(b.x) === "left" ? b.x : b.x + b.w * 0.55} y={b.y} width={b.w * 0.45} height={b.h} {...shade} />
        </g>
      ))}
      <g style={{ opacity: "var(--s-home-o)" }}>
        {homes.filter((h) => !h.near).map((h, i) => (
          <Home key={i} {...h} />
        ))}
      </g>
      <g filter="url(#glow)">
        <Lamps lights={Array.from({ length: 12 }, (_, i) => ({ x: CX - 36 + i * 6.5, y: 546, r: 0.9, delay: 1.5 + i * 0.015 }))} />
        <Lamps lights={suburbs.filter((s) => s.y >= 532 && s.y < 590)} />
        <Lamps
          lights={triangleBlocks.flatMap((b, j) =>
            Array.from({ length: Math.floor(b.w / 5) }, (_, i) => ({ x: b.x + 3 + i * 5, y: b.y + b.h / 2, r: 0.8, delay: 1.5 + j * 0.05 })),
          )}
        />
      </g>

      {/* Mist hanging over the lake shore */}
      <g filter="url(#mistBlur)" fill="#fff" style={{ opacity: "calc(var(--s-mist-o) * 0.45)" }}>
        <ellipse cx="420" cy="566" rx="460" ry="9" />
        <ellipse cx="1240" cy="562" rx="420" ry="8" />
      </g>
    </svg>
  );
});

/**
 * The far end of Anzac Parade, from the lake shore to where the parade (on the near layer) starts. The near layer
 * moves further than this one as you scroll, opening a gap; this stretch fills it, narrowing towards the lake so the
 * perspective holds, with its lamps carried on. `gap` is how far apart the two layers are, in CSS pixels.
 */
const SHORE = 603;
const TOP_HALF = 14; // half-width of the parade's far end
const REACH_LAMPS = Array.from({ length: 18 }, (_, k) => SHORE + 4 + k * 6.5);
function reach(gapPx: number, svg: SVGSVGElement | null | undefined) {
  const scale = svg && svg.clientWidth ? svg.clientWidth / 1600 : 1;
  const d = Math.max(0, gapPx / scale); // gap in drawing units
  const join = 606 + d; // where the parade's far end now sits
  const shoreHalf = TOP_HALF - Math.min(8, d * 0.1);
  const half = (y: number) =>
    y <= join ? shoreHalf + ((TOP_HALF - shoreHalf) * (y - SHORE)) / Math.max(1, join - SHORE) : TOP_HALF + 0.464 * (y - join);
  return { join, half };
}
function ParadeReach({ gap }: { gap: MotionValue<number> }) {
  const ref = useRef<SVGGElement>(null);
  const strip = (k: number) => (g: number) => {
    const { join, half } = reach(g, ref.current?.ownerSVGElement);
    const b = 760;
    const w = (y: number) => Math.round(half(y) * k * 10) / 10;
    return `M${CX - w(SHORE)},${SHORE} L${CX + w(SHORE)},${SHORE} L${CX + w(join)},${join} L${CX + w(b)},${b} L${CX - w(b)},${b} L${CX - w(join)},${join} Z`;
  };
  const grass = useTransform(gap, strip(1));
  const gravel = useTransform(gap, strip(6 / 14));
  return (
    <g ref={ref}>
      <motion.path d={grass} fill="var(--s-grass)" />
      <motion.path d={gravel} fill="var(--s-gravel)" />
      <g filter="url(#glow2)">
        {REACH_LAMPS.map((y, i) => (
          <ReachLamp key={i} y={y} gap={gap} svg={ref} />
        ))}
      </g>
    </g>
  );
}
/** A pair of lamps at a fixed distance from the shore, set just outside the parade's edge; hidden under the parade. */
function ReachLamp({ y, gap, svg }: { y: number; gap: MotionValue<number>; svg: React.RefObject<SVGGElement | null> }) {
  const at = (side: number) => (g: number) => {
    const { half } = reach(g, svg.current?.ownerSVGElement);
    return CX + side * (half(y) + 1);
  };
  const left = useTransform(gap, at(-1));
  const right = useTransform(gap, at(1));
  // Shrink with distance like the parade's own lamps, and only show in the open gap.
  const r = useTransform(gap, (g) => (y < reach(g, svg.current?.ownerSVGElement).join - 3 ? 1.1 + 0.5 * ((y - SHORE) / 140) : 0));
  const style = { "--d": "1.4s" } as CSSProperties;
  return (
    <>
      <motion.circle className="lamp" cx={left} cy={y} r={r} fill="var(--s-light)" style={style} />
      <motion.circle className="lamp" cx={right} cy={y} r={r} fill="var(--s-light)" style={style} />
    </>
  );
}

export const MidLayer = memo(function MidLayer({ reduce, linesProgress, gap }: { reduce: boolean; linesProgress: boolean; gap?: MotionValue<number> }) {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className={svgCls} aria-hidden>
      <defs>
        <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--s-lake-hi)" />
          <stop offset="100%" stopColor="var(--s-lake)" />
        </linearGradient>
        <clipPath id="lakeClip">
          <path d={paths.lake} />
        </clipPath>
        <filter id="ripple" x="-10%" y="-50%" width="120%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.22" numOctaves="2" seed="7" result="n">
            {!reduce && (
              <animate attributeName="baseFrequency" dur="9s" values="0.012 0.22;0.016 0.3;0.012 0.22" repeatCount="indefinite" />
            )}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
        <filter id="glow2" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="glint">
          <stop offset="0%" stopColor="#ffe9b0" stopOpacity="1" />
          <stop offset="40%" stopColor="#f7b955" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#f0a040" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="net" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="var(--s-net)" stopOpacity="0.2" />
          <stop offset="50%" stopColor="var(--s-net)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--s-net)" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      <path d={paths.lake} fill="url(#lake)" />
      {/* Morning mist on the lake */}
      <ellipse cx={CX} cy="590" rx="900" ry="12" fill="#ffffff" style={{ opacity: "calc(var(--s-mist-o) * 0.5)" }} />
      {/* The sun's reflection and glitter on the water (sunrise only) */}
      <g clipPath="url(#lakeClip)" style={{ opacity: "var(--s-sunrise-o)" }}>
        <ellipse cx={SUN.x} cy="596" rx="150" ry="16" fill="url(#glint)" />
        {sparkles.map((p, i) => (
          <rect
            key={i}
            x={p.x}
            y={p.y}
            width={p.w}
            height="1.1"
            rx="0.5"
            fill="#fffaf0"
            className={reduce ? "" : "animate-twinkle"}
            style={{ opacity: p.o, "--o": p.o, "--tw": `${p.tw}s` } as CSSProperties}
          />
        ))}
      </g>

      {/* Reflections: light streaks below each lit point on the far shore, rippled */}
      <g clipPath="url(#lakeClip)">
        <g filter="url(#ripple)">
          {reflectionSources.map((l, i) => {
            const top = lakeTop(l.x);
            const len = l.x === tower.x ? 28 : 6 + (l.r ?? 1) * 6;
            return (
              <rect
                key={i}
                className="lamp reflection"
                x={l.x - Math.max((l.r ?? 1) * 0.8, 0.9)}
                y={top + 1}
                width={Math.max((l.r ?? 1) * 1.6, 1.8)}
                rx="0.9"
                height={len}
                fill={l.warm === false ? "#cfe4ff" : "var(--s-light)"}
                style={{ "--d": `${l.delay + 0.25}s`, "--o": 0.4 } as CSSProperties}
              />
            );
          })}
        </g>
      </g>

      {/* Bridges */}
      <g stroke="var(--s-stone-dim)" strokeWidth="2.2" fill="none">
        <path d={bridges.kings.d} />
        <path d={bridges.commonwealth.d} />
      </g>
      <g filter="url(#glow2)">
        <Lamps lights={bridges.kings.lights} />
        <Lamps lights={bridges.commonwealth.lights} />
      </g>

      {/* North shore */}
      <path d={paths.northLand} fill="var(--s-north)" />
      {/* Rolling hills and valleys (sunrise only) */}
      <g style={{ opacity: "var(--s-sunrise-o)" }}>
        {rollingHills.map((h, i) => (
          <path key={i} d={h.d} fill={h.fill} />
        ))}
      </g>

      {gap && <ParadeReach gap={gap} />}

      {/* Civic */}
      <g data-landmark="civic">
        {civic.map((t, i) => (
          <g key={i}>
            <rect x={t.x} y={t.base - t.h} width={t.w} height={t.h} fill="var(--s-civic)" />
            <rect x={t.x + Math.round(t.w * 0.55)} y={t.base - t.h} width={t.w - Math.round(t.w * 0.55)} height={t.h} {...shade} />
          </g>
        ))}
        <g filter="url(#glow2)">
          {civic.map((t, i) => (
            <g key={i}>
              {t.windows.map((w, j) => (
                <rect
                  key={j}
                  className="lamp window"
                  x={w.x}
                  y={w.y}
                  width="1.6"
                  height="1.6"
                  fill={w.warm ? "var(--s-light)" : "#d9ecff"}
                  style={lampStyle(w)}
                />
              ))}
            </g>
          ))}
        </g>
      </g>

      {/* Network lines between landmarks */}
      <g style={{ opacity: "var(--s-net-o)" }}>
        {network.map((d, i) => (
          <g key={i}>
            <motion.path
              d={d}
              fill="none"
              stroke="url(#net)"
              strokeWidth="1.1"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={linesProgress ? { pathLength: 1, opacity: 1 } : undefined}
              transition={{ duration: 1.1, delay: i * 0.09, ease: [0.65, 0, 0.35, 1] }}
            />
            {!reduce && linesProgress && (
              <path
                d={d}
                fill="none"
                stroke="var(--s-net)"
                strokeWidth="2"
                strokeLinecap="round"
                className="packet"
                style={{ animationDelay: `${1.4 + i * 0.7}s` } as CSSProperties}
                pathLength={100}
              />
            )}
          </g>
        ))}
        {Object.values(nodes).map((n, i) => (
          <motion.circle
            key={i}
            cx={n.x}
            cy={n.y}
            r="3"
            fill="var(--s-net)"
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={linesProgress ? { scale: 1, opacity: 1 } : undefined}
            transition={{ delay: 0.3 + i * 0.06, duration: 0.4 }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
        ))}
      </g>
    </svg>
  );
});

const noSubscribe = () => () => {};
/** True only in the browser after hydration, so heavy decoration stays out of the server HTML. */
const useIsClient = () => useSyncExternalStore(noSubscribe, () => true, () => false);

export const NearLayer = memo(function NearLayer({ reduce }: { reduce: boolean }) {
  const isClient = useIsClient();
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className={svgCls} aria-hidden>
      <defs>
        <radialGradient id="flood" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stopColor="var(--s-light)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--s-light)" stopOpacity="0" />
        </radialGradient>
        <clipPath id="memorialShadeClip">
          <rect x={CX - 140} y="0" width="140" height="900" />
        </clipPath>
        <filter id="glow3" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Suburbs north of the lake: Reid, Braddon, Campbell */}
      <g filter="url(#glow3)">
        <Lamps lights={suburbs.filter((s) => s.y >= 606)} />
      </g>

      {/* Anzac Parade */}
      <path d={paths.parade} fill="var(--s-grass)" />
      <path d={paths.paradeGravel} fill="var(--s-gravel)" />
      <g filter="url(#glow3)">
        <Lamps lights={paradeLamps} />
      </g>

      {/* Sunrise only: suburbs (streets, homes, backyard trees, shops, ovals), belts of gum canopy, and Anzac Parade's avenue of trees.
          Drawn in the browser after load: it is several hundred KB of shapes, so it stays out of the HTML. */}
      <g style={{ opacity: "var(--s-home-o)" }}>
        {isClient && canopyPaths.map((p, i) => (
          <path key={i} d={p.d} fill={p.fill} opacity={p.opacity} />
        ))}
      </g>

      {/* Australian War Memorial */}
      <g data-landmark="war-memorial">
        <ellipse className="lamp" cx={CX} cy="790" rx="160" ry="50" fill="url(#flood)" style={{ "--d": "0.3s" } as CSSProperties} />
        <rect x={CX - 112} y="806" width="224" height="22" fill="var(--s-stone-dim)" />
        <rect x={CX - 64} y="790" width="128" height="38" fill="var(--s-stone)" />
        <rect x={CX - 64} y="790" width="128" height="4" fill="var(--s-stone-dim)" />
        <rect x={CX - 22} y="760" width="44" height="32" fill="var(--s-stone)" />
        <path d={`M${CX - 21},762 Q${CX},722 ${CX + 21},762 Z`} fill="#4f8c86" />
        <rect x={CX - 1} y="728" width="2" height="7" fill="var(--s-stone)" />
        <rect x={CX - 40} y="798" width="80" height="8" fill="#5a7f8f" opacity="0.6" />
        <g clipPath="url(#memorialShadeClip)" {...shade}>
          <rect x={CX - 112} y="806" width="224" height="22" />
          <rect x={CX - 64} y="790" width="128" height="38" />
          <rect x={CX - 22} y="760" width="44" height="32" />
        </g>
        <g filter="url(#glow3)">
          <Lamps
            lights={[
              ...Array.from({ length: 11 }, (_, i) => ({ x: CX - 100 + i * 20, y: 816, r: 1.3, delay: 0.3 + Math.abs(i - 5) * 0.02 })),
              ...Array.from({ length: 7 }, (_, i) => ({ x: CX - 54 + i * 18, y: 822, r: 1.1, delay: 0.32 })),
              { x: CX, y: 776, r: 2.4, delay: 0.25 },
            ]}
          />
        </g>
      </g>
    </svg>
  );
});

export const ForegroundTrees = memo(function ForegroundTrees() {
  // Gum canopy around the lookout, framing the view.
  const blobs: [number, number, number][] = [
    [-20, 720, 120], [60, 650, 110], [140, 760, 120], [240, 820, 100], [340, 880, 80], [450, 905, 70],
    [560, 925, 60], [1040, 925, 60], [1150, 905, 70], [1260, 880, 80], [1360, 820, 100], [1460, 760, 120],
    [1540, 660, 110], [1620, 720, 120], [680, 945, 40], [920, 945, 40],
  ];
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className={svgCls} aria-hidden>
      <g fill="var(--s-fg-tree)">
        {blobs.map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} />
            <circle cx={x + r * 0.55} cy={y - r * 0.35} r={r * 0.6} />
            <circle cx={x - r * 0.5} cy={y - r * 0.25} r={r * 0.55} />
          </g>
        ))}
        <rect x="0" y="880" width="1600" height="20" />
      </g>

    </svg>
  );
});

export type SceneMotion = { far: MotionValue<number>; mid: MotionValue<number>; near: MotionValue<number> };
