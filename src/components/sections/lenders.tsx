import { OrbitingCircles } from "@/components/magicui/orbiting-circles";
import { allLenders, innerOrbit, outerOrbit } from "@/lib/lenders";
import Image from "next/image";
import { SectionHeading } from "./section-heading";

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="whitespace-nowrap rounded-full border border-line bg-bg-elevated px-4 py-2 text-[19px] font-semibold sm:px-3 sm:py-1.5 sm:text-[13px] tracking-tight text-ink shadow-[0_8px_24px_-12px_rgb(0_0_0/0.35)]">
      {children}
    </span>
  );
}

export function Lenders() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
      <div>
        <SectionHeading
          eyebrow="Our lender panel"
          title={<>23 lenders. <em>One conversation.</em></>}
          intro="Banks can only sell you their own loans. We compare the majors, regional and mutual banks, and specialist lenders, so the loan fits you rather than the other way round."
        />
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] text-ink-soft sm:grid-cols-3">
          {allLenders.map((l) => (
            <li key={l} className="flex items-center gap-2">
              <span className="size-1.5 shrink-0 rounded-full bg-glow" />
              {l}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted">Lender panel as at December 2026. Lender names are trademarks of their owners.</p>
      </div>
      <div className="relative mx-auto flex aspect-square w-full max-w-[560px] items-center justify-center overflow-hidden" aria-hidden>
        <div className="relative flex size-[560px] shrink-0 scale-[0.55] items-center justify-center min-[400px]:scale-[0.64] sm:scale-90 md:scale-100">
        <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--brand)_25%,transparent),transparent_70%)] blur-2xl" />
        <div className="relative z-10 grid size-28 place-items-center rounded-full border border-line bg-bg-elevated shadow-[0_20px_60px_-20px_var(--brand)]">
          <Image src="/brand/logo-mark-256.png" alt="" width={64} height={72} className="h-16 w-auto" />
        </div>
        <OrbitingCircles radius={130} iconSize={84} duration={34}>
          {innerOrbit.map((l) => <Chip key={l}>{l}</Chip>)}
        </OrbitingCircles>
        <OrbitingCircles radius={225} iconSize={96} duration={52} reverse>
          {outerOrbit.map((l) => <Chip key={l}>{l}</Chip>)}
        </OrbitingCircles>
        </div>
      </div>
    </section>
  );
}
