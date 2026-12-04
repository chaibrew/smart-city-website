import { cn } from "@/lib/utils";
import { INK, Inked } from "./shared";

/** One side of a male Northern Birdwing, drawn to the right of the body at (0,0). Mirrored for the left. */
function Wings() {
  return (
    <>
      {/* Forewing: velvet black with a green band along the leading and trailing edges */}
      <Inked d="M2,-3 C18,-26 44,-36 58,-34 C57,-26 46,-12 34,-4 C24,0 12,1 3,1 Z" fill="#1d1c1f" />
      <path d="M4,-5 C18,-24 40,-32 54,-32 C46,-30 26,-24 8,-6 Z" fill="#46c35a" />
      <path d="M6,-1 C18,-2 30,-6 40,-12 C34,-6 22,-1 8,1 Z" fill="#3fb653" />
      {/* Hindwing: green with black spots and a black margin */}
      <Inked d="M3,2 C22,-1 40,8 40,24 C38,36 24,38 14,30 C8,24 4,14 3,2 Z" fill="#4cc65d" />
      <path d="M40,24 C38,36 24,38 14,30" stroke="#1d1c1f" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="24" cy="18" r="2.6" fill="#1d1c1f" />
      <circle cx="31" cy="23" r="2.4" fill="#1d1c1f" />
      <circle cx="22" cy="27" r="2" fill="#1d1c1f" />
      <path d="M5,4 L30,12 M5,7 L24,24" stroke={INK} strokeWidth="0.5" opacity="0.5" />
    </>
  );
}

/**
 * A Northern Birdwing butterfly in the natural-history-plate style (original illustration).
 * Its wings beat gently; where the browser supports scroll-driven animation it drifts
 * along a lazy path as its section scrolls past. Still for visitors who prefer reduced motion.
 */
export function Birdwing({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("butterfly-drift pointer-events-none select-none", className)}>
      <svg viewBox="-62 -40 124 82" className="h-auto w-full">
        <g className="wing-flap">
          <Wings />
        </g>
        <g className="wing-flap" transform="scale(-1 1)">
          <Wings />
        </g>
        {/* Body: black thorax, golden abdomen, antennae */}
        <path d="M-1.5,-14 C-6,-22 -10,-28 -14,-32 M1.5,-14 C6,-22 10,-28 14,-32" stroke={INK} strokeWidth="0.8" fill="none" strokeLinecap="round" />
        <Inked d="M0,-12 C3,-12 3.6,-4 3,2 C2.6,6 -2.6,6 -3,2 C-3.6,-4 -3,-12 0,-12 Z" fill="#2a2326" width={0.6} />
        <Inked d="M0,3 C3.4,3 3.6,16 2,26 C1.2,30 -1.2,30 -2,26 C-3.6,16 -3.4,3 0,3 Z" fill="#e6b43c" width={0.6} />
        <path d="M-2.6,10 L2.6,10 M-2.4,16 L2.4,16 M-1.8,22 L1.8,22" stroke={INK} strokeWidth="0.5" opacity="0.6" />
      </svg>
    </div>
  );
}
