"use client";

import type { AreaGroup } from "@/lib/locations";
import { cn } from "@/lib/utils";
import { animate, useReducedMotion } from "motion/react";
import { ArrowRight, Maximize2, Plus, RotateCcw } from "lucide-react";
import Link from "next/link";
import { memo, type MouseEvent, useEffect, useRef, useState } from "react";
import { act, canberra, districts, H, HOME_SUBURB, islands, lake, litAt, mainland, nswArea, office, pins, reach, stateBorders, stateNames, views, W } from "./map-data";

type Step = 0 | 1 | 2 | 3;
const steps = [
  { name: "Start", button: "See where we service", line: "It starts at our office in Wright." },
  { name: "Canberra", button: "Live further?", line: "From Gungahlin to Tuggeranong, we help right across Canberra." },
  { name: "NSW", button: "Live even further?", line: "Over the border, and out to the coast." },
  { name: "Australia", button: "", line: "Wherever you are, we can help by phone or video." },
];
// The first two steps share the Canberra view.
const viewOf = (step: Step) => Math.max(0, step - 1);

/**
 * A map that tells a story: a glow spreads from our office to Canberra, then NSW, then Australia, one click at a time.
 * The list is the real navigation for keyboard and screen readers, so the drawing is hidden from them; the buttons are not.
 */
export function AreasMap({ groups, notes = false, children, footer }: { groups: AreaGroup[]; notes?: boolean; children?: React.ReactNode; footer?: React.ReactNode }) {
  const [step, setStep] = useState<Step>(0);
  // One object per frame: the camera, how far the glow has spread, and whether it is still moving.
  const [frame, setFrame] = useState({ ...views[0], glow: 0, moving: false });
  const [place, setPlace] = useState<string | null>(null);
  const running = useRef<{ stop: () => void } | null>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const enquireRef = useRef<HTMLAnchorElement>(null);
  const moveFocus = useRef(false);
  const still = useReducedMotion();
  const [listOpen, setListOpen] = useState(false); // phones only; wider screens always show the list

  useEffect(() => () => running.current?.stop(), []);

  const goTo = (next: Step) => {
    if (next === step) return;
    running.current?.stop();
    const from = frame;
    const to = views[viewOf(next)];
    const forward = next > step;
    const start = forward ? reach[next - 1] : reach[next];
    const end = reach[next];
    const last = { ...to, glow: end, moving: false };
    setStep(next);
    if (still) return setFrame(last);
    setFrame({ ...from, moving: forward });
    running.current = animate(0, 1, {
      duration: forward ? 2.2 : 1.2,
      ease: forward ? [0.45, 0.05, 0.4, 1] : [0.6, 0, 0.2, 1],
      onUpdate: (t) => {
        if (t >= 1) return setFrame(last);
        // Even zoom speed, moving around one fixed point, so it feels like a camera pulling back.
        const w = from.w * (to.w / from.w) ** t;
        const k = from.w === to.w ? t : (w - from.w) / (to.w - from.w);
        setFrame({
          w,
          x: from.x + (to.x - from.x) * k,
          y: from.y + (to.y - from.y) * k,
          glow: start === 0 ? end * t : start * (end / start) ** t,
          moving: forward,
        });
      },
    });
  };

  // "Next" gives way to "Free chat" at the end. Carry keyboard focus across so it is never lost.
  const finished = step === 3 && !frame.moving;
  useEffect(() => {
    if (!moveFocus.current || (step === 3 && !finished)) return;
    moveFocus.current = false;
    (finished ? enquireRef : nextRef).current?.focus({ preventScroll: true });
  }, [step, finished]);

  const press = (e: MouseEvent, next: Step) => {
    if (e.detail > 1) return; // the second half of a double click
    moveFocus.current = e.detail === 0 && (next === 3 || next === 0);
    goTo(next);
  };

  const scale = W / frame.w;
  const view = viewOf(step);
  const onScreen = ([x, y]: [number, number]) => [(x - frame.x) * scale + W / 2, (y - frame.y) * scale + H / 2];
  const places = groups.flatMap((g) => g.places).filter((p) => pins[p.slug]);
  const reached = (slug: string) => slug === HOME_SUBURB || frame.glow >= litAt(pins[slug]);
  const litGroups = step === 0 ? "" : groups.filter((g) => g.places.some((p) => pins[p.slug] && reached(p.slug))).map((g) => g.key).join(" ");
  const [cx, cy] = onScreen(canberra);

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-16">
      {children && <div className="lg:self-end">{children}</div>}

      <div className={cn("self-center lg:col-start-2 lg:row-start-1", children ? "max-lg:order-1 lg:row-span-2" : "max-lg:order-first")}>
        <div className="relative mx-auto flex max-w-[640px] flex-col overflow-hidden rounded-3xl border border-line bg-[var(--m-sea)] shadow-[0_30px_80px_-40px_rgb(0_0_0/0.5)]">
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className="block h-auto w-full select-none font-sans">
            <defs>
              <clipPath id="areasLand"><path d={mainland} /></clipPath>
              <clipPath id="areasSpread"><circle cx={office.x} cy={office.y} r={frame.glow} /></clipPath>
              <clipPath id="areasEdge0">{districts.map((d) => <path key={d.key} d={d.d} />)}</clipPath>
              <clipPath id="areasEdge1"><path d={nswArea} /></clipPath>
              <clipPath id="areasEdge2">{[mainland, ...islands].map((d) => <path key={d} d={d} />)}</clipPath>
              <radialGradient id="areasLamp">
                <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.6" />
                <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
              </radialGradient>
            </defs>

            <g transform={`translate(${W / 2} ${H / 2}) scale(${scale}) translate(${-frame.x} ${-frame.y})`} className="pointer-events-none [&_circle]:[vector-effect:non-scaling-stroke] [&_path]:[vector-effect:non-scaling-stroke]" strokeLinejoin="round" strokeLinecap="round" fill="none">
              {[mainland, ...islands].map((d) => <path key={d} d={d} fill="var(--m-land)" stroke="var(--m-edge)" strokeWidth="2" />)}
              <g clipPath="url(#areasLand)" stroke="var(--m-border)" strokeWidth="1.5" strokeDasharray="2 6">
                {stateBorders.map((d) => <path key={d} d={d} />)}
              </g>

              {/* Australia, then NSW, then Canberra: each is a glowing outline uncovered by the spreading circle */}
              <g className={show(view === 2)} clipPath="url(#areasSpread)">
                {[mainland, ...islands].map((d) => <Outline key={d} d={d} tint />)}
              </g>
              <path d={act} className={show(view > 0)} fill="var(--m-district)" stroke="var(--m-border)" strokeWidth="2" strokeDasharray="3 7" />
              <g className={show(view === 1)} clipPath="url(#areasSpread)"><Outline d={nswArea} tint /></g>
              <g className={show(view === 0)}>
                {districts.map((d) => <path key={d.key} d={d.d} fill="var(--m-district)" fillOpacity="0.55" stroke="var(--m-land)" strokeWidth="3" />)}
                <g clipPath="url(#areasSpread)">
                  {/* Only the outer half of these shows, which leaves one outline around all of Canberra */}
                  {districts.map((d) => <Outline key={d.key} d={d.d} />)}
                  {districts.map((d) => <path key={d.key} d={d.d} fill="var(--m-land)" />)}
                  {districts.map((d) => <path key={d.key} d={d.d} fill="var(--glow)" fillOpacity="0.16" stroke="var(--glow)" strokeOpacity="0.35" strokeWidth="1.2" />)}
                  <path d={lake} fill="var(--m-sea)" />
                </g>
              </g>

              {frame.moving && (
                <g clipPath={`url(#areasEdge${view})`} stroke="var(--glow)">
                  <circle cx={office.x} cy={office.y} r={frame.glow} strokeWidth="26" strokeOpacity="0.25" />
                  <circle cx={office.x} cy={office.y} r={frame.glow} strokeWidth="5" strokeOpacity="0.9" />
                </g>
              )}
            </g>

            <g className={show(view === 2)}>
              {stateNames.map((s) => {
                const [x, y] = onScreen(s.at);
                return <text key={s.name} x={x} y={y} textAnchor="middle" className="fill-muted text-[20px] tracking-[0.15em] sm:text-[16px]">{s.name}</text>;
              })}
            </g>

            {/* Zoomed out, Canberra is one pin that takes you back in */}
            <g className={cn(show(view > 0), "cursor-pointer")} onClick={() => goTo(1)}>
              <circle cx={cx} cy={cy} r="34" fill="url(#areasLamp)" />
              <HomePin x={cx} y={cy} />
              <text x={view === 1 ? cx - 20 : cx + 18} y={view === 1 ? cy - 4 : cy + 22} textAnchor={view === 1 ? "end" : "start"} className={label}>Canberra</text>
            </g>

            {places.map((p) => {
              const { at, dx, dy, end, level, wrap } = pins[p.slug];
              const [x, y] = onScreen(at);
              const lit = place === p.slug;
              const on = view === level && (lit || reached(p.slug));
              const home = p.slug === HOME_SUBURB;
              return (
                <Link key={p.slug} href={`/${p.slug}/`} tabIndex={-1} onMouseEnter={() => setPlace(p.slug)} onMouseLeave={() => setPlace(null)} className={show(on)}>
                  <g transform={`translate(${x} ${y})`}>
                    <g className={cn("transition-transform duration-500 ease-[cubic-bezier(0.34,1.7,0.5,1)]", on ? "scale-100" : "scale-50")}>
                      {Math.hypot(dx, dy) > 22 && dx !== 0 && <path d={`M0,0 l${dx * 0.86},${dy * 0.86}`} stroke="var(--ink)" strokeOpacity="0.5" strokeWidth="1.2" />}
                      {home && step === 0 && <circle r="16" fill="var(--glow)" className="opacity-50 motion-safe:animate-ping [animation-duration:2.2s]" />}
                      <circle r="30" fill="url(#areasLamp)" className={cn("transition-opacity", lit || (home && step === 0) ? "opacity-100" : "opacity-0")} />
                      {home ? <HomePin /> : <circle r={lit ? 8 : 6.5} fill={lit ? "var(--glow)" : "var(--m-pin)"} stroke="var(--m-wall)" strokeWidth="2.5" />}
                      <text x={dx} y={dy + 6} textAnchor={dx === 0 ? "middle" : end ? "end" : "start"} className={cn(label, lit && "underline")}>
                        {wrap ? p.name.split(" ").map((word, i) => <tspan key={word} x={dx} dy={i ? "1em" : "-0.5em"}>{word}</tspan>) : p.name}
                      </text>
                    </g>
                  </g>
                </Link>
              );
            })}
          </svg>

          <div role="group" aria-label="Map steps" className="absolute left-3 top-3 flex rounded-full border border-line bg-bg-elevated/90 px-1.5 sm:left-4 sm:top-4">
            {steps.map((s, i) => (
              <button key={s.name} type="button" aria-label={s.name} title={s.name} aria-pressed={step === i} onClick={() => goTo(i as Step)} className="group grid h-9 w-7 cursor-pointer place-items-center rounded-full">
                <span className={cn("h-2 rounded-full transition-all duration-300", step === i ? "w-4 bg-glow" : i < step ? "w-2 bg-glow/60" : "w-2 bg-muted/40 group-hover:bg-muted")} />
              </button>
            ))}
          </div>

          {/* Both sets of buttons share one spot, so the window never changes height */}
          <div className="grid text-sm font-medium *:[grid-area:1/1] sm:absolute sm:bottom-4 sm:right-4 sm:justify-items-end">
            <button ref={nextRef} type="button" onClick={(e) => press(e, (step + 1) as Step)} className={cn("relative flex cursor-pointer items-center justify-center gap-2 bg-glow px-5 py-3.5 text-[#1a1206] transition-transform sm:rounded-full sm:py-3 sm:shadow-lg sm:hover:scale-105", step === 3 && "invisible")}>
              {step === 0 && <span aria-hidden className="absolute inset-0 -z-10 rounded-full bg-glow opacity-60 max-sm:hidden motion-safe:animate-ping [animation-duration:2.2s]" />}
              <Maximize2 className="size-4" />
              {steps[Math.min(step, 2)].button}
            </button>
            <div className={cn("flex transition-opacity duration-500 sm:gap-2", finished ? "opacity-100" : "invisible opacity-0")}>
              <button type="button" onClick={(e) => press(e, 0)} className="flex cursor-pointer items-center justify-center gap-2 bg-bg-elevated px-5 py-3.5 text-ink max-sm:flex-1 sm:rounded-full sm:border sm:border-line sm:py-3">
                <RotateCcw className="size-4" /> Start again
              </button>
              <Link ref={enquireRef} href="/contact-us/#enquire" className="flex items-center justify-center gap-2 bg-glow px-5 py-3.5 text-[#1a1206] max-sm:flex-1 sm:rounded-full sm:py-3 sm:shadow-lg">
                Free chat <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
        <p aria-live="polite" className="mt-4 text-center text-ink-soft max-sm:min-h-12">{steps[step].line}</p>
        <p className="mt-1 text-center text-xs text-muted">Simplified map. Locations are approximate.</p>
      </div>

      <div className={cn("lg:col-start-1 lg:self-start", children && "max-lg:order-2")}>
        {children && !listOpen && (
          <button type="button" onClick={() => setListOpen(true)} aria-expanded={false} aria-controls="area-list" className="flex min-h-14 w-full cursor-pointer items-center justify-between border-y border-line text-left font-medium text-ink sm:hidden">
            Show all {places.length} areas <Plus className="size-5 text-accent" />
          </button>
        )}
        <div id="area-list" className={cn(children && !listOpen && "max-sm:hidden")}>
          <AreaList groups={groups} notes={notes} lit={litGroups} setPlace={setPlace} />
        </div>
        {footer}
      </div>
    </div>
  );
}

// Kept apart from the map so it does not redraw on every frame of the animation.
const AreaList = memo(function AreaList({ groups, notes, lit, setPlace }: { groups: AreaGroup[]; notes: boolean; lit: string; setPlace: (slug: string | null) => void }) {
  const on = lit.split(" ");
  return (
    <ul className="divide-y divide-line border-y border-line">
      {groups.map((g) => (
        <li key={g.key} className={cn("relative py-4 before:absolute before:inset-y-3 before:-left-4 before:w-[3px] before:origin-top before:rounded-full before:bg-glow before:transition before:duration-500", on.includes(g.key) ? "before:scale-y-100 before:opacity-100" : "before:scale-y-0 before:opacity-0", notes ? "sm:py-6" : "sm:grid sm:grid-cols-[11rem_1fr] sm:gap-6")}>
          <h3 className="font-display text-2xl leading-tight text-ink">{g.title}</h3>
          <div>
            {notes && <p className="mt-1 text-ink-soft">{g.note}</p>}
            <ul className={cn("flex flex-wrap gap-x-5 max-sm:mt-1", notes && "mt-2")}>
              {g.places.map((p) => (
                <li key={p.slug} onMouseEnter={() => setPlace(p.slug)} onMouseLeave={() => setPlace(null)}>
                  <Link href={`/${p.slug}/`} onFocus={() => setPlace(p.slug)} onBlur={() => setPlace(null)} className="inline-block py-2 text-ink-soft underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-glow sm:py-1">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
});

const show = (on: boolean) => cn("transition-opacity duration-500", on ? "opacity-100" : "pointer-events-none opacity-0");
const label = "fill-ink stroke-[var(--m-land)] text-[23px] font-medium [paint-order:stroke] [stroke-linejoin:round] [stroke-width:4px] sm:text-[18px]";

/** A glow made of stacked strokes: much cheaper to animate than a blur. */
function Outline({ d, tint = false }: { d: string; tint?: boolean }) {
  return (
    <g stroke="var(--glow)">
      {tint && <path d={d} fill="var(--glow)" fillOpacity="0.16" stroke="none" />}
      <path d={d} strokeWidth="20" strokeOpacity="0.1" />
      <path d={d} strokeWidth="12" strokeOpacity="0.2" />
      <path d={d} strokeWidth="5" />
    </g>
  );
}

function HomePin({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0,2 C-5,-8 -13,-13 -13,-22 a13,13 0 0 1 26,0 C13,-13 5,-8 0,2Z" fill="var(--glow)" stroke="var(--m-wall)" strokeWidth="2" />
      <circle cy="-22" r="5" fill="var(--m-wall)" />
    </g>
  );
}
