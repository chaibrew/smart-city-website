import { Button } from "@/components/ui/button";
import { locations } from "@/lib/locations";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PillLinks } from "./pill-links";
import { SectionHeading } from "./section-heading";

export function Areas() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
      <div>
        <SectionHeading eyebrow="Areas we service" title={<>Based in Wright, <em>helping across Australia.</em></>} intro="We work with buyers and homeowners across Canberra, nearby NSW and the rest of Australia, in person by appointment or by phone and video." />
        <Button asChild variant="outline" className="mt-8"><Link href="/areas-we-service/">See all areas <ArrowRight /></Link></Button>
      </div>
      <PillLinks className="content-start" links={locations.map((l) => ({ href: `/${l.slug}/`, label: l.name }))} />
    </section>
  );
}
