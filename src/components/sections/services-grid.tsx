import { SpotlightCard } from "@/components/reactbits/spotlight-card";
import { BushBird } from "@/components/bush/bush-bird";
import { ServiceIcon } from "@/components/service-icon";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function ServicesGrid({ limit, heading = true }: { limit?: number; heading?: boolean }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8">
      {heading && (
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="How we help"
            title={<>Whatever you&apos;re buying, <em>we&apos;ve done it too.</em></>}
            intro="Home loans first, and the rest of life's finance alongside. One local team that knows your story."
          />
          {limit && (
            <Link href="/services" className="group inline-flex min-h-11 items-center gap-1.5 text-ink hover:text-brand">
              All {services.length} services <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      )}
      <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {heading && limit && (
          /* A small bird perched on the top edge of the top-right card */
          <Reveal delay={0.12} className="absolute right-[18%] top-0 z-10 hidden lg:block">
            <BushBird />
          </Reveal>
        )}
        {list.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 3) * 0.06} className={cn(limit && i === 0 && "sm:col-span-2 lg:col-span-1 lg:row-span-2")}>
            <Link href={`/services/${s.slug}`} className="block h-full">
              <SpotlightCard className={cn("flex h-full items-center gap-4 p-5 sm:flex-col sm:items-stretch sm:gap-0 sm:p-7", limit && i === 0 && "lg:justify-between lg:bg-[linear-gradient(160deg,color-mix(in_oklab,var(--brand)_14%,var(--bg-elevated)),var(--bg-elevated))]")}>
                <div className="flex shrink-0 items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-ink/5 text-brand">
                    <ServiceIcon name={s.icon} className="size-[22px]" strokeWidth={1.6} />
                  </span>
                  <ArrowUpRight className="size-5 text-muted max-sm:hidden transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </div>
                <div className="min-w-0 flex-1 sm:mt-10">
                  <h3 className={cn("font-display text-2xl text-ink sm:text-3xl", limit && i === 0 && "lg:text-5xl")}>{s.title}</h3>
                  <p className="mt-1 text-[15px] leading-snug text-ink-soft sm:mt-2 sm:text-base sm:leading-normal">{s.short}</p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-muted sm:hidden" />
              </SpotlightCard>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
