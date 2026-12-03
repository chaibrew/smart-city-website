import { PageHeader } from "@/components/sections/page-header";
import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Disclaimer", alternates: { canonical: "/disclaimer" } };

export default function DisclaimerPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Disclaimer" />
      <section className="mx-auto max-w-3xl space-y-5 px-5 pb-20 sm:pb-28 text-lg leading-relaxed text-ink-soft sm:px-8">
        <p>{site.compliance.credit}</p>
        <p>{site.compliance.insurance}</p>
        <p>{site.compliance.generalAdvice}</p>
        <p>{site.compliance.calculators}</p>
        <p>The information on this website is general in nature and does not take into account your personal objectives, financial situation or needs. Lending criteria, fees and charges apply.</p>
      </section>
    </>
  );
}
