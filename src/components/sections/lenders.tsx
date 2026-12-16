import { OrbitingCircles } from "@/components/magicui/orbiting-circles";
import { lenderLogo, lenders } from "@/lib/lenders";
import Image from "next/image";
import { SectionHeading } from "./section-heading";

// Every lender is in the orbit: 7 on the inner ring, the other 15 on the outer one.
// Sizes are tuned so neighbouring logos never touch; re-check them if the panel grows.
const INNER = 7;

const logos = (from: number, to?: number) =>
  lenders.slice(from, to).map((l) => (
    <span key={l.logo} className="block w-[84px] shrink-0 overflow-hidden rounded-xl border border-line bg-white shadow-[0_8px_24px_-12px_rgb(0_0_0/0.35)]">
      <Image src={lenderLogo(l.logo)} alt="" width={500} height={250} sizes="168px" className="h-auto w-full" />
    </span>
  ));

export function Lenders() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
      <div>
        <SectionHeading
          eyebrow="Our lender panel"
          title={<>Many lenders. <em>One conversation.</em></>}
          intro="Banks can only offer you their own loans. We compare home loans from major banks and specialist lenders on our panel, so the loan fits you rather than the other way round."
        />
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] text-ink-soft sm:grid-cols-3">
          {lenders.map((l) => (
            <li key={l.logo} className="flex items-center gap-2">
              <span className="size-1.5 shrink-0 rounded-full bg-glow" />
              {l.name}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted">Lender panel as at December 2026. Not every lender suits every borrower. Lender names and logos are trademarks of their owners.</p>
      </div>
      {/* Decorative: the list beside it names every lender */}
      <div className="relative mx-auto flex aspect-square w-full max-w-[560px] items-center justify-center overflow-hidden" aria-hidden>
        <div className="relative flex size-[560px] shrink-0 scale-[0.57] items-center justify-center min-[375px]:scale-[0.6] min-[400px]:scale-[0.65] sm:scale-100 lg:scale-[0.8] xl:scale-100">
          <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--brand)_25%,transparent),transparent_70%)] blur-2xl" />
          <div className="relative z-10 grid size-28 place-items-center rounded-full border border-line bg-bg-elevated shadow-[0_20px_60px_-20px_var(--brand)]">
            <Image src="/brand/logo-mark-256.png" alt="" width={64} height={72} className="h-16 w-auto" />
          </div>
          <OrbitingCircles radius={122} iconSize={84} duration={40}>{logos(0, INNER)}</OrbitingCircles>
          <OrbitingCircles radius={230} iconSize={84} duration={70} reverse>{logos(INNER)}</OrbitingCircles>
        </div>
      </div>
    </section>
  );
}
