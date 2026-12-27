import { BrandIcon } from "@/components/brand-icons";
import { PageHeader } from "@/components/sections/page-header";
import { site } from "@/lib/site";
import { ArrowUpRight, Phone } from "lucide-react";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Apply Now | Home Loan Application",
  description: "Start your home loan application with our guided questionnaire. SmartCity Loan Advisory reviews your answers and contacts you about your options.",
  alternates: { canonical: "/apply-now/" },
};

// Guided Home Loan Application Questionnaire, hosted by Cognito Forms. The form is edited in the Cognito account.
const embed = "https://www.cognitoforms.com/f/gFglBonIsEG0sqmVBMiIcQ/12";
const direct = "https://www.cognitoforms.com/smartcity3/HomeLoanApplicationGuidedQuestionnaire";

export default function ApplyPage() {
  return (
    <>
      <PageHeader flora="wattle" crumbs={[{ name: "Apply now", path: "/apply-now/" }]} eyebrow="Apply now" title={<>Start your <em>application.</em></>} intro="Answer the guided questions below. We'll review your answers and call you to talk through your options.">
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-ink-soft">
          <a className="inline-flex items-center gap-2 py-1 hover:text-ink" href={site.phoneHref}><Phone className="size-4 text-accent" /> Call {site.phone}</a>
          <a className="inline-flex items-center gap-2 py-1 hover:text-ink" href={site.whatsappHref} target="_blank" rel="noopener"><BrandIcon name="whatsapp" className="size-4 text-accent" /> WhatsApp {site.whatsapp}</a>
        </div>
      </PageHeader>
      <section aria-label="Application form" className="mx-auto max-w-5xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="rounded-[2rem] border border-line bg-white p-4 sm:p-8">
          <iframe src={embed} title="Guided Home Loan Application Questionnaire" allow="payment" className="min-h-[900px] w-full border-0 [color-scheme:light]" height={900} />
          <Script src="https://www.cognitoforms.com/f/iframe.js" strategy="afterInteractive" />
        </div>
        <p className="mt-5 text-sm text-muted">
          Form not loading? <a className="inline-flex items-center gap-1 text-ink underline underline-offset-4" href={direct} target="_blank" rel="noopener">Open it in a new tab <ArrowUpRight className="size-3.5" /></a>
        </p>
        <p className="mt-3 text-sm text-muted">Credit is subject to the lender&apos;s assessment and approval. {site.compliance.credit}</p>
      </section>
    </>
  );
}
