import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("mb-4 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.18em] text-muted", className)}>
      <span className="h-px w-6 bg-glow" />
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, title, intro, className, center = false, as: Tag = "h2" }: { eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; className?: string; center?: boolean; as?: "h1" | "h2" }) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow className={center ? "justify-center" : ""}>{eyebrow}</Eyebrow>}
      <Tag className="text-balance font-display text-[clamp(2.4rem,5vw,4.25rem)] leading-[1] tracking-[-0.015em] text-ink">{title}</Tag>
      {intro && <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft">{intro}</p>}
    </div>
  );
}
