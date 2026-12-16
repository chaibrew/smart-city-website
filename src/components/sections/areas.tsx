import { AreasMap } from "@/components/areas/areas-map";
import { Button } from "@/components/ui/button";
import { areaGroups } from "@/lib/locations";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "./section-heading";

export function Areas() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8">
      <AreasMap
        groups={areaGroups}
        footer={<Button asChild variant="outline" className="mt-8"><Link href="/areas-we-service/">More about our areas <ArrowRight /></Link></Button>}
      >
        <SectionHeading eyebrow="Areas we service" title={<>Based in Wright, <em>helping across Australia.</em></>} intro="Meet us in person by appointment, or by phone and video. Find your suburb below." />
      </AreasMap>
    </section>
  );
}
