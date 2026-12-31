import { Inline, MarkdownRows } from "@/components/content/markdown";
import { CtaSection } from "@/components/sections/cta";
import { FaqList } from "@/components/sections/faq-list";
import { PageHeader } from "@/components/sections/page-header";
import { PillLinks } from "@/components/sections/pill-links";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { getServiceContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { faqJsonLd } from "@/lib/schema";
import { getServiceByPath, type Service } from "@/lib/services";
import { site } from "@/lib/site";
import { ArrowRight, Check, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const kind = { home: "Home loans", business: "Finance", protect: "Protection" } as const;
// Pages where "find your way home" doesn't fit.
const NOT_HOME = new Set(["personal-loans", "business-loans", "commercial-loans", "asset-finance", "life-insurance"]);
const flora = { home: "wattle", business: "gum", protect: "hibiscus" } as const;

export function serviceMetadata(s: Service): Metadata {
  const { meta } = getServiceContent(s.slug);
  return pageMetadata({
    title: meta.metaTitle,
    description: meta.metaDescription,
    path: s.path,
    absoluteTitle: meta.metaTitle.endsWith("| SmartCity"), // already names the business
  });
}

export function ServicePage({ service: s }: { service: Service }) {
  const { meta, body, faqs } = getServiceContent(s.slug);
  const related = (meta.related ?? "").split(" ").filter(Boolean).map((href) => ({ href, label: getServiceByPath(href)?.title ?? "Home loan calculators" }));
  const jsonld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: meta.h1,
      description: meta.metaDescription,
      provider: { "@id": `${site.url}/#business` },
      areaServed: { "@type": "City", name: "Canberra" },
      url: `${site.url}${s.path}`,
    },
    ...(faqs.length ? [faqJsonLd(faqs)] : []),
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      <PageHeader long crumbs={[{ name: "Services", path: "/services/" }, { name: s.title, path: s.path }]} flora={flora[s.category]} eyebrow={kind[s.category]} title={meta.h1} intro={<Inline text={meta.intro} />}>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="glow"><Link href="#enquire">Book a free chat <ArrowRight /></Link></Button>
          <Button asChild size="lg" variant="outline"><a href={site.phoneHref}><Phone /> {site.phone}</a></Button>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl space-y-20 px-5 pb-20 sm:space-y-28 sm:px-8 sm:pb-28">
        <section className="grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="Is this you?" title={<>This is for you <em>if…</em></>} />
          <ul className="space-y-4">
            {s.forYouIf.map((f) => (
              <li key={f} className="flex gap-4 rounded-2xl border border-line p-5 text-lg text-ink">
                <Check className="mt-1 size-5 shrink-0 text-accent" /> {f}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeading eyebrow="How we help" title={<>What we <em>do for you.</em></>} />
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {s.howWeHelp.map((h, i) => (
              <li key={h.title} className="rounded-3xl border border-line bg-bg-elevated p-7">
                <span className="font-display text-5xl text-accent/90">0{i + 1}</span>
                <h3 className="mt-5 text-xl font-medium text-ink">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{h.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <MarkdownRows text={body} />

        {faqs.length > 0 && (
          <section id="faq" className="grid scroll-mt-28 gap-12 lg:grid-cols-3">
            <SectionHeading eyebrow="FAQ" title="Questions we hear a lot." />
            <div className="lg:col-span-2"><FaqList items={faqs} /></div>
          </section>
        )}

        <div className="flex gap-5 rounded-2xl border border-line p-6 text-sm leading-relaxed text-muted max-sm:flex-col">
          <Image src="/images/prasanth-bhaskar.jpg" alt="" width={1180} height={1475} sizes="80px" className="size-20 shrink-0 rounded-full object-cover object-[50%_22%]" />
          <div className="space-y-3">
          <p>
            Reviewed by <Link className="text-ink underline underline-offset-4" href="/about-us/">Prasanth Bhaskar</Link>, Director and Mortgage Broker, MBA (UTS), FBAA accredited. {site.compliance.credit}
          </p>
          {s.category === "protect" ? (
            <p>{site.compliance.insurance} {site.compliance.generalAdvice}</p>
          ) : (
            <p>This page is general information only. It does not consider your objectives, financial situation or needs. Credit is subject to the lender&apos;s assessment and approval, and fees, charges and conditions apply.</p>
          )}
          </div>
        </div>

        {related.length > 0 && (
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">Related pages</h2>
            <PillLinks className="mt-5" links={[...related, { href: "/calculators/", label: "Calculators" }, { href: "/", label: "SmartCity home page" }].filter((l, i, all) => all.findIndex((o) => o.href === l.href) === i)} />
          </section>
        )}
      </div>
      <div className="pb-20 sm:pb-28"><CtaSection defaultNeed={s.title} notHome={NOT_HOME.has(s.slug)} /></div>
    </>
  );
}
