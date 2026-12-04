import type { CSSProperties } from "react";

/** Where the feet grip, as a fraction of the drawing's height (the perch line is y = 150 in a 16..212 viewBox). */
export const LORIKEET_PERCH = (150 - 16) / 196;

// Soft feather strokes, painted in a lighter tone over a gradient.
function featherStrokes(x0: number, x1: number, y0: number, y1: number, step: number, len: number, lean: number) {
  const out: string[] = [];
  let row = 0;
  for (let y = y0; y <= y1; y += step, row++) {
    for (let x = x0 + (row % 2) * (step / 2); x <= x1; x += step) out.push(`M${x},${y} q${lean},${len / 2} ${lean * 0.6},${len}`);
  }
  return out.join(" ");
}

const HEAD = "M128,21 C141,21 151,31 151,44 C151,57 141,67 128,67 C115,67 105,57 105,44 C105,31 115,21 128,21 Z";
const BODY = "M108,58 C98,80 98,116 112,138 C120,150 140,154 152,142 C162,126 162,90 150,62 C138,50 118,50 108,58 Z";
const CHEST = "M110,64 C101,86 101,116 113,134 C121,142 134,143 141,136 C144,112 140,86 129,66 Z";
const WING = "M136,62 C157,70 165,104 159,134 C157,146 153,154 148,162 C138,140 132,110 134,80 Z";

/**
 * A rainbow lorikeet painted in the manner of an Australian natural-history plate (original illustration):
 * soft gradients and fine feather strokes rather than outlines. Perches on whatever edge it is placed on.
 * Calm idle: an occasional head tilt and a blink. Animations stop for visitors who prefer reduced motion.
 */
export function Lorikeet({ className }: { className?: string }) {
  return (
    <svg viewBox="88 16 104 196" className={className} aria-hidden>
      <defs>
        <radialGradient id="lk-head" cx="0.38" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#5b78dd" />
          <stop offset="0.6" stopColor="#3349b0" />
          <stop offset="1" stopColor="#222f7c" />
        </radialGradient>
        <linearGradient id="lk-chest" x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor="#ff8a1e" />
          <stop offset="0.45" stopColor="#f2481f" />
          <stop offset="0.8" stopColor="#f57a22" />
          <stop offset="1" stopColor="#f6b82e" />
        </linearGradient>
        <linearGradient id="lk-back" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#63b84c" />
          <stop offset="1" stopColor="#2c7a31" />
        </linearGradient>
        <linearGradient id="lk-wing" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#4fa946" />
          <stop offset="0.7" stopColor="#2a7a30" />
          <stop offset="1" stopColor="#1d5a26" />
        </linearGradient>
        <linearGradient id="lk-tail" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#3f9a3d" />
          <stop offset="1" stopColor="#2b6a2e" />
        </linearGradient>
        <linearGradient id="lk-belly" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#25407e" />
          <stop offset="1" stopColor="#1f5f3e" />
        </linearGradient>
        <linearGradient id="lk-beak" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#f2614a" />
          <stop offset="1" stopColor="#c42d24" />
        </linearGradient>
        <clipPath id="lk-chest-clip"><path d={CHEST} /></clipPath>
        <clipPath id="lk-wing-clip"><path d={WING} /></clipPath>
        <clipPath id="lk-head-clip"><path d={HEAD} /></clipPath>
      </defs>

      {/* Long tapering tail with a yellow underside, hanging over the edge */}
      <path d="M140,132 C148,130 156,132 160,138 L176,204 C173,209 168,210 165,206 Z" fill="url(#lk-tail)" />
      <path d="M150,140 C154,160 160,182 168,204" stroke="#e3cf3a" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.9" />
      <path d="M156,140 L172,203" stroke="#1f5a26" strokeWidth="0.6" opacity="0.6" />

      {/* Green back */}
      <path d={BODY} fill="url(#lk-back)" />
      {/* Orange-red chest grading to yellow at the flanks, with soft feather barring */}
      <path d={CHEST} fill="url(#lk-chest)" />
      <path d={featherStrokes(104, 142, 78, 132, 6, 3, -1.6)} clipPath="url(#lk-chest-clip)" stroke="#b8301c" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.35" />
      <path d="M111,80 C106,96 106,114 112,128" stroke="#ffd25a" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.45" />
      {/* Blue-green belly */}
      <path d="M113,132 C121,144 137,147 148,139 L146,148 C136,156 120,152 113,140 Z" fill="url(#lk-belly)" />

      {/* Folded wing: soft covert edges, then darker primaries */}
      <path d={WING} fill="url(#lk-wing)" />
      <path d={featherStrokes(136, 160, 72, 106, 5, 3.4, 1.2)} clipPath="url(#lk-wing-clip)" stroke="#9ad776" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.55" />
      <path d="M144,110 C150,122 152,136 150,152 M140,112 C145,126 147,140 146,154 M152,108 C156,120 157,132 155,146" stroke="#173f1c" strokeWidth="0.8" fill="none" strokeLinecap="round" opacity="0.55" />
      <path d="M137,66 C150,72 158,86 160,100" stroke="#c9e05a" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.5" />

      {/* Grey feet curling over the edge (the perch line is y = 150) */}
      <path d="M126,145 C123,148 123,152 126,154 M132,147 C130,150 130,153 133,155 M139,147 C138,150 139,153 142,154" stroke="#8d8a90" strokeWidth="2.4" fill="none" strokeLinecap="round" />

      {/* Head: tilts slowly about the neck */}
      <g className="bird-tilt" style={{ transformOrigin: "130px 70px" } as CSSProperties}>
        {/* Yellow-green nape collar */}
        <path d="M107,59 C116,70 137,72 149,61 L149,69 C137,81 116,79 107,68 Z" fill="#bfd636" />
        <path d="M110,66 C120,74 136,75 146,67" stroke="#8fae22" strokeWidth="0.8" fill="none" opacity="0.6" />
        {/* Blue head with fine streaks */}
        <path d={HEAD} fill="url(#lk-head)" />
        <path d={featherStrokes(106, 152, 24, 66, 4, 3.2, 1.4)} clipPath="url(#lk-head-clip)" stroke="#8aa2f0" strokeWidth="0.6" fill="none" strokeLinecap="round" opacity="0.45" />
        <path d="M132,52 C138,58 146,58 150,52" stroke="#5b3fa8" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.35" />
        {/* Coral-red hooked beak, closed */}
        <path d="M111,37 C101,36 94,43 95,51 C96,58 101,61 106,59 C110,57 113,54 115,49 Z" fill="url(#lk-beak)" />
        <path d="M101,54 C105,55 109,53 113,50" stroke="#8a1d18" strokeWidth="0.8" fill="none" strokeLinecap="round" />
        <path d="M103,40 C106,39 109,39 111,40" stroke="#ff9c86" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.7" />
        {/* Big round eye: red iris ring, large pupil, two highlights, eyelid */}
        <circle cx="119" cy="39" r="7.2" fill="#e2421f" />
        <circle cx="119" cy="39" r="6" fill="#150f18" />
        <circle cx="117" cy="36.6" r="2.2" fill="#fff" />
        <circle cx="121.4" cy="41.6" r="1" fill="#fff" opacity="0.85" />
        <ellipse className="bird-blink" cx="119" cy="39" rx="7.6" ry="7.6" fill="#3349b0" style={{ "--blink": "6s" } as CSSProperties} />
      </g>
    </svg>
  );
}
