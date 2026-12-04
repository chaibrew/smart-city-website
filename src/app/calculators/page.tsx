import { PetalCarpet } from "@/components/bush/jacaranda-canopy";
import { BorrowingCalculator } from "@/components/calculators/borrowing";
import { RepaymentCalculator } from "@/components/calculators/repayment";
import { CtaSection } from "@/components/sections/cta";
import { PageHeader } from "@/components/sections/page-header";
import { SectionHeading } from "@/components/sections/section-heading";
import { breadcrumbJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home Loan Calculators | Repayments & Borrowing Power",
  description: "Estimate your home loan repayments and how much you could borrow. Free calculators from a local Canberra mortgage broker.",
  alternates: { canonical: "/calculators" },
};

export default function CalculatorsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Calculators", path: "/calculators" }])) }} />
      <PageHeader flora="jacaranda" eyebrow="Calculators" title={<>Run the numbers, <em>then run them by us.</em></>} />
      <div className="mx-auto max-w-7xl space-y-16 sm:space-y-24 px-5 pb-16 sm:px-8">
        <section>
          <SectionHeading title="Repayment calculator" intro="See your repayments for any loan amount, rate and term." />
          <div className="mt-10"><RepaymentCalculator /></div>
        </section>
        <section>
          <SectionHeading title="Borrowing power calculator" intro="A rough guide to how much a lender might let you borrow." />
          <div className="mt-10"><BorrowingCalculator /></div>
        </section>
        <p className="max-w-3xl text-sm text-muted">{site.compliance.calculators}</p>
      </div>
      <div className="relative py-20 sm:py-28">
        <CtaSection />
        {/* Jacaranda petals that have drifted all the way down the page, gathered above the footer */}
        <PetalCarpet />
      </div>
    </>
  );
}
