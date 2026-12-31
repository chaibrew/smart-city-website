import { AreasMap } from "@/components/areas/areas-map";
import { CtaSection } from "@/components/sections/cta";
import { PageHeader } from "@/components/sections/page-header";
import { areaGroups } from "@/lib/locations";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Areas We Service | Canberra & NSW",
  description: "SmartCity Loan Advisory is based in Wright, ACT and helps buyers and homeowners across Canberra, Queanbeyan, nearby NSW and the rest of Australia.",
  path: "/areas-we-service/",
});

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
