"use client";

import type { AreaGroup, District } from "@/lib/locations";
import { cn } from "@/lib/utils";
import { animate, useReducedMotion } from "motion/react";
import { Maximize2, Minimize2 } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { act, canberra, H, HOME_SUBURB, islands, lake, landmarks, type Level, mainland, pins, rivers, roads, stateBorders, stateNames, towns, views, W } from "./map-data";

const levels = ["Canberra", "NSW", "Australia"];
const zoomLabel = ["Zoom out to NSW", "Zoom out to Australia", "Back to Canberra"];
const levelOf: Record<District, Level> = { molonglo: 0, woden: 0, canberra: 0, nsw: 1, further: 2 };

/**
 * A map in a window: it opens on Canberra and zooms out to NSW, then Australia.
 * The list is the real navigation for keyboard and screen readers, so the drawing is hidden from them; the zoom buttons are not.
 */
export function AreasMap({ groups, notes = false, children, footer }: { groups: AreaGroup[]; notes?: boolean; children?: React.ReactNode; footer?: React.ReactNode }) {
  const [level, setLevel] = useState<Level>(0);
  const [cam, setCam] = useState(views[0]);
  const [used, setUsed] = useState(false);
  const [place, setPlace] = useState<string | null>(null);
  const running = useRef<{ stop: () => void } | null>(null);
  const still = useReducedMotion();

  const zoomTo = (next: Level) => {
    setUsed(true);
    if (next === level) return;
    setLevel(next);
    running.current?.stop();
    const [a, b] = [cam, views[next]];
    if (still || a.w === b.w) return setCam(b);
    // Even zoom speed, moving around one fixed point, so it feels like a camera pulling back.
    running.current = animate(0, 1, {
      duration: 1.6,
      ease: [0.6, 0, 0.2, 1],
      onUpdate: (t) => {
        if (t >= 1) return setCam(b);
        const w = a.w * (b.w / a.w) ** t;
        const k = (w - a.w) / (b.w - a.w);
        setCam({ w, x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });
      },
    });
  };

  const scale = W / cam.w;
  const onScreen = ([x, y]: [number, number]) => [(x - cam.x) * scale + W / 2, (y - cam.y) * scale + H / 2];
  const show = (on: boolean) => cn("transition-opacity duration-500", on ? "opacity-100" : "pointer-events-none opacity-0");
  const hoverPlace = (slug: string) => ({ onMouseEnter: () => setPlace(slug), onMouseLeave: () => setPlace(null) });
  const [cx, cy] = onScreen(canberra);
  const [tx, ty] = onScreen(landmarks.tower);
  const [px, py] = onScreen(landmarks.parliament);

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-16">
      {children && <div className="lg:self-end">{children}</div>}

      <div className={cn("self-center lg:col-start-2 lg:row-start-1", children ? "max-lg:order-1 lg:row-span-2" : "max-lg:order-first")}>
        <div className="relative mx-auto flex max-w-[640px] flex-col overflow-hidden rounded-3xl border border-line bg-[var(--m-sea)] shadow-[0_30px_80px_-40px_rgb(0_0_0/0.5)]">
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className="block h-auto w-full select-none font-sans">
            <defs>
              <clipPath id="areasLand"><path d={mainland} /></clipPath>
              <radialGradient id="areasLamp">
                <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.6" />
                <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
              </radialGradient>
            </defs>

            <g transform={`translate(${W / 2} ${H / 2}) scale(${scale}) translate(${-cam.x} ${-cam.y})`} className="pointer-events-none [&_path]:[vector-effect:non-scaling-stroke]" strokeLinejoin="round" strokeLinecap="round" fill="none">
              {[mainland, ...islands].map((d) => <path key={d} d={d} fill="var(--m-land)" stroke="var(--m-edge)" strokeWidth="2" />)}
              <g clipPath="url(#areasLand)" stroke="var(--m-border)" strokeWidth="1.5" strokeDasharray="2 6">
                {stateBorders.map((d) => <path key={d} d={d} />)}
              </g>
              <path d={act} fill="var(--m-district)" stroke="var(--m-border)" strokeWidth="2" strokeDasharray="3 7" />
              <g className={show(level === 0)}>
                {towns.map((d) => <path key={d} d={d} fill="var(--m-town)" stroke="var(--m-edge)" strokeWidth="1" />)}
                {roads.map((d) => <path key={d} d={d} stroke="var(--m-road)" strokeWidth="3" />)}
                {rivers.map((d) => <path key={d} d={d} stroke="var(--m-water)" strokeWidth="5" />)}
                <path d={lake} fill="var(--m-water)" stroke="var(--m-water)" strokeWidth="2" />
              </g>
            </g>

            <g className={cn(show(level === 0), "pointer-events-none")}>
              <g transform={`translate(${tx} ${ty})`}>
                <path d="M-40,8 C-22,4 -14,-20 0,-21 C15,-20 22,4 40,8Z" fill="var(--m-hill)" />
                <path d="M-3,-18 L-1,-50 H1 L3,-18Z M-9,-42 h18 v4 h-18Z M-6,-35 h12 v3 h-12Z M-0.8,-64 h1.6 v16 h-1.6Z" fill="var(--m-border)" />
              </g>
              <g transform={`translate(${px} ${py})`}>
                <path d="M-20,6 h40 v5 h-40Z" fill="var(--m-wall)" stroke="var(--m-border)" />
                <path d="M-10,6 L-1,-18 M10,6 L1,-18 M0,-18 V-30" fill="none" stroke="var(--m-border)" strokeWidth="1.8" />
                <path d="M0,-30 h11 v6 h-11Z" fill="var(--m-roof)" />
              </g>
            </g>

            <g className={show(level === 2)}>
              {stateNames.map((s) => {
                const [x, y] = onScreen(s.at);
                return <text key={s.name} x={x} y={y} textAnchor="middle" className="fill-muted text-[20px] tracking-[0.15em] sm:text-[16px]">{s.name}</text>;
              })}
            </g>

            {/* Zoomed out, Canberra is one pin that takes you back in */}
            <g className={cn(show(level > 0), "cursor-pointer")} onClick={() => zoomTo(0)}>
              <circle cx={cx} cy={cy} r="34" fill="url(#areasLamp)" />
              <HomePin x={cx} y={cy} />
              <text x={level === 1 ? cx - 20 : cx + 18} y={level === 1 ? cy - 4 : cy + 22} textAnchor={level === 1 ? "end" : "start"} className={label}>Canberra</text>
            </g>

            {groups.flatMap((g) => g.places).map((p) => {
              const at = pins[p.slug];
              if (!at) return null;
              const [x, y] = onScreen(at.at);
              const lit = place === p.slug;
              const centred = at.dx === 0;
              return (
                <Link key={p.slug} href={`/${p.slug}/`} tabIndex={-1} {...hoverPlace(p.slug)} className={show(level === at.level)}>
                  {Math.hypot(at.dx, at.dy) > 22 && !centred && <path d={`M${x},${y} l${at.dx * 0.86},${at.dy * 0.86}`} stroke="var(--ink)" strokeOpacity="0.5" strokeWidth="1.2" />}
                  <circle cx={x} cy={y} r="30" fill="url(#areasLamp)" className={cn("transition-opacity", lit ? "opacity-100" : "opacity-0")} />
                  {p.slug === HOME_SUBURB ? <HomePin x={x} y={y} /> : <circle cx={x} cy={y} r={lit ? 8 : 6.5} fill={lit ? "var(--glow)" : "var(--m-pin)"} stroke="var(--m-wall)" strokeWidth="2.5" />}
                  <text x={x + at.dx} y={y + at.dy + 6} textAnchor={centred ? "middle" : at.end ? "end" : "start"} className={cn(label, lit && "underline")}>{p.name}</text>
                </Link>
              );
            })}
          </svg>

          <div role="group" aria-label="Map zoom" className="flex border-line bg-bg-elevated/90 p-1.5 backdrop-blur max-sm:order-first max-sm:border-b sm:absolute sm:left-4 sm:top-4 sm:rounded-full sm:border sm:p-1">
            {levels.map((name, i) => (
              <button key={name} type="button" aria-pressed={level === i} onClick={() => zoomTo(i as Level)} className={cn("cursor-pointer rounded-full px-3 py-1.5 text-sm transition-colors max-sm:flex-1 max-sm:py-2.5", level === i ? "bg-ink text-bg" : "text-ink-soft hover:text-ink")}>
                {name}
              </button>
            ))}
          </div>

          <button type="button" onClick={() => zoomTo(((level + 1) % 3) as Level)} className="flex cursor-pointer items-center justify-center gap-2 bg-glow px-4 py-3.5 text-sm font-medium text-[#1a1206] transition-transform sm:absolute sm:bottom-4 sm:right-4 sm:rounded-full sm:py-2.5 sm:shadow-lg sm:hover:scale-105">
            {!used && <span aria-hidden className="absolute inset-0 -z-10 rounded-full bg-glow opacity-60 max-sm:hidden motion-safe:animate-ping [animation-duration:2.2s]" />}
            {level === 2 ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
            {zoomLabel[level]}
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-muted">Simplified map. Locations are approximate.</p>
      </div>

      <div className={cn("lg:col-start-1 lg:self-start", children && "max-lg:order-2")}>
        <ul className="divide-y divide-line border-y border-line">
          {groups.map((g) => {
            const on = levelOf[g.key] === level;
            return (
              <li key={g.key} className={cn("relative py-4 before:absolute before:inset-y-3 before:-left-4 before:w-[3px] before:rounded-full before:bg-glow before:transition-opacity", on ? "before:opacity-100" : "before:opacity-0", notes ? "sm:py-6" : "sm:grid sm:grid-cols-[11rem_1fr] sm:gap-6")}>
                <h3 className="font-display text-2xl leading-tight text-ink">{g.title}</h3>
                <div>
                  {notes && <p className="mt-1 text-ink-soft">{g.note}</p>}
                  <ul className={cn("flex flex-wrap gap-x-5 max-sm:mt-1", notes && "mt-2")}>
                    {g.places.map((p) => (
                      <li key={p.slug} {...hoverPlace(p.slug)}>
                        <Link href={`/${p.slug}/`} onFocus={() => setPlace(p.slug)} onBlur={() => setPlace(null)} className="inline-block py-2 text-ink-soft underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-glow sm:py-1">
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
        {footer}
      </div>
    </div>
  );
}

const label = "fill-ink stroke-[var(--m-land)] text-[23px] font-medium [paint-order:stroke] [stroke-linejoin:round] [stroke-width:5px] sm:text-[18px]";

function HomePin({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0,2 C-5,-8 -13,-13 -13,-22 a13,13 0 0 1 26,0 C13,-13 5,-8 0,2Z" fill="var(--glow)" stroke="var(--m-wall)" strokeWidth="2" />
      <circle cy="-22" r="5" fill="var(--m-wall)" />
    </g>
  );
}
