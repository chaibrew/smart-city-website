import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { OfficePhoto } from "./office-photo";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export const prasanthFacts = [
  { k: "Investor", v: "Owns and manages his own property portfolio" },
  { k: "Family man", v: "Dad in a family of four, raising his kids in Canberra" },
  { k: "Qualified", v: "MBA (UTS), Diploma of Finance and Mortgage Broking Management, FBAA accredited" },
  { k: "Small business owner", v: "Runs SmartCity from a shopfront in Wright" },
];

export function Story() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
      <Reveal><OfficePhoto /></Reveal>
      <div>
        <SectionHeading
          eyebrow="Your neighbour, not a call centre"
          title={<>We&apos;ve sat on your side of the table.</>}
          intro="Prasanth Bhaskar, SmartCity's director and mortgage broker, has bought a family home, built an investment portfolio and started a business, all here in Canberra. He knows how it feels to stretch for a deposit, and to have a self-employed income a bank doesn't understand. That's the experience you get when you call us."
        />
        <div className="mt-8 flex items-center gap-4">
          <Image src="/images/prasanth-bhaskar-small.jpg" alt="Prasanth Bhaskar" width={320} height={320} sizes="80px" className="size-20 rounded-full border border-line object-cover" />
          <p>
            <span className="block font-display text-2xl leading-tight text-ink">Prasanth Bhaskar</span>
            <span className="text-sm text-muted">Director and Mortgage Broker</span>
          </p>
        </div>
        <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {prasanthFacts.map((f) => (
            <div key={f.k} className="bg-bg p-5">
              <dt className="font-medium text-ink">{f.k}</dt>
              <dd className="mt-1 text-sm text-muted">{f.v}</dd>
            </div>
          ))}
        </dl>
        <Button asChild variant="outline" className="mt-8">
          <Link href="/about-us/">
            More about us <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
