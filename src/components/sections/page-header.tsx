import { Flora, type FloraKind } from "@/components/bush/flora";
import { JacarandaCanopy } from "@/components/bush/jacaranda-canopy";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./section-heading";

export function PageHeader({ eyebrow, title, intro, children, className, flora }: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode; className?: string; flora?: FloraKind }) {
  return (
    <section className={cn("relative pb-16 pt-32 sm:pt-48", flora === "jacaranda" ? "overflow-x-clip" : "overflow-hidden", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_70%_0%,color-mix(in_oklab,var(--brand)_22%,transparent),transparent_70%),radial-gradient(50%_50%_at_0%_30%,color-mix(in_oklab,var(--violet)_14%,transparent),transparent_70%)]" />
      {/* Jacaranda gets a whole branch reaching in from the right with falling petals; the others a small bunch */}
      {flora === "jacaranda" && <JacarandaCanopy />}
      {/* Pinned from the top, not the bottom, so the flower sits in the same spot on every page whatever the title length */}
      {flora && flora !== "jacaranda" && <Flora kind={flora} className="absolute right-[max(4rem,calc((100vw-80rem)/2+6rem))] top-[9.5rem] -z-10 hidden w-[340px] xl:block 2xl:top-[9rem] 2xl:w-[380px]" />}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl text-balance font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.02em] text-ink">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-pretty text-xl leading-relaxed text-ink-soft">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
