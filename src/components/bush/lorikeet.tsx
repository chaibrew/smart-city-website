import type { CSSProperties } from "react";
import { INK, InkStem, Inked } from "./shared";

/** Where the feet grip, as a fraction of the drawing's height (the perch line is y = 150 in a 16..212 viewBox). */
export const LORIKEET_PERCH = (150 - 16) / 196;

// Rows of small feather scallops, drawn in ink over a wash.
export function scallops(x0: number, x1: number, y0: number, y1: number, step: number, size: number) {
  const out: string[] = [];
  let row = 0;
  for (let y = y0; y <= y1; y += step, row++) {
    for (let x = x0 + (row % 2) * (step / 2); x <= x1; x += step) {
      out.push(`M${x - size},${y} C${x - size},${y + size * 1.1} ${x + size},${y + size * 1.1} ${x + size},${y}`);
    }
  }
  return out.join(" ");
}

const CHEST = "M110,66 C102,86 102,116 114,134 C122,142 134,143 140,137 C143,112 139,86 128,68 Z";
const WING = "M136,64 C156,72 164,104 158,134 C156,146 152,154 148,160 C138,140 132,110 134,80 Z";

/**
 * A rainbow lorikeet in the style of a natural-history plate (original illustration),
 * perched on whatever edge it is placed on. Calm idle: an occasional head tilt and a blink.
 * Animations stop for visitors who prefer reduced motion (see globals.css).
 */
export function Lorikeet({ className }: { className?: string }) {
  return (
    <svg viewBox="88 16 104 196" className={className} aria-hidden>
      <defs>
        <clipPath id="lk-chest-clip"><path d={CHEST} /></clipPath>
        <clipPath id="lk-wing-clip"><path d={WING} /></clipPath>
      </defs>
      {/* Long, narrow tail hanging down over the edge */}
      <Inked d="M140,132 C148,130 156,132 160,138 L176,204 C173,209 168,210 165,206 Z" fill="#79a463" />
      <path d="M151,142 L169,202" stroke="#d6cc68" strokeWidth="3.4" strokeLinecap="round" transform="translate(1 0.8)" />
      <path d="M152,140 L169,203" stroke={INK} strokeWidth="0.6" opacity="0.7" />

      {/* Body silhouette (green back) */}
      <Inked d="M108,58 C98,80 98,116 112,138 C120,150 140,154 152,142 C162,126 162,90 150,62 C138,50 118,50 108,58 Z" fill="#78a565" />
      {/* Red chest with a warm orange edge and ink feather scallops */}
      <Inked d={CHEST} fill="#cf5a45" />
      <path d="M112,74 C106,90 106,112 114,128" stroke="#e8a548" strokeWidth="3.4" fill="none" strokeLinecap="round" opacity="0.85" />
      <path d={scallops(106, 140, 80, 132, 7, 2.4)} clipPath="url(#lk-chest-clip)" stroke={INK} strokeWidth="0.55" fill="none" opacity="0.55" />
      {/* Blue belly */}
      <Inked d="M113,132 C121,144 137,147 148,139 L146,147 C136,156 120,152 113,140 Z" fill="#46579a" />

      {/* Folded wing: scalloped coverts, then long primaries towards the tail */}
      <Inked d={WING} fill="#5f8f50" />
      <path d={scallops(134, 160, 74, 104, 6, 2.2)} clipPath="url(#lk-wing-clip)" stroke={INK} strokeWidth="0.55" fill="none" opacity="0.6" />
      <path d="M144,108 C150,120 152,134 150,150 M139,110 C144,124 146,138 145,152 M152,106 C156,118 157,130 155,144" stroke={INK} strokeWidth="0.6" fill="none" strokeLinecap="round" opacity="0.7" />

      {/* Grey feet curling over the edge (the perch line is y = 150) */}
      <InkStem d="M126,145 C123,148 123,152 126,154 M132,147 C130,150 130,153 133,155 M139,147 C138,150 139,153 142,154" w={2.2} color="#a3a2a6" />

      {/* Head: tilts slowly about the neck */}
      <g className="bird-tilt" style={{ transformOrigin: "130px 70px" } as CSSProperties}>
        {/* Thin yellow-green collar */}
        <Inked d="M108,60 C116,70 136,72 148,62 L148,68 C136,80 116,78 108,68 Z" fill="#bcc65e" />
        {/* Blue head, darker towards the back, with fine ink streaks */}
        <Inked d="M128,21 C141,21 151,31 151,44 C151,57 141,67 128,67 C115,67 105,57 105,44 C105,31 115,21 128,21 Z" fill="#5468b0" />
        <path d="M139,25 C150,32 153,48 147,61 C145,50 143,38 139,25 Z" fill="#41539a" />
        <path d="M118,27 C124,25 132,26 138,30 M131,56 C136,58 142,56 146,52 M124,60 C128,63 134,64 139,62" stroke={INK} strokeWidth="0.55" fill="none" strokeLinecap="round" opacity="0.6" />
        {/* Small orange beak, closed, with a little mouth line */}
        <Inked d="M111,37 C101,36 94,43 95,51 C96,58 101,61 106,59 C110,57 113,54 115,49 Z" fill="#e18a43" />
        <path d="M101,54 C105,55 109,53 113,50" stroke={INK} strokeWidth="0.8" fill="none" strokeLinecap="round" />
        {/* Big round eye: thin orange ring, large pupil, two highlights, eyelid */}
        <circle cx="119" cy="39" r="7.2" fill="#d6663b" stroke={INK} strokeWidth="0.7" />
        <circle cx="119" cy="39" r="6" fill="#1b1620" />
        <circle cx="117" cy="36.6" r="2.2" fill="#fff" />
        <circle cx="121.4" cy="41.6" r="1" fill="#fff" opacity="0.85" />
        <ellipse className="bird-blink" cx="119" cy="39" rx="7.6" ry="7.6" fill="#5468b0" style={{ "--blink": "6s" } as CSSProperties} />
      </g>
    </svg>
  );
}
