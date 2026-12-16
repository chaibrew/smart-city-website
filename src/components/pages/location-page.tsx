import { Inline } from "@/components/content/markdown";
import { CtaSection } from "@/components/sections/cta";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { FaqList } from "@/components/sections/faq-list";
import { LenderLogos } from "@/components/sections/lender-logos";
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

// Keeps the section order of the live suburb landing pages:
// heading and form, first home buyer intro, local section, benefits, finance options, eligibility, lenders, why us, form.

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
  "Loan advice in plain English that fits your needs",
  "Comparisons across major banks and specialist lenders on our panel",
  "A clear view of rates, fees and loan features",
  "Help preparing a complete application, with updates along the way",
];

const solutions = [
  { icon: "House", t: "Home and investment loans", b: "Buying your first home or growing a property portfolio? We compare home and investment loan options and explain the trade-offs, so you can choose a loan that fits your plans.", href: "/home-loans/", cta: "Explore home loans" },
  { icon: "RefreshCcw", t: "Refinancing and property upgrades", b: "We review your current loan and show you the likely savings and the switching costs. If the lender agrees, you may also be able to use equity for renovations.", href: "/services/refinancing/", cta: "Explore refinancing" },
  { icon: "Truck", t: "Car, truck and asset finance", b: "Need finance for a car, truck or business equipment? We compare asset finance options and explain repayments and conditions. Credit is subject to lender approval.", href: "/asset-finance/", cta: "Explore asset finance" },
  { icon: "Briefcase", t: "Personal and business loans", b: "From personal milestones to business growth, we compare options and explain rates, fees and repayments. Credit is subject to lender approval.", href: "/business-loans/", cta: "Explore business loans" },
  { icon: "ShieldCheck", t: "General advice on life insurance", b: "We provide general advice on life, total and permanent disablement (TPD), trauma and income protection insurance. It doesn't take your objectives, financial situation or needs into account.", href: "/insurance-advice/", cta: "Explore life insurance" },
];

const reasons = [
  { t: "Clear process", b: "No jargon and no surprises. We explain each step before you take it." },
  { t: "Honest advice", b: "We have a legal duty to act in your best interests when we arrange a home loan." },
  { t: "Deep knowledge", b: "We work across home, investment, business and asset finance every day." },
  { t: "Different situations", b: "PAYG, self-employed or a past credit issue: we'll tell you what's realistic." },
];

export function LocationPage({ location: l }: { location: Location }) {
  const path = `/${l.slug}/`;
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
        aside={<EnquiryForm compact title="Start with a free chat" suburb={l.name} />}
        intro={`Personalised advice from a local broker. ${site.lenderClaim}. Rates and approval depend on the lender and your circumstances.`}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="glow"><Link href="/apply-now/">Apply now <ArrowRight /></Link></Button>
          <Button asChild size="lg" variant="outline"><a href={site.phoneHref}><Phone /> {site.phone}</a></Button>
        </div>
        <p className="mt-6 text-muted">Helping Canberra and surrounding areas since {site.founded}</p>
      </PageHeader>

      <div className="mx-auto max-w-7xl space-y-20 px-5 pb-20 sm:space-y-28 sm:px-8 sm:pb-28">
        <section className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading title={<>First Home Buyer Loans in {l.name}</>} />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Looking for a mortgage broker {l.name === "Wright" ? "in Wright" : `for ${l.name}`}? SmartCity Loan Advisory works with first home buyers, owner-occupiers, investors and refinancers in {l.name} and nearby. We compare lenders, explain the costs and help you prepare a complete application. We are based in Wright, ACT and work with clients by phone, video and in person by appointment.
            </p>
          </div>
          <div>
            <SectionHeading title={<>Buying a Home in {l.name}</>} />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">{l.local}</p>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              <Inline text="Explore our [home loans](/home-loans/), [first home buyer loans](/services/first-home-buyers/), [refinancing](/services/refinancing/), [low deposit home loans](/low-deposit-home-loans/) and [property investment loans](/property-investment-loans/), or try our [home loan calculators](/calculators/)." />
            </p>
            <p className="mt-4 text-sm text-muted">This is general information only and credit is subject to lender approval.</p>
          </div>
        </section>

        <section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <OfficePhoto />
          <div>
            <SectionHeading title={<>Benefits of Hiring Trusted Mortgage Advisors in {l.name}</>} intro="Buying or refinancing can feel confusing. Instead of dealing with banks on your own, you get:" />
            <ul className="mt-8 space-y-4">
              {benefits.map((b) => (
                <li key={b} className="flex gap-4 text-lg text-ink"><Check className="mt-1 size-5 shrink-0 text-accent" /> {b}</li>
              ))}
            </ul>
            <Button asChild className="mt-8"><Link href="#enquire">Talk to a broker</Link></Button>
          </div>
        </section>

        <section>
          <SectionHeading title="Flexible Finance Solutions" intro={`Looking for finance in ${l.name}? We can help with more than a home loan.`} />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {solutions.map((s, i) => (
              <li key={s.t} className={`flex flex-col rounded-3xl border border-line bg-bg-elevated p-7 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}>
                <span className="grid size-12 place-items-center rounded-2xl bg-ink/5 text-brand"><ServiceIcon name={s.icon} className="size-[22px]" strokeWidth={1.6} /></span>
                <h3 className="mt-6 font-display text-3xl leading-tight text-ink">{s.t} in {l.name}</h3>
                <p className="mb-6 mt-3 text-ink-soft">{s.b}</p>
                <Link href={s.href} className="mt-auto inline-flex min-h-11 items-center gap-2 font-medium text-ink hover:text-brand">{s.cta} <ArrowRight className="size-4" /></Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-10 rounded-[2rem] border border-line bg-bg-elevated p-7 sm:p-12 lg:grid-cols-2">
          <SectionHeading title="Check Your Loan Eligibility" />
          <div className="space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>Unsure how much you can borrow in {l.name}? In one call we can give you an indication of your borrowing capacity and the options that may suit you. This is an estimate only and not a credit approval.</p>
            <p>We look at your income, expenses and overall financial position, then explain options for first home loans, investment properties, refinancing, car or personal loans. We cannot promise approval, but we can help you apply with the right documents and expectations.</p>
            <div className="flex flex-wrap gap-3 pt-3">
              <Button asChild variant="glow"><Link href="/apply-now/">Start your application <ArrowRight /></Link></Button>
              <Button asChild variant="outline"><Link href="/calculators/">Use our calculators</Link></Button>
            </div>
          </div>
        </section>

        {l.timing && (
          <section className="grid gap-8 lg:grid-cols-2">
            <SectionHeading title="How long does approval take?" />
            <p className="text-lg leading-relaxed text-ink-soft">It depends on the lender, the loan and how complete your documents are. We check current turnaround times, help you get the paperwork right the first time and keep you updated while the lender assesses your application. Call us on <a className="text-ink underline underline-offset-4" href={site.phoneHref}>{site.phone}</a> to talk through your timeline.</p>
          </section>
        )}

        <section>
          <SectionHeading title="Lenders on our panel" intro={`${site.lenderClaim}. We look at rates, fees, features and lender policy with you.`} />
          <LenderLogos className="mt-10" />
        </section>

        {l.why && (
          <section>
            <SectionHeading title="Why SmartCity?" intro={`Choosing a mortgage broker in ${l.name} is a big step. Here's how we work.`} />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {reasons.map((r) => (
                <li key={r.t} className="rounded-3xl border border-line p-7"><h3 className="text-xl font-medium text-ink">{r.t}</h3><p className="mt-2 text-ink-soft">{r.b}</p></li>
              ))}
            </ul>
          </section>
        )}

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
      </div>
      <div className="pb-20 sm:pb-28"><CtaSection /></div>
    </>
  );
}
