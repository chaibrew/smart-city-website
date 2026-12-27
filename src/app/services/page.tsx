import { CtaSection } from "@/components/sections/cta";
import { PageHeader } from "@/components/sections/page-header";
import { SpotlightCard } from "@/components/reactbits/spotlight-card";
import { ServiceIcon } from "@/components/service-icon";
import { getService } from "@/lib/services";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home Loan & Finance Services Canberra",
  description: "Home loans, first home buyers, refinancing, investment, self-employed, low deposit, bridging, business, commercial and asset finance from a local Canberra broker.",
  alternates: { canonical: "/services/" },
};

// Grouped by what people want to do. Every service must be in one group.
const groups = [
  { t: "Buy a home", slugs: ["home-loans", "first-home-buyers", "low-deposit", "home-guarantee-scheme", "nurse-home-loans", "low-deposit-home-loans-for-nurses"] },
  { t: "Switch, move or invest", slugs: ["refinancing", "bridging-loans", "investment-loans", "home-investment-loans"] },
  { t: "Work for yourself or run a business", slugs: ["self-employed", "business-loans", "commercial-loans", "asset-finance"] },
  { t: "Personal loans and protection", slugs: ["personal-loans", "life-insurance"] },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Services", path: "/services/" }]} flora="gum" eyebrow="Services" title={<>Finance for <em>every chapter.</em></>} intro="From your first home to your first commercial premises, we compare lenders for you and look after the paperwork." />
      <div className="mx-auto max-w-7xl space-y-16 sm:space-y-24 px-5 pb-20 sm:pb-28 sm:px-8">
        {groups.map((g) => (
          <section key={g.t} className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <h2 className="text-balance font-display text-4xl leading-tight text-ink sm:text-5xl lg:col-span-4">{g.t}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {g.slugs.flatMap((slug) => getService(slug) ?? []).map((s) => (
                <Link key={s.slug} href={s.path} className="block h-full">
                  <SpotlightCard className="flex h-full items-start gap-4 p-5 sm:p-6">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink/5 text-brand"><ServiceIcon name={s.icon} className="size-[22px]" strokeWidth={1.6} /></span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl">{s.title}</h3>
                      <p className="mt-1.5 text-ink-soft">{s.short}</p>
                    </div>
                    <ArrowUpRight className="size-5 shrink-0 text-muted transition group-hover:text-ink" />
                  </SpotlightCard>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="pb-20 sm:pb-28"><CtaSection notHome /></div>
    </>
  );
}
