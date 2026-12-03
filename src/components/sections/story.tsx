import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PlaceholderPortrait } from "./placeholder-portrait";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export const prasanthFacts = [
  { k: "Investor", v: "Owns and manages his own property portfolio" },
  { k: "Family man", v: "Dad in a family of four, raising his kids in Canberra" },
  { k: "First-gen migrant", v: "Malayalee, arrived in Australia over 25 years ago" },
  { k: "Small business owner", v: "Runs SmartCity from a shopfront in Wright" },
];

export function Story() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
      <Reveal className="relative">
        <PlaceholderPortrait label="Prasanth Bhaskar, Director" className="aspect-[4/5] w-full" />
        <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-line bg-bg-elevated/90 p-5 backdrop-blur-xl sm:left-auto sm:w-72">
          <p className="font-display text-2xl text-ink">Prasanth Bhaskar</p>
          <p className="text-sm text-muted">Director and Mortgage Broker</p>
        </div>
      </Reveal>
      <div>
        <SectionHeading
          eyebrow="Your neighbour, not a call centre"
          title={<>We&apos;ve sat on your side of the table.</>}
          intro="Prasanth arrived in Australia more than 25 years ago as a first-generation migrant. Since then he's bought a family home, built an investment portfolio and started a business, all here in Canberra. He knows how it feels to be new to the system, to stretch for a deposit, and to have a self-employed income a bank doesn't understand. That's the experience you get when you call us."
        />
        <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {prasanthFacts.map((f) => (
            <div key={f.k} className="bg-bg p-5">
              <dt className="font-medium text-ink">{f.k}</dt>
              <dd className="mt-1 text-sm text-muted">{f.v}</dd>
            </div>
          ))}
        </dl>
        <Button asChild variant="outline" className="mt-8">
          <Link href="/about">
            Meet the team <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
