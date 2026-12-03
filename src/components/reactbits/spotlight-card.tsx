"use client";
// Adapted from React Bits "SpotlightCard" (MIT, reactbits.dev).
import { cn } from "@/lib/utils";
import { useRef } from "react";

export function SpotlightCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
        ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-line bg-bg-elevated transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_60px_-30px_rgb(0_0_0/0.35)]",
        "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100",
        "before:bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),color-mix(in_oklab,var(--glow)_16%,transparent),transparent_60%)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
