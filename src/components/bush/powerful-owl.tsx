import type { CSSProperties } from "react";
import { INK, InkStem, Inked } from "./shared";

/** Where the talons grip, as a fraction of the drawing's height (perch line y = 184 in a 30..212 viewBox). */
export const OWL_PERCH = (184 - 30) / 182;

const CHEVRONS = [
  [118, 120], [132, 118], [146, 120],
  [112, 134], [126, 132], [140, 132], [154, 134],
  [116, 148], [130, 146], [144, 148],
  [122, 162], [138, 162], [130, 174],
];

const HEAD = "M134,34 C164,34 182,54 182,78 C182,100 162,114 134,114 C106,114 86,100 86,78 C86,54 104,34 134,34 Z";

/**
 * A Powerful Owl (Ninox strenua) in the style of a natural-history plate (original illustration),
 * perched on whatever edge it is placed on. Calm idle: slow blinks and an occasional slow head turn.
 * Animations stop for visitors who prefer reduced motion (see globals.css).
 */
export function PowerfulOwl({ className }: { className?: string }) {
  return (
    <svg viewBox="80 30 108 182" className={className} aria-hidden>
      {/* Tail hanging over the edge */}
      <Inked d="M122,182 L120,206 L134,210 L148,206 L146,182 Z" fill="#584536" />
      <path d="M124,192 L144,192 M123,200 L145,200" stroke={INK} strokeWidth="0.6" opacity="0.6" />

      {/* Body */}
      <Inked d="M98,92 C92,124 94,164 110,184 C124,192 148,192 162,184 C176,164 176,124 170,92 Z" fill="#6f5644" />
      {/* Pale chest with bold brown chevrons */}
      <Inked d="M110,104 C104,132 108,164 122,182 C130,186 140,186 148,182 C162,164 166,132 158,104 Z" fill="#e3d6be" />
      <path
        d={CHEVRONS.map(([x, y]) => `M${x - 6},${y - 3} L${x},${y + 3} L${x + 6},${y - 3}`).join(" ")}
        stroke="#6b5244" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0.8 0.6)"
      />
      <path
        d={CHEVRONS.map(([x, y]) => `M${x - 6},${y - 3} L${x},${y + 3} L${x + 6},${y - 3}`).join(" ")}
        stroke={INK} strokeWidth="0.5" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"
      />
      {/* Wings folded at the sides, barred */}
      <Inked d="M98,98 C84,130 88,170 108,188 C106,160 104,128 108,100 Z" fill="#584536" />
      <Inked d="M170,98 C184,130 180,170 160,188 C162,160 164,128 160,100 Z" fill="#584536" />
      <path d="M92,128 L102,126 M90,144 L102,142 M92,160 L104,158 M96,174 L106,172 M176,128 L166,126 M178,144 L166,142 M176,160 L164,158 M172,174 L162,172" stroke="#d9c8ac" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />

      {/* Yellow talons curling over the edge (perch line y = 184) */}
      <InkStem d="M120,180 C118,184 118,188 121,190 M127,181 C126,185 126,188 129,190 M134,181 C134,185 135,188 138,189 M141,181 C141,185 142,188 145,189 M148,180 C149,184 150,187 153,188" w={2.4} color="#e0b847" />

      {/* Head: turns slowly now and then */}
      <g className="owl-turn" style={{ transformOrigin: "134px 100px" } as CSSProperties}>
        <Inked d={HEAD} fill="#6a5242" />
        {/* Fine barring on the crown */}
        <path
          d="M104,56 l3,1.5 l3,-1.5 M116,46 l3,1.5 l3,-1.5 M131,42 l3,1.5 l3,-1.5 M146,46 l3,1.5 l3,-1.5 M158,56 l3,1.5 l3,-1.5 M96,72 l3,1.5 l3,-1.5 M166,72 l3,1.5 l3,-1.5 M108,98 l3,1.5 l3,-1.5 M154,98 l3,1.5 l3,-1.5"
          stroke="#d9c8ac" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.8"
        />
        {/* Face */}
        <Inked d="M96,80 C96,62 114,52 134,52 C154,52 172,62 172,80 C172,98 154,108 134,108 C114,108 96,98 96,80 Z" fill="#5e4839" width={0.8} />
        {/* Big yellow eyes */}
        <circle cx="117" cy="76" r="10.5" fill="#f0c13d" stroke={INK} strokeWidth="0.8" />
        <circle cx="151" cy="76" r="10.5" fill="#f0c13d" stroke={INK} strokeWidth="0.8" />
        <circle cx="117" cy="76" r="5.8" fill="#140c18" />
        <circle cx="151" cy="76" r="5.8" fill="#140c18" />
        <circle cx="115" cy="73.4" r="1.9" fill="#fff" opacity="0.9" />
        <circle cx="149" cy="73.4" r="1.9" fill="#fff" opacity="0.9" />
        {/* Eyelids */}
        <ellipse className="bird-blink" cx="117" cy="76" rx="11.5" ry="11.5" fill="#6a5242" style={{ "--blink": "7.5s" } as CSSProperties} />
        <ellipse className="bird-blink" cx="151" cy="76" rx="11.5" ry="11.5" fill="#6a5242" style={{ "--blink": "7.5s" } as CSSProperties} />
        {/* Brows and beak */}
        <path d="M102,64 C110,60 124,62 130,68 M166,64 C158,60 144,62 138,68" stroke={INK} strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <Inked d="M130,86 L138,86 L134,97 Z" fill="#a8a299" width={0.7} />
      </g>
    </svg>
  );
}
