import { CtaSection } from "@/components/sections/cta";
import { FaqList } from "@/components/sections/faq-list";
import { PageHeader } from "@/components/sections/page-header";
import { PillLinks } from "@/components/sections/pill-links";
import { faqs } from "@/lib/faqs";
import { faqJsonLd } from "@/lib/schema";
import { services } from "@/lib/services";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mortgage Broker FAQ",
  description: "Answers to common questions about using a mortgage broker in Canberra: costs, approval times, documents, deposits and more.",
  alternates: { canonical: "/faq/" },
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
      <PageHeader crumbs={[{ name: "FAQ", path: "/faq/" }]} flora="orchid" eyebrow="FAQ" title={<>Plain answers to <em>common questions.</em></>} />
      <section aria-labelledby="faq-heading" className="mx-auto max-w-4xl px-5 pb-20 sm:pb-28 sm:px-8"><h2 id="faq-heading" className="sr-only">Common questions</h2><FaqList items={faqs} />
        <h2 className="mt-16 font-display text-4xl text-ink">Questions about a <em>particular loan?</em></h2>
        <p className="mt-3 text-lg text-ink-soft">Each service page answers the questions we hear most about that loan.</p>
        <PillLinks className="mt-6" links={services.map((s) => ({ href: `${s.path}#faq`, label: s.title }))} />
      </section>
      <div className="pb-20 sm:pb-28"><CtaSection /></div>
    </>
  );
}
