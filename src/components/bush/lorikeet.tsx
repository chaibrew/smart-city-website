import type { CSSProperties } from "react";
import { GumBlossom, GumBud, GumLeaf } from "./shared";

/**
 * A rainbow lorikeet perched upright on a red flowering gum branch (original flat illustration).
 * Idle animation: blinks, tilts its head inquisitively, gives a little hop, flicks its tail.
 * Animations stop for visitors who prefer reduced motion (see globals.css).
 */
export function Lorikeet({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 230" className={className} aria-hidden>
      {/* Branch, leaves and blossoms */}
      <path d="M284,146 C240,150 200,152 160,152 C120,152 80,150 34,140" stroke="#6e5646" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M70,147 C60,130 54,118 46,106" stroke="#6e5646" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M232,149 C242,164 250,174 264,182" stroke="#6e5646" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <GumLeaf x={52} y={142} len={42} angle={160} />
      <GumLeaf x={64} y={146} len={38} angle={120} fill="#7fa98d" />
      <GumLeaf x={250} y={148} len={40} angle={70} fill="#7fa98d" />
      <GumLeaf x={262} y={182} len={34} angle={30} fill="#5f8a70" />
      <GumLeaf x={210} y={152} len={36} angle={100} />
      <GumBlossom x={44} y={100} r={20} seed={3} />
      <GumBlossom x={26} y={126} r={16} seed={5} />
      <GumBlossom x={66} y={112} r={13} seed={9} />
      <GumBud x={22} y={104} />
      <GumBud x={30} y={92} s={0.85} />
      <GumBlossom x={266} y={186} r={13} seed={11} />

      {/* The lorikeet: one smooth upright silhouette, facing left, feet on the branch at about y 150 */}
      <g className="bird-hop">
        {/* Long, narrow tail angled down behind the branch */}
        <g className="bird-tail" style={{ transformOrigin: "150px 138px" } as CSSProperties}>
          <path d="M140,132 C148,130 156,132 160,138 L184,222 C181,226 176,227 173,224 Z" fill="#2f9a3a" />
          <path d="M150,140 C154,140 157,142 158,146 L178,218 L175,220 Z" fill="#d6d32c" />
        </g>
        {/* Body silhouette (green back) */}
        <path d="M108,58 C98,80 98,116 112,138 C120,150 140,154 152,142 C162,126 162,90 150,62 C138,50 118,50 108,58 Z" fill="#35a63c" />
        {/* Red chest down the front */}
        <path d="M110,66 C102,86 102,116 114,134 C122,142 134,143 140,137 C143,112 139,86 128,68 Z" fill="#e5332a" />
        <path d="M112,72 C106,90 106,112 114,128" stroke="#f6a21a" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.85" />
        {/* Dark blue belly */}
        <path d="M113,132 C121,144 137,147 148,139 L146,147 C136,156 120,152 113,140 Z" fill="#24419a" />
        {/* Folded wing wrapping the back, tapering towards the tail */}
        <path d="M136,64 C156,72 164,104 158,134 C156,146 152,154 148,160 C138,140 132,110 134,80 Z" fill="#2c9136" />
        <path d="M144,84 C150,100 152,118 150,138 M139,94 C143,108 145,124 144,142" stroke="#46b84c" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M150,148 C152,152 150,158 148,160 L144,152 Z" fill="#24419a" />
        {/* Grey feet gripping the branch */}
        <path d="M126,147 L122,155 M132,149 L132,157 M138,149 L142,156" stroke="#8b8f99" strokeWidth="3.2" strokeLinecap="round" />

        {/* Head: tilts about the neck */}
        <g className="bird-tilt" style={{ transformOrigin: "130px 70px" } as CSSProperties}>
          {/* Thin yellow-green collar */}
          <path d="M108,60 C116,70 136,72 148,62 L148,68 C136,80 116,78 108,68 Z" fill="#b6d531" />
          {/* Round blue head, slightly darker at the back */}
          <circle cx="128" cy="44" r="23" fill="#3356c9" />
          <path d="M138,23 C152,30 156,48 148,62 C146,50 144,36 138,23 Z" fill="#2643a8" />
          {/* Small orange beak, closed, with a little mouth line */}
          <path d="M111,37 C101,36 94,43 95,51 C96,58 101,61 106,59 C110,57 113,54 115,49 Z" fill="#f47a20" />
          <path d="M101,54 C105,55 109,53 113,50" stroke="#c9541a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          {/* Big round eye: thin orange ring, large pupil, two highlights, eyelid */}
          <circle cx="119" cy="39" r="7.2" fill="#f0582c" />
          <circle cx="119" cy="39" r="6" fill="#16121f" />
          <circle cx="117" cy="36.6" r="2.2" fill="#fff" />
          <circle cx="121.4" cy="41.6" r="1" fill="#fff" opacity="0.85" />
          <ellipse className="bird-blink" cx="119" cy="39" rx="7.6" ry="7.6" fill="#3356c9" style={{ "--blink": "5.2s" } as CSSProperties} />
        </g>
      </g>
    </svg>
  );
}
