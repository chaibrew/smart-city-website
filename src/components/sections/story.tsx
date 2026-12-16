import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export const prasanthFacts = [
  { k: "Investor", v: "Owns and manages his own property portfolio" },
  { k: "Family man", v: "Dad in a family of four, raising his kids in Canberra" },
  { k: "Qualified", v: "MBA (UTS), Diploma of Finance and Mortgage Broking Management, FBAA accredited" },
  { k: "Small business owner", v: "Runs SmartCity from a shopfront in Wright" },
];

// Home keeps the three facts its paragraph does not already cover in full. About shows them all.
const homeFacts = ["Qualified", "Investor", "Family man"].flatMap((k) => prasanthFacts.filter((f) => f.k === k));

export function Story() {
  return (
    <section className="mx-auto grid max-w-7xl gap-x-20 gap-y-10 px-5 sm:px-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-5">
      <SectionHeading className="lg:col-start-2" eyebrow="Your neighbour, not a call centre" title={<>We&apos;ve sat on your side of the table.</>} />

      {/* One picture: Prasanth, with the office tucked into the corner */}
      <Reveal className="relative max-w-[520px] pb-10 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none">
        {/* The backdrop colour matches the photo, so the portrait blends into a frame of any height */}
        <figure className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-[#e5e5e7] lg:aspect-auto lg:h-full lg:min-h-[600px]">
          <Image src="/images/prasanth-bhaskar-wide.jpg" alt="Prasanth Bhaskar, Director and Mortgage Broker at SmartCity Loan Advisory" width={1300} height={1300} sizes="(min-width: 1024px) 600px, 100vw" className="absolute inset-x-0 bottom-0 h-[88%] w-full object-cover object-bottom" />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#060814]/90 to-transparent" />
          <figcaption className="absolute bottom-0 left-0 w-[54%] p-5 text-white sm:p-7">
            <span className="block font-display text-3xl leading-tight">Prasanth Bhaskar</span>
            <span className="mt-1 block text-sm text-white/80">Director and Mortgage Broker</span>
          </figcaption>
        </figure>
        <figure className="absolute -right-2 bottom-0 w-[42%] overflow-hidden rounded-2xl border-4 border-bg bg-bg-elevated shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] lg:-right-8">
          <Image src="/images/wright-office.jpg" alt="Reception at the SmartCity Loan Advisory office in Wright" width={1940} height={1480} sizes="(min-width: 1024px) 260px, 42vw" className="h-auto w-full" />
          <figcaption className="px-3 py-2 text-[13px] text-ink-soft">Our office in Wright</figcaption>
        </figure>
      </Reveal>

      <div className="lg:col-start-2">
        <p className="text-pretty text-lg leading-relaxed text-ink-soft">
          Prasanth Bhaskar, SmartCity&apos;s director and mortgage broker, has bought a family home, built an investment portfolio and started a business, all here in Canberra. He knows how it feels to stretch for a deposit, and to have a self-employed income a bank doesn&apos;t understand. That&apos;s the experience you get when you call us.
        </p>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {homeFacts.map((f) => (
            <div key={f.k} className="py-4 sm:grid sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="font-medium text-ink">{f.k}</dt>
              <dd className="text-ink-soft max-sm:mt-1">{f.v}</dd>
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
