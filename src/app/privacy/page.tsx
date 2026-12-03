import { PageHeader } from "@/components/sections/page-header";
import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" />
      <section className="mx-auto max-w-3xl space-y-5 px-5 pb-20 sm:pb-28 text-lg leading-relaxed text-ink-soft sm:px-8">
        <p className="rounded-2xl border border-dashed border-glow/60 p-5 text-base">
          Placeholder: paste the full privacy policy from the current website (or your licensee&apos;s template) here before launch.
        </p>
        <p>
          {site.name} collects the personal information you give us through this website, such as your name, phone number and email, so we can respond to your enquiry. We handle it in line with the Privacy Act 1988 (Cth) and the Australian Privacy Principles.
        </p>
        <p>
          To ask about or access your information, contact us at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> or {site.phone}.
        </p>
      </section>
    </>
  );
}
