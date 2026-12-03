import type { CSSProperties } from "react";
import { GumLeaf } from "./shared";

/**
 * A Powerful Owl (Ninox strenua) perched on a gum branch under the moon (original illustration).
 * Idle animation: slow blinks and a slow, watchful head swivel.
 * Animations stop for visitors who prefer reduced motion (see globals.css).
 */
const CHEVRONS = [
  [118, 120], [132, 118], [146, 120],
  [112, 134], [126, 132], [140, 132], [154, 134],
  [116, 148], [130, 146], [144, 148],
  [122, 162], [138, 162],
];

export function PowerfulOwl({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 230" className={className} aria-hidden>
      <defs>
        <radialGradient id="po-moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f6efd6" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f6efd6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="po-eye" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd84a" />
          <stop offset="1" stopColor="#e9a514" />
        </radialGradient>
        <radialGradient id="po-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd84a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffd84a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Moon */}
      <circle cx="214" cy="54" r="60" fill="url(#po-moon)" />
      <circle cx="214" cy="54" r="26" fill="#f3ecd2" />
      <circle cx="205" cy="47" r="5" fill="#e4dbbd" />
      <circle cx="222" cy="62" r="3.5" fill="#e4dbbd" />

      {/* Branch */}
      <path d="M-4,186 C46,178 96,184 150,180 C196,177 236,168 284,150" stroke="#5c4738" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M226,168 C238,186 250,196 266,202" stroke="#5c4738" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M44,182 C36,196 28,204 14,210" stroke="#5c4738" strokeWidth="3" strokeLinecap="round" fill="none" />
      <GumLeaf x={252} y={158} len={44} angle={80} fill="#3e5a4b" vein="#2f4639" />
      <GumLeaf x={262} y={200} len={36} angle={40} fill="#4a6a58" vein="#2f4639" />
      <GumLeaf x={20} y={208} len={38} angle={130} fill="#3e5a4b" vein="#2f4639" />
      <GumLeaf x={40} y={184} len={40} angle={160} fill="#4a6a58" vein="#2f4639" />

      {/* Body */}
      <path d="M98,92 C92,124 94,164 110,184 C124,192 148,192 162,184 C176,164 176,124 170,92 Z" fill="#4b3a31" />
      {/* Cream chest with brown chevrons */}
      <path d="M110,104 C104,132 108,164 122,182 C130,186 140,186 148,182 C162,164 166,132 158,104 Z" fill="#d8ccb6" />
      <path
        d={CHEVRONS.map(([x, y]) => `M${x - 6},${y - 3} L${x},${y + 3} L${x + 6},${y - 3}`).join(" ")}
        stroke="#6b5244" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Wings folded at the sides, with pale bars */}
      <path d="M98,98 C84,130 88,170 108,188 C106,160 104,128 108,100 Z" fill="#3e3029" />
      <path d="M170,98 C184,130 180,170 160,188 C162,160 164,128 160,100 Z" fill="#3e3029" />
      <path d="M92,128 L102,126 M90,144 L102,142 M92,160 L104,158 M176,128 L166,126 M178,144 L166,142 M176,160 L164,158" stroke="#cdbba3" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      {/* Moonlight catching the right edge */}
      <path d="M172,96 C182,126 180,164 162,186" stroke="#c9bfa4" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.45" />
      {/* Tail below the branch */}
      <path d="M122,184 L120,206 L134,210 L148,206 L146,184 Z" fill="#3e3029" />
      {/* Yellow talons gripping the branch */}
      <path d="M120,180 l-3,9 M126,181 l0,9 M132,181 l3,8 M138,181 l-3,8 M144,181 l0,9 M150,180 l3,9" stroke="#e4b73a" strokeWidth="3.4" strokeLinecap="round" />

      {/* Head: swivels slowly */}
      <g className="owl-turn" style={{ transformOrigin: "134px 100px" } as CSSProperties}>
        <path d="M134,34 C164,34 182,54 182,78 C182,100 162,114 134,114 C106,114 86,100 86,78 C86,54 104,34 134,34 Z" fill="#574538" />
        {/* Speckles */}
        <path
          d="M104,56 l3,1 M116,46 l3,1 M134,42 l3,1 M152,46 l3,1 M164,56 l3,1 M98,74 l3,1 M170,74 l3,1 M110,98 l3,1 M158,98 l3,1"
          stroke="#cdbba3" strokeWidth="2" strokeLinecap="round" opacity="0.7"
        />
        <path d="M160,40 C176,48 184,62 182,82" stroke="#c9bfa4" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.45" />
        {/* Face */}
        <ellipse cx="134" cy="80" rx="38" ry="28" fill="#4a392f" />
        {/* Eyes with a soft glow */}
        <circle cx="117" cy="76" r="17" fill="url(#po-glow)" />
        <circle cx="151" cy="76" r="17" fill="url(#po-glow)" />
        <circle cx="117" cy="76" r="10.5" fill="url(#po-eye)" />
        <circle cx="151" cy="76" r="10.5" fill="url(#po-eye)" />
        <circle cx="117" cy="76" r="5.6" fill="#140c18" />
        <circle cx="151" cy="76" r="5.6" fill="#140c18" />
        <circle cx="115" cy="73.6" r="1.8" fill="#fff" opacity="0.9" />
        <circle cx="149" cy="73.6" r="1.8" fill="#fff" opacity="0.9" />
        {/* Eyelids */}
        <ellipse className="bird-blink" cx="117" cy="76" rx="11.5" ry="11.5" fill="#574538" style={{ "--blink": "7s" } as CSSProperties} />
        <ellipse className="bird-blink" cx="151" cy="76" rx="11.5" ry="11.5" fill="#574538" style={{ "--blink": "7s" } as CSSProperties} />
        {/* Brows and beak */}
        <path d="M102,64 C110,60 124,62 130,68 M166,64 C158,60 144,62 138,68" stroke="#3a2c24" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M130,86 L138,86 L134,97 Z" fill="#9a958e" />
      </g>
    </svg>
  );
}
