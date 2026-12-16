import { AreasMap } from "@/components/areas/areas-map";
import { CtaSection } from "@/components/sections/cta";
import { PageHeader } from "@/components/sections/page-header";
import { areaGroups } from "@/lib/locations";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Areas We Service | Canberra, NSW & Australia-wide",
  description: "SmartCity Loan Advisory is based in Wright, ACT and helps buyers and homeowners across Canberra, Queanbeyan, nearby NSW and the rest of Australia.",
  alternates: { canonical: "/areas-we-service/" },
};

export default function AreasPage() {
  return (
    <>
      <PageHeader flora="waratah" crumbs={[{ name: "Areas we service", path: "/areas-we-service/" }]} eyebrow="Areas we service" title={<>Local to Canberra, <em>here for Australia.</em></>} intro="Our office is in Wright. We meet in person by appointment, and by phone or video wherever you are." />
      <section aria-label="Areas by district" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <AreasMap groups={areaGroups} notes />
      </section>
      <div className="pb-20 sm:pb-28"><CtaSection /></div>
    </>
  );
}
