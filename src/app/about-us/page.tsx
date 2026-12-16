import { CtaSection } from "@/components/sections/cta";
import { OfficePhoto } from "@/components/sections/office-photo";
import { PageHeader } from "@/components/sections/page-header";
import { Reveal } from "@/components/sections/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { prasanthFacts } from "@/components/sections/story";
import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us | Mortgage Broker in Canberra",
  description: "SmartCity Loan Advisory is a mortgage broker in Wright, Canberra, led by Prasanth Bhaskar. Helping home buyers, investors and businesses since 2016.",
  alternates: { canonical: "/about-us/" },
};

const promises = [
  { t: "You'll know how we're paid", b: "We tell you what the lender pays us, and how we compared your options." },
  { t: "You stay in control", b: "You choose the lender, the loan and the features. We explain the trade-offs." },
  { t: "Your interests come first", b: "We won't recommend a lender that doesn't suit your situation, and we'll tell you what's realistic." },
  { t: "You'll be treated with respect", b: "Employed, self-employed or with a past credit issue, you're welcome here." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader flora="wattle" crumbs={[{ name: "About us", path: "/about-us/" }]} eyebrow="About SmartCity" title={<>Canberra is home. <em>We&apos;d like it to be yours too.</em></>} intro="We're a small, local team in Wright. We've bought here, invested here and are raising our families here, and we bring that experience to every loan." />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <figure className="overflow-hidden rounded-3xl border border-line bg-bg-elevated">
            <Image src="/images/prasanth-bhaskar.jpg" alt="Prasanth Bhaskar, Director and Mortgage Broker at SmartCity Loan Advisory" width={1180} height={1475} sizes="(min-width: 1024px) 600px, 100vw" className="h-auto w-full" />
            <figcaption className="p-5">
              <span className="block font-display text-2xl text-ink">Prasanth Bhaskar</span>
              <span className="text-sm text-muted">Director and Mortgage Broker</span>
            </figcaption>
          </figure>
        </Reveal>
        <div className="space-y-6 text-lg leading-relaxed text-ink-soft">
          <SectionHeading eyebrow="Our story" title="Helping Australians home since 2016." />
          <p>
            SmartCity started in 2016 to help everyday Australians get a home loan with confidence. Much of our business still comes from repeat clients and word of mouth.
          </p>
          <p>
            Home loans are still our specialty. Today we also help with business, commercial and vehicle finance, and loans for self-managed super funds. Separately, we provide general advice on life, disability, critical illness and income protection insurance, which does not take your individual circumstances into account.
          </p>
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line text-base sm:grid-cols-2">
            {prasanthFacts.map((f) => (
              <div key={f.k} className="bg-bg p-5">
                <dt className="font-medium text-ink">{f.k}</dt>
                <dd className="mt-1 text-sm text-muted">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-2 lg:gap-20">
        <Reveal><OfficePhoto /></Reveal>
        <div>
          <SectionHeading eyebrow="Our promises" title={<>What you can <em>count on.</em></>} />
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {promises.map((p) => (
              <li key={p.t} className="flex gap-4 py-5">
                <Check className="mt-1 size-5 shrink-0 text-accent" />
                <div>
                  <h3 className="text-xl font-medium text-ink">{p.t}</h3>
                  <p className="mt-1 text-ink-soft">{p.b}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="pb-20 sm:pb-28"><CtaSection /></div>
    </>
  );
}
