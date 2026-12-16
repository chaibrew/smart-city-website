import { Inline } from "@/components/content/markdown";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { FaqList } from "@/components/sections/faq-list";
import { LenderLogos } from "@/components/sections/lender-logos";
import { NextSteps } from "@/components/sections/next-steps";
import { OfficePhoto } from "@/components/sections/office-photo";
import { PageHeader } from "@/components/sections/page-header";
import { PillLinks } from "@/components/sections/pill-links";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceIcon } from "@/components/service-icon";
import { Button } from "@/components/ui/button";
import { locations, type Location } from "@/lib/locations";
import { faqJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";
import { ArrowRight, Check, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

// One form (in the header, #enquire), then what is specific to the place, then how we help.

export function locationMetadata(l: Location): Metadata {
  const path = `/${l.slug}/`;
  return {
    title: l.metaTitle,
    description: l.metaDescription,
    alternates: { canonical: path },
    openGraph: { title: `${l.metaTitle} | ${site.name}`, description: l.metaDescription, url: path },
  };
}

const benefits = [
  "We compare rates, fees and features across our lenders",
  "We check which schemes and concessions you may be eligible for",
  "We help with the paperwork and keep you updated",
  "We explain the costs before you commit",
];

const more = [
  { icon: "RefreshCcw", t: "Refinancing", b: "See if switching is worth it after costs.", href: "/services/refinancing/" },
  { icon: "TrendingUp", t: "Investment loans", b: "Finance for a property you'll rent out.", href: "/property-investment-loans/" },
  { icon: "PiggyBank", t: "Low deposit loans", b: "Deposits from 5% for eligible buyers.", href: "/low-deposit-home-loans/" },
  { icon: "Truck", t: "Car, truck and equipment finance", b: "For home or business.", href: "/asset-finance/" },
  { icon: "Briefcase", t: "Business loans", b: "For day-to-day costs or growth.", href: "/business-loans/" },
  { icon: "ShieldCheck", t: "Life insurance", b: "General advice only.", href: "/insurance-advice/" },
];

const firstHome: Record<Location["state"], string> = {
  ACT: "Eligible buyers pay no stamp duty in the ACT on purchases from 1 July 2026, and may need only a 5% deposit under the [Australian Government 5% Deposit Scheme](/home-guarantee-scheme-loans/).",
  NSW: "NSW has its own stamp duty and concession rules. Eligible buyers may also need only a 5% deposit under the [Australian Government 5% Deposit Scheme](/home-guarantee-scheme-loans/), which applies across Australia.",
  NT: "The Northern Territory has its own stamp duty and grant rules. Eligible buyers may also need only a 5% deposit under the [Australian Government 5% Deposit Scheme](/home-guarantee-scheme-loans/), which applies across Australia.",
  QLD: "Queensland has its own stamp duty and grant rules. Eligible buyers may also need only a 5% deposit under the [Australian Government 5% Deposit Scheme](/home-guarantee-scheme-loans/), which applies across Australia.",
};

export function LocationPage({ location: l }: { location: Location }) {
  const path = `/${l.slug}/`;
  const remote = l.district === "further" || l.name === "Wollongong"; // too far to call ourselves local
  const home = l.name === "Wright";
  const nearby = locations.filter((o) => o.district === l.district && o.slug !== l.slug);
  const jsonld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Mortgage broker in ${l.name}`,
      description: l.metaDescription,
      provider: { "@id": `${site.url}/#business` },
      areaServed: { "@type": "Place", name: `${l.name}, ${l.state}` },
      url: `${site.url}${path}`,
    },
    ...(l.faqs ? [faqJsonLd(l.faqs)] : []),
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      <PageHeader
        long
        crumbs={[{ name: "Areas we service", path: "/areas-we-service/" }, { name: l.name, path }]}
        eyebrow={`${l.name}, ${l.state}`}
        title={<>Trusted Mortgage Broker in <em>{l.name}</em></>}
        aside={<div id="enquire" className="scroll-mt-28"><EnquiryForm compact title="Start with a free chat" suburb={l.name} /></div>}
        intro={remote ? `We help ${l.name} home buyers and owners by phone and video, from our office in Canberra.` : home ? "Your local broker, with an office in the suburb. Meet us here, or talk by phone or video." : `We help ${l.name} home buyers and owners from our office in Wright. Meet us there, or talk by phone or video.`}
      >
        <p className="mt-4 text-lg font-medium text-ink">Free for home loans, and no credit check to chat.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="glow"><Link href="#enquire">Book a free chat <ArrowRight /></Link></Button>
          <Button asChild size="lg" variant="outline"><a href={site.phoneHref}><Phone /> {site.phone}</a></Button>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl space-y-20 px-5 pb-20 sm:space-y-28 sm:px-8 sm:pb-28">
        <section className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading title={<>Buying a Home in {l.name}</>} />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">{l.local}</p>
          </div>
          <div>
            <SectionHeading title={<>First Home Buyer Loans in {l.name}</>} />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft"><Inline text={firstHome[l.state]} /></p>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft"><Inline text="We check what you may be eligible for and explain the costs. Read more about [first home buyer loans](/services/first-home-buyers/) and [home loans](/home-loans/)." /></p>
          </div>
        </section>

        <section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <OfficePhoto />
          <div>
            <SectionHeading title={<>How we help {l.name} <em>buyers and owners</em></>} />
            <ul className="mt-8 space-y-4">
              {benefits.map((b) => (
                <li key={b} className="flex gap-4 text-lg text-ink"><Check className="mt-1 size-5 shrink-0 text-accent" /> {b}</li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <SectionHeading title={<>What <em>happens next</em></>} intro="Send the form at the top of this page, or call us." />
          <NextSteps cards className="mt-10" />
        </section>

        <section className="grid gap-10 rounded-[2rem] border border-line bg-bg-elevated p-7 sm:p-12 lg:grid-cols-2">
          <SectionHeading title="How much could you borrow?" />
          <div className="space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>In one call, we can give you an estimate based on your income, expenses and debts. It isn&apos;t a loan approval, but it shows you where you stand.</p>
            <div className="flex flex-wrap gap-3 pt-3">
              <Button asChild variant="outline"><Link href="/calculators/">Try our calculators</Link></Button>
              <Button asChild variant="outline"><Link href="/apply-now/">Ready? Apply now</Link></Button>
            </div>
          </div>
        </section>

        <section>
          <SectionHeading title="More ways we can help" />
          <ul className="mt-10 grid gap-x-12 border-t border-line sm:grid-cols-2">
            {more.map((s) => (
              <li key={s.t} className="border-b border-line">
                <Link href={s.href} className="group flex min-h-20 items-center gap-4 py-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ink/5 text-brand"><ServiceIcon name={s.icon} className="size-5" strokeWidth={1.6} /></span>
                  <span className="min-w-0 flex-1"><span className="block font-medium text-ink">{s.t}</span><span className="block text-ink-soft">{s.b}</span></span>
                  <ArrowRight className="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {l.timing && (
          <section className="grid gap-8 lg:grid-cols-2">
            <SectionHeading title="How long does approval take?" />
            <p className="text-lg leading-relaxed text-ink-soft">It depends on the lender, the loan and how complete your documents are. We check current waiting times, help you get the paperwork right the first time and keep you updated.</p>
          </section>
        )}

        <section>
          <SectionHeading title="Lenders we compare" intro="Major banks and specialist lenders, side by side. Not every lender suits every borrower." />
          <LenderLogos className="mt-10" />
        </section>

        {l.faqs && (
          <section id="faq" className="grid scroll-mt-28 gap-12 lg:grid-cols-3">
            <SectionHeading eyebrow="FAQ" title={`Home loans in ${l.name}`} />
            <div className="lg:col-span-2"><FaqList items={l.faqs} /></div>
          </section>
        )}

        <section>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">Other areas we service</h2>
          <PillLinks className="mt-5" links={[...nearby.map((o) => ({ href: `/${o.slug}/`, label: o.name })), { href: "/areas-we-service/", label: "All areas" }, { href: "/", label: "SmartCity home page" }]} />
        </section>

        <section className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-10">
          <div>
            <p className="font-display text-4xl text-ink">Ready when you are.</p>
            <p className="mt-2 text-sm text-muted">This page is general information only. Credit is subject to lender approval, and fees, charges and conditions apply.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" variant="glow"><Link href="#enquire">Book a free chat <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline"><a href={site.phoneHref}><Phone /> {site.phone}</a></Button>
          </div>
        </section>
      </div>
    </>
  );
}
