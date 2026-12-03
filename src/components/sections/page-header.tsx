import { cn } from "@/lib/utils";
import { Eyebrow } from "./section-heading";

export function PageHeader({ eyebrow, title, intro, children, className }: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <section className={cn("relative overflow-hidden pb-16 pt-40 sm:pt-48", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_70%_0%,color-mix(in_oklab,var(--brand)_22%,transparent),transparent_70%),radial-gradient(50%_50%_at_0%_30%,color-mix(in_oklab,var(--violet)_14%,transparent),transparent_70%)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl text-balance font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.02em] text-ink">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-pretty text-xl leading-relaxed text-ink-soft">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
