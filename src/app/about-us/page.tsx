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

const values = [
  { t: "Trust", b: "We act with honesty, transparency and integrity, and put our clients' best interests first." },
  { t: "Expertise", b: "We know lender policy, and we explain how it applies to you before you apply." },
  { t: "Partnership", b: "We see every client relationship as a long-term one, and walk with you through each stage." },
  { t: "Simplicity", b: "We make home loans, business lending and asset finance easier to understand." },
  { t: "Commitment", b: "We focus on accurate, complete loan submissions that meet real needs." },
  { t: "Growth", b: "We help clients grow, from first homes to business expansions, and grow alongside them." },
];

const reasons = [
  "We treat you with respect.",
  "We're open about how we compare products and how we're paid, so you know exactly what you're signing up for.",
  "You're in control. You choose the bank, the product and the features.",
  "We're an independent business with no obligation to any one brand.",
  "We know lender policies, and we won't recommend a lender whose policy doesn't suit your situation.",
  "We help a wide range of clients, including PAYG, self-employed and people with past credit issues.",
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
            SmartCity was founded in 2016 with a clear purpose: to help everyday Australians navigate the home loan journey with confidence and clarity. Much of our business still comes from repeat clients and word of mouth.
          </p>
          <p>
            We began as a specialist home loan brokerage. Today we also help with business and commercial lending, SMSF lending and asset finance. Separately, we provide general advice on life, total and permanent disablement (TPD), trauma and income protection insurance, which does not take your individual circumstances into account.
          </p>
          <p>
            SmartCity is led by Prasanth Bhaskar, who holds a Diploma of Finance and Mortgage Broking Management and an MBA from the University of Technology Sydney (UTS). Prasanth focuses on clear communication, ethical advice and long-term client success.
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

      <section className="mx-auto grid max-w-7xl items-center gap-4 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-2 lg:gap-20">
        <Reveal><OfficePhoto /></Reveal>
        <div className="space-y-4">
          <div className="rounded-3xl border border-line bg-bg-elevated p-7 sm:p-10">
            <h2 className="font-display text-4xl text-ink">Our vision</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">To be a finance partner Australians trust, helping individuals and businesses reach their goals through clear advice and lasting relationships.</p>
          </div>
          <div className="rounded-3xl border border-line bg-bg-elevated p-7 sm:p-10">
            <h2 className="font-display text-4xl text-ink">Our mission</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">To deliver smart, reliable finance solutions, from home loans to commercial lending, with a focus on trust and precision.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <SectionHeading eyebrow="Core values" title={<>How we <em>work.</em></>} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.t} className="rounded-3xl border border-line p-7">
              <h3 className="text-xl font-medium text-ink">{v.t}</h3>
              <p className="mt-2 text-ink-soft">{v.b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-2">
        <SectionHeading eyebrow="Why choose SmartCity?" title={<>Plenty of brokers. <em>Here&apos;s why us.</em></>} />
        <ul className="space-y-4">
          {reasons.map((r) => (
            <li key={r} className="flex gap-4 rounded-2xl border border-line p-5 text-lg text-ink"><Check className="mt-1 size-5 shrink-0 text-accent" /> {r}</li>
          ))}
        </ul>
      </section>
      <div className="pb-20 sm:pb-28"><CtaSection /></div>
    </>
  );
}
