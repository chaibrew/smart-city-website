import { CtaSection } from "@/components/sections/cta";
import { PageHeader } from "@/components/sections/page-header";
import { SectionHeading } from "@/components/sections/section-heading";
import { locationGroups, locations } from "@/lib/locations";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Areas We Service | Canberra, NSW & Australia-wide",
  description: "SmartCity Loan Advisory is based in Wright, ACT and helps buyers and homeowners across Canberra, Queanbeyan, nearby NSW and the rest of Australia.",
  alternates: { canonical: "/areas-we-service/" },
};

export default function AreasPage() {
  return (
    <>
      <PageHeader flora="waratah" crumbs={[{ name: "Areas we service", path: "/areas-we-service/" }]} eyebrow="Areas we service" title={<>Local to Canberra, <em>here for Australia.</em></>} intro="Our office is in Wright. We meet in person by appointment, and by phone or video wherever you are." />
      <div className="mx-auto max-w-7xl space-y-16 px-5 pb-20 sm:space-y-24 sm:px-8 sm:pb-28">
        {locationGroups.map((g) => (
          <section key={g.key}>
            <SectionHeading title={g.title} />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {locations.filter((l) => l.group === g.key).map((l) => (
                <li key={l.slug}>
                  <Link href={`/${l.slug}/`} className="group flex items-center justify-between gap-4 rounded-2xl border border-line p-5 transition hover:bg-ink/5">
                    <span>
                      <span className="block text-lg font-medium text-ink">{l.name}</span>
                      <span className="block text-sm text-muted">Mortgage broker in {l.name}, {l.state}</span>
                    </span>
                    <ArrowUpRight className="size-5 shrink-0 text-muted transition group-hover:text-ink" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="pb-20 sm:pb-28"><CtaSection /></div>
    </>
  );
}
