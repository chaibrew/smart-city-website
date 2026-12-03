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

      {/* The lorikeet, upright and facing left, feet on the branch at about y 150 */}
      <g className="bird-hop">
        {/* Long tapered tail hanging below the branch */}
        <g className="bird-tail" style={{ transformOrigin: "150px 140px" } as CSSProperties}>
          <path d="M140,134 L160,134 L168,222 L160,226 Z" fill="#2f9a3a" />
          <path d="M152,140 L160,140 L165,220 L161,222 Z" fill="#d9d02a" />
        </g>
        {/* Green back and folded wing */}
        <path d="M136,66 C156,70 166,96 164,124 C163,140 158,150 152,156 C142,140 136,110 132,82 Z" fill="#35a63c" />
        <path d="M146,86 C154,100 158,118 156,138 M140,96 C146,110 150,126 150,144" stroke="#23842e" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M150,138 C154,144 156,150 154,156 L148,150 Z" fill="#2a49a8" />
        {/* Red chest with a yellow-orange edge */}
        <path d="M118,70 C106,86 104,112 116,134 C124,144 136,146 144,140 C146,116 144,90 138,70 Z" fill="#e5332a" />
        <path d="M118,74 C110,90 108,112 116,130" stroke="#f6a21a" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.9" />
        {/* Dark blue belly above the feet */}
        <path d="M118,132 C124,144 136,148 146,142 L144,150 C134,154 122,150 118,140 Z" fill="#23408f" />
        {/* Grey feet gripping the branch */}
        <path d="M128,146 L124,154 M134,148 L134,156 M140,148 L144,155" stroke="#8b8f99" strokeWidth="3.2" strokeLinecap="round" />

        {/* Head: tilts about the neck */}
        <g className="bird-tilt" style={{ transformOrigin: "130px 72px" } as CSSProperties}>
          {/* Yellow-green collar */}
          <path d="M114,62 C120,74 140,76 146,64 L146,72 C140,82 120,82 114,72 Z" fill="#b6d531" />
          {/* Blue head with a darker crown */}
          <circle cx="130" cy="48" r="21" fill="#3356c9" />
          <path d="M136,28 C150,32 156,48 150,62 C146,52 142,40 136,28 Z" fill="#2440a3" />
          {/* Orange hooked beak */}
          <path d="M112,42 C102,40 96,48 98,58 C100,62 104,62 106,58 C108,54 112,52 116,52 Z" fill="#f47a20" />
          <path d="M106,58 C108,62 112,62 116,56 L112,54 Z" fill="#d85a14" />
          {/* Eye with red-orange ring, highlight and eyelid */}
          <circle cx="122" cy="42" r="5.6" fill="#f0582c" />
          <circle cx="122" cy="42" r="3.6" fill="#16121f" />
          <circle cx="120.8" cy="40.8" r="1.2" fill="#fff" />
          <ellipse className="bird-blink" cx="122" cy="42" rx="6" ry="6" fill="#3356c9" style={{ "--blink": "5.2s" } as CSSProperties} />
        </g>
      </g>
    </svg>
  );
}
