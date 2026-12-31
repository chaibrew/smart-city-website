import { Flora, type FloraKind } from "@/components/bush/flora";
import { JacarandaCanopy } from "@/components/bush/jacaranda-canopy";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "./breadcrumbs";
import { Eyebrow } from "./section-heading";

// Ground plants are drawn left of centre in their box and the wattle a little right; nudge them so every
// flower's visible centre lands where the flowering gum's does. The waratah and orchid (no tuft) sit a little
// higher, so the stem they fork from stays clear of the content that starts right under them.
const NUDGE: Partial<Record<FloraKind, string>> = {
  waratah: "translate-x-[30px] -translate-y-4",
  orchid: "translate-x-[33px] -translate-y-4",
  hibiscus: "translate-x-[35px]",
  wattle: "-translate-x-[17px]",
};

// long: smaller heading for keyword-style titles. crumbs: trail after "Home", ending with this page. aside: second column beside the heading.
export function PageHeader({ crumbs, aside, long = false, eyebrow, title, intro, children, className, flora }: { crumbs?: { name: string; path: string }[]; aside?: React.ReactNode; long?: boolean; eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode; className?: string; flora?: FloraKind }) {
  return (
    <section className={cn("relative pb-16 pt-32 sm:pt-48", flora === "jacaranda" ? "overflow-x-clip" : "overflow-hidden", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_70%_0%,color-mix(in_oklab,var(--brand)_22%,transparent),transparent_70%),radial-gradient(50%_50%_at_0%_30%,color-mix(in_oklab,var(--violet)_14%,transparent),transparent_70%)]" />
      {/* Jacaranda gets a whole branch reaching in from the right with falling petals; the others a small bunch */}
      {flora === "jacaranda" && <JacarandaCanopy />}
      {/* Pinned from the top, not the bottom, so the flower sits in the same spot on every page whatever the title length */}
      {flora && flora !== "jacaranda" && <Flora kind={flora} className={cn("absolute right-[max(4rem,calc((100vw-80rem)/2+6rem))] top-[9.5rem] -z-10 hidden w-[340px] xl:block 2xl:top-[9rem] 2xl:w-[380px]", NUDGE[flora])} />}
      <div className={cn("mx-auto max-w-7xl px-5 sm:px-8", aside && "grid items-center gap-12 lg:grid-cols-2 lg:gap-16")}>
        <div>
        {crumbs && <Breadcrumbs items={crumbs} />}
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className={cn("max-w-4xl text-balance font-display tracking-[-0.02em] text-ink", long ? "text-[clamp(2.5rem,5vw,4.5rem)] leading-none" : "text-[clamp(3rem,7vw,6rem)] leading-[0.95]")}>{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-pretty text-xl leading-relaxed text-ink-soft">{intro}</p>}
        {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
