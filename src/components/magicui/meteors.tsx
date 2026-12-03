"use client";
// Adapted from Magic UI "Meteors" (MIT, magicui.design).
// Added: `iterations` and `positions` so a meteor can play once, on cue,
// and `loop` (seconds) for one meteor that repeats on a fixed cycle.
import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

interface MeteorsProps {
  number?: number;
  minDelay?: number;
  maxDelay?: number;
  minDuration?: number;
  maxDuration?: number;
  angle?: number;
  iterations?: number | "infinite";
  className?: string;
  /** Fixed start positions in % of the container, used for a single cued meteor. */
  positions?: { left: number; top: number }[];
  /** Repeat every `loop` seconds: the meteor crosses in the first 30% of each cycle. */
  loop?: number;
}

export function Meteors({
  number = 12,
  minDelay = 0.2,
  maxDelay = 1.2,
  minDuration = 2,
  maxDuration = 10,
  angle = 215,
  iterations = "infinite",
  positions,
  loop,
  className,
}: MeteorsProps) {
  const [styles, setStyles] = useState<React.CSSProperties[]>([]);

  useEffect(() => {
    setStyles(
      Array.from({ length: number }, (_, i) => {
        const p = positions?.[i];
        return {
          "--angle": `${angle}deg`,
          "--meteor-delay": `${Math.random() * (maxDelay - minDelay) + minDelay}s`,
          "--meteor-duration": loop ? `${loop}s` : `${Math.random() * (maxDuration - minDuration) + minDuration}s`,
          "--meteor-iterations": String(iterations),
          top: p ? `${p.top}%` : `${Math.random() * 30 - 5}%`,
          left: p ? `${p.left}%` : `${Math.random() * 100}%`,
        } as React.CSSProperties;
      }),
    );
  }, [number, minDelay, maxDelay, minDuration, maxDuration, angle, iterations, positions, loop]);

  return (
    <>
      {styles.map((style, idx) => (
        <span
          key={idx}
          aria-hidden
          style={style}
          className={cn(
            loop ? "animate-meteor-loop" : "animate-meteor",
            "pointer-events-none absolute size-[3px] rounded-full bg-white shadow-[0_0_0_1px_#ffffff20,0_0_12px_3px_#fff8]",
            className,
          )}
        >
          <span className="absolute top-1/2 -z-10 h-px w-[180px] -translate-y-1/2 bg-gradient-to-r from-white/90 via-amber-100/40 to-transparent" />
        </span>
      ))}
    </>
  );
}
