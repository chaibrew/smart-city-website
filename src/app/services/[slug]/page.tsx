import { CtaSection } from "@/components/sections/cta";
import { FaqList } from "@/components/sections/faq-list";
import { PageHeader } from "@/components/sections/page-header";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";
import { ArrowRight, Check, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.metaTitle} | ${site.name}`, description: s.metaDescription, url: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((o) => o.category === s.category && o.slug !== s.slug).slice(0, 3);
  const jsonld = [
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      description: s.metaDescription,
      provider: { "@id": `${site.url}/#business` },
      areaServed: { "@type": "City", name: "Canberra" },
      url: `${site.url}/services/${s.slug}`,
    },
    ...(s.faqs.length ? [faqJsonLd(s.faqs)] : []),
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      <PageHeader flora={s.category === "home" ? "wattle" : s.category === "business" ? "gum" : "hibiscus"} eyebrow={`Services · ${s.category === "home" ? "Home loans" : s.category === "business" ? "Finance" : "Protection"}`} title={s.title} intro={s.intro}>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="glow"><Link href="#enquire">Talk to us about this <ArrowRight /></Link></Button>
          <Button asChild size="lg" variant="outline"><a href={site.phoneHref}><Phone /> {site.phone}</a></Button>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl space-y-20 sm:space-y-28 px-5 pb-20 sm:pb-28 sm:px-8">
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

        {s.faqs.length > 0 && (
          <section className="grid gap-12 lg:grid-cols-3">
            <SectionHeading eyebrow="FAQ" title="Questions we hear a lot." />
            <div className="lg:col-span-2"><FaqList items={s.faqs} /></div>
          </section>
        )}

        {s.slug === "life-insurance" && (
          <p className="rounded-2xl border border-line p-6 text-sm leading-relaxed text-muted">
            {site.compliance.insurance} {site.compliance.generalAdvice}
          </p>
        )}

        {others.length > 0 && (
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">Related</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {others.map((o) => (
                <Link key={o.slug} href={`/services/${o.slug}`} className="rounded-full border border-line px-5 py-2.5 text-ink hover:bg-ink/5">{o.title}</Link>
              ))}
            </div>
          </section>
        )}
      </div>
      <div className="pb-20 sm:pb-28"><CtaSection defaultNeed={s.title} /></div>
    </>
  );
}
