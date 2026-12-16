"use client";

import type { AreaGroup, District } from "@/lib/locations";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { border, districtShapes, H, hills, land, places, signpost, trees, W, water } from "./map-data";

const HOME_SUBURB = "wright-mortgage-brokers";

/**
 * The district list is the real navigation: keyboard, screen reader and search all use it.
 * The map next to it is a pointer-only extra, so it is hidden from assistive technology and the tab order.
 */
export function AreasMap({ groups, notes = false, children, footer }: { groups: AreaGroup[]; notes?: boolean; children?: React.ReactNode; footer?: React.ReactNode }) {
  const [hover, setHover] = useState<District | null>(null); // mouse or keyboard
  const [picked, setPicked] = useState<District | null>(null); // tap or click
  const [place, setPlace] = useState<string | null>(null);
  const active = hover ?? picked;
  const tapped = groups.find((g) => g.key === picked);
  const names = Object.fromEntries(groups.flatMap((g) => g.places.map((p) => [p.slug, p.name])));

  const onGroup = (key: District) => ({
    onPointerEnter: (e: PointerEvent) => e.pointerType === "mouse" && setHover(key),
    onPointerLeave: (e: PointerEvent) => e.pointerType === "mouse" && setHover(null),
  });
  const onPlace = (slug: string) => ({
    onPointerEnter: (e: PointerEvent) => e.pointerType === "mouse" && setPlace(slug),
    onPointerLeave: (e: PointerEvent) => e.pointerType === "mouse" && setPlace(null),
  });
  const pick = (key: District) => setPicked((p) => (p === key ? null : key));
  const dim = (key: District) => cn("transition-opacity duration-300", active && active !== key && "opacity-45");

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-16">
      {children && <div className="lg:self-end">{children}</div>}
      <div className={cn("lg:col-start-1 lg:self-start", children && "max-lg:order-2")}>
        <ul className="divide-y divide-line border-y border-line">
          {groups.map((g) => (
            <li
              key={g.key}
              {...onGroup(g.key)}
              onFocus={() => setHover(g.key)}
              onBlur={() => setHover(null)}
              className={cn("relative py-4 before:absolute before:inset-y-3 before:-left-4 before:w-[3px] before:rounded-full before:bg-glow before:opacity-0 before:transition-opacity", active === g.key && "before:opacity-100", dim(g.key), notes ? "sm:py-6" : "sm:grid sm:grid-cols-[11rem_1fr] sm:gap-6")}
            >
              <h3 className="font-display text-2xl leading-tight text-ink">{g.title}</h3>
              <div>
                {notes && <p className="mt-1 text-ink-soft">{g.note}</p>}
                <ul className={cn("flex flex-wrap gap-x-5 max-sm:mt-1", notes && "mt-2")}>
                  {g.places.map((p) => (
                    <li key={p.slug} {...onPlace(p.slug)}>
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
        {footer}
      </div>

      <div aria-hidden className={cn("self-center lg:col-start-2 lg:row-start-1", children ? "max-lg:order-1 lg:row-span-2" : "max-lg:order-first")}>
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[620px] select-none font-sans">
          <defs>
            <radialGradient id="areasLamp">
              <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
            </radialGradient>
            <clipPath id="areasLand"><path d={land} /></clipPath>
          </defs>

          <path d={land} fill="var(--m-land)" stroke="var(--m-edge)" strokeOpacity="0.5" strokeWidth="2" onClick={() => setPicked(null)} />

          {/* Scenery sits under the districts and ignores the pointer */}
          <g className="pointer-events-none" clipPath="url(#areasLand)">
            {hills.map((h) => (
              <g key={`${h.x}-${h.y}`} transform={`translate(${h.x} ${h.y}) scale(${h.s})`}>
                <path d="M-58,0 C-34,-6 -22,-44 0,-46 C24,-44 34,-8 58,0 C30,7 -30,7 -58,0Z" fill="var(--m-hill)" />
                <path d="M-58,0 C-34,-6 -22,-44 0,-46 C-6,-28 -16,-8 -22,4 C-38,4 -50,2 -58,0Z" fill="var(--m-hill-lit)" />
              </g>
            ))}
            {trees.map(([x, y]) => (
              <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
                <rect x="-1.2" y="-2" width="2.4" height="9" fill="var(--m-post)" />
                <ellipse cx="0" cy="-7" rx="6.5" ry="8" fill="var(--m-tree)" />
              </g>
            ))}
            <g clipPath="url(#areasLand)">
              <path d={border} fill="none" stroke="var(--m-border)" strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" />
            </g>
          </g>

          {districtShapes.map((d) => (
            <g key={d.key} {...onGroup(d.key)} onClick={() => pick(d.key)} className="cursor-pointer">
              {d.shapes.map((s) => (
                <path key={s} d={s} fill={active === d.key ? "var(--m-district-on)" : "var(--m-district)"} stroke={active === d.key ? "var(--glow)" : "var(--m-edge)"} strokeWidth={active === d.key ? 3 : 1.5} className="transition-[fill,stroke] duration-300" />
              ))}
            </g>
          ))}

          <g className="pointer-events-none" clipPath="url(#areasLand)">
            <path d={water.murrumbidgee} fill="none" stroke="var(--m-water)" strokeWidth="7" strokeLinecap="round" />
            <path d={water.molonglo} fill="none" stroke="var(--m-water)" strokeWidth="5" strokeLinecap="round" />
            <path d={water.lake} fill="var(--m-water)" />
          </g>
          <Landmarks />

          {districtShapes.map((d) => (
            <g key={d.key} {...onGroup(d.key)} className={dim(d.key)}>
              {d.label && (
                <text x={d.label.x} y={d.label.y} textAnchor="middle" onClick={() => pick(d.key)} className="cursor-pointer fill-ink stroke-[var(--m-land)] font-display text-[40px] [paint-order:stroke] [stroke-width:6px] sm:text-[30px]">
                  {d.label.lines[0]}
                </text>
              )}
              {groups.find((g) => g.key === d.key)?.places.map((p) => (
                <Suburb key={p.slug} slug={p.slug} name={p.name} lit={active === d.key || place === p.slug} strong={place === p.slug} hover={onPlace(p.slug)} pick={() => pick(d.key)} />
              ))}
            </g>
          ))}

          <g {...onGroup("further")} className={dim("further")}>
            <rect x={signpost.x - 4} y={signpost.top} width="8" height={signpost.base - signpost.top} rx="3" fill="var(--m-post)" />
            <ellipse cx={signpost.x} cy={signpost.base} rx="26" ry="6" fill="var(--m-hill)" />
            <text x={signpost.x} y={signpost.top - 18} textAnchor="middle" onClick={() => pick("further")} className="cursor-pointer fill-ink stroke-[var(--m-land)] font-display text-[40px] [paint-order:stroke] [stroke-width:6px] sm:text-[30px]">Further away</text>
            {signpost.planks.map((p) => {
              const on = active === "further" || place === p.slug;
              return (
                <Link key={p.slug} href={`/${p.slug}/`} tabIndex={-1} {...onPlace(p.slug)}>
                  <path
                    d={p.dir > 0 ? `M${signpost.x - 70},${p.y - 17} h128 l17,17 l-17,17 h-128Z` : `M${signpost.x + 70},${p.y - 17} h-128 l-17,17 l17,17 h128Z`}
                    fill={on ? "var(--glow)" : "var(--m-plank)"} stroke="var(--m-post)" strokeWidth="1.5" className="transition-[fill] duration-300"
                  />
                  <text x={signpost.x + p.dir * -2} y={p.y + 6.5} textAnchor="middle" className={cn("text-[19px] font-medium", on ? "fill-[#1a1206]" : "fill-ink")}>{names[p.slug]}</text>
                </Link>
              );
            })}
          </g>
        </svg>
        {/* Phones: the small names don't fit on the map, so a tap lists that district's suburbs right here */}
        <div className="mt-4 min-h-28 rounded-2xl border border-line bg-bg-elevated p-4 sm:hidden">
          {tapped ? (
            <>
              <p className="font-display text-2xl leading-tight text-ink">{tapped.title}</p>
              <div className="mt-1 flex flex-wrap gap-x-5">
                {tapped.places.map((p) => (
                  <Link key={p.slug} href={`/${p.slug}/`} tabIndex={-1} className="py-2.5 text-ink underline decoration-glow/60 underline-offset-4">{p.name}</Link>
                ))}
              </div>
            </>
          ) : (
            <p className="text-ink-soft">Tap a district on the map to see its suburbs.</p>
          )}
        </div>
        <p className="mt-3 text-center text-xs text-muted">Illustration only, not to scale.</p>
      </div>
    </div>
  );
}

/** A little house and its name. On phones only the bigger names fit, so the rest appear in the list. */
function Suburb({ slug, name, lit, strong, hover, pick }: { slug: string; name: string; lit: boolean; strong: boolean; hover: object; pick: () => void }) {
  const at = places[slug];
  if (!at) return null;
  const { x, y, below } = at;
  return (
    <Link
      href={`/${slug}/`}
      tabIndex={-1}
      {...hover}
      onClick={(e) => {
        // On phones a tap picks the district instead of jumping to a page whose name may not be showing.
        if (!window.matchMedia("(min-width: 640px)").matches) {
          e.preventDefault();
          pick();
        }
      }}
    >
      <circle cx={x} cy={y - 4} r="30" fill="url(#areasLamp)" className={cn("transition-opacity duration-300", lit ? "opacity-100" : "opacity-0")} />
      {slug === HOME_SUBURB ? (
        <g>
          <path d={`M${x},${y + 10} C${x - 5},${y} ${x - 14},${y - 6} ${x - 14},${y - 16} a14,14 0 0 1 28,0 C${x + 14},${y - 6} ${x + 5},${y} ${x},${y + 10}Z`} fill="var(--glow)" stroke="var(--m-land)" strokeWidth="2" />
          <circle cx={x} cy={y - 16} r="5.5" fill="var(--m-land)" />
        </g>
      ) : (
        <g>
          <rect x={x - 9} y={y - 6} width="18" height="13" fill="var(--m-wall)" />
          <path d={`M${x - 13},${y - 5} L${x},${y - 17} L${x + 13},${y - 5}Z`} fill="var(--m-roof)" />
          <rect x={x - 3} y={y - 2} width="6" height="6" fill={lit ? "var(--glow)" : "var(--m-window)"} className="transition-[fill] duration-300" />
        </g>
      )}
      <text
        x={below ? x : x + 20}
        y={below ? y + 34 : y + 5}
        textAnchor={below ? "middle" : "start"}
        className={cn("fill-ink font-medium", below ? "text-[28px] sm:text-[21px]" : "text-[20px] max-sm:hidden", strong && "underline")}
      >
        {name}
      </text>
    </Link>
  );
}

/** Telstra Tower on Black Mountain, Parliament House and the city, as in the hero. */
function Landmarks() {
  return (
    <g className="pointer-events-none">
      <g fill="var(--m-border)">
        <path d="M369,350 L371,306 L373,306 L375,350Z" />
        <rect x="362" y="318" width="20" height="5" rx="2" />
        <rect x="365" y="326" width="14" height="4" rx="2" />
        <rect x="371.2" y="288" width="1.6" height="20" />
      </g>
      {[[446, 398, 13, 24], [462, 390, 14, 32], [479, 402, 12, 20], [494, 394, 13, 28], [510, 405, 12, 17]].map(([x, y, w, h]) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={h} fill="var(--m-wall)" />
          <rect x={x + 3} y={y + 5} width="3" height="3" fill="var(--m-window)" />
          <rect x={x + 7.5} y={y + 11} width="3" height="3" fill="var(--m-window)" />
        </g>
      ))}
      <path d="M400,516 Q440,492 480,516Z" fill="var(--m-hill)" />
      <path d="M418,506 h44 v5 h-44Z" fill="var(--m-wall)" />
      <path d="M430,506 L439,478 M450,506 L441,478 M440,478 V466" fill="none" stroke="var(--m-border)" strokeWidth="1.8" />
      <path d="M440,466 h11 v6 h-11Z" fill="var(--m-roof)" />
    </g>
  );
}
