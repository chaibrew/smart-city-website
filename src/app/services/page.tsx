import { CtaSection } from "@/components/sections/cta";
import { PageHeader } from "@/components/sections/page-header";
import { SectionHeading } from "@/components/sections/section-heading";
import { SpotlightCard } from "@/components/reactbits/spotlight-card";
import { ServiceIcon } from "@/components/service-icon";
import { breadcrumbJsonLd } from "@/lib/schema";
import { services } from "@/lib/services";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home Loan & Finance Services Canberra",
  description: "Home loans, first home buyers, refinancing, investment, self-employed, low deposit, bridging, business, commercial and asset finance from a local Canberra broker.",
  alternates: { canonical: "/services" },
};

const groups = [
  { k: "home", t: "Home and investment loans" },
  { k: "business", t: "Personal, business and asset finance" },
  { k: "protect", t: "Protection" },
] as const;

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])) }} />
      <PageHeader flora="gum" eyebrow="Services" title={<>Finance for <em>every chapter.</em></>} intro="From your first home to your first commercial premises, we compare the market and look after the detail." />
      <div className="mx-auto max-w-7xl space-y-16 sm:space-y-24 px-5 pb-20 sm:pb-28 sm:px-8">
        {groups.map((g) => (
          <section key={g.k}>
            <SectionHeading title={g.t} />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.filter((s) => s.category === g.k).map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="block h-full">
                  <SpotlightCard className="flex h-full flex-col p-7">
                    <div className="flex items-start justify-between">
                      <span className="grid size-12 place-items-center rounded-2xl bg-ink/5 text-brand"><ServiceIcon name={s.icon} className="size-[22px]" strokeWidth={1.6} /></span>
                      <ArrowUpRight className="size-5 text-muted transition group-hover:text-ink" />
                    </div>
                    <h3 className="mt-10 font-display text-3xl text-ink">{s.title}</h3>
                    <p className="mt-2 text-ink-soft">{s.short}</p>
                  </SpotlightCard>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="pb-20 sm:pb-28"><CtaSection /></div>
    </>
  );
}
