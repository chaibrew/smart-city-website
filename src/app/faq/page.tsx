import { CtaSection } from "@/components/sections/cta";
import { FaqList } from "@/components/sections/faq-list";
import { PageHeader } from "@/components/sections/page-header";
import { faqs } from "@/lib/faqs";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";
import { services } from "@/lib/services";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mortgage Broker FAQ",
  description: "Answers to common questions about using a mortgage broker in Canberra: costs, approval times, documents, deposits and more.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const all = [...faqs, ...services.flatMap((s) => s.faqs)];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }]), faqJsonLd(all)]) }} />
      <PageHeader flora="orchid" eyebrow="FAQ" title={<>Plain answers to <em>common questions.</em></>} />
      <section aria-labelledby="faq-heading" className="mx-auto max-w-4xl px-5 pb-20 sm:pb-28 sm:px-8"><h2 id="faq-heading" className="sr-only">Common questions</h2><FaqList items={all} /></section>
      <div className="pb-20 sm:pb-28"><CtaSection /></div>
    </>
  );
}
