import { BrandIcon } from "@/components/brand-icons";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHeader } from "@/components/sections/page-header";
import { SectionHeading } from "@/components/sections/section-heading";
import { site } from "@/lib/site";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact a Canberra Mortgage Broker",
  description: "Contact SmartCity Loan Advisory at Shop 11, 4 Gornall Street, Wright ACT. Call 1300 046 926, WhatsApp 0469 046 926 or send us your question online.",
  alternates: { canonical: "/contact-us/" },
};

export default function ContactPage() {
  const items = [
    { i: <Phone className="size-5" />, l: "Call", v: site.phone, h: site.phoneHref },
    { i: <BrandIcon name="whatsapp" className="size-5" />, l: "WhatsApp", v: site.whatsapp, h: site.whatsappHref },
    { i: <Mail className="size-5" />, l: "Email", v: site.email, h: `mailto:${site.email}` },
    { i: <MapPin className="size-5" />, l: "Visit", v: `${site.address.street}, ${site.address.locality} ${site.address.region} ${site.address.postcode}`, h: site.mapsUrl },
  ];
  return (
    <>
      <PageHeader flora="waratah" crumbs={[{ name: "Contact", path: "/contact-us/" }]} eyebrow="Contact" title={<>Let&apos;s have <em>a chat.</em></>} intro="Fill in the form and we'll call you back, usually the same business day. It's free, and there's no credit check. Prefer to talk now? Call us." />
      <section id="enquire" className="mx-auto grid max-w-7xl scroll-mt-28 grid-cols-1 gap-12 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3"><EnquiryForm title="Book a free chat" note="Takes about a minute." /></div>
        <aside className="min-w-0 space-y-3 lg:col-span-2">
          {items.map(({ i, l, v, h }) => (
            <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noopener" className="flex items-start gap-4 rounded-2xl border border-line p-5 transition hover:bg-ink/5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink/5 text-accent">{i}</span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">{l}</span>
                <span className="block text-lg text-ink [overflow-wrap:anywhere]">{v.includes("@") ? <>{v.split("@")[0]}@<wbr />{v.split("@")[1]}</> : v}</span>
              </span>
            </a>
          ))}
          <p className="px-1 pt-2 text-sm text-muted">Appointments in person in Wright, by phone or by video. Evening times available on request.</p>
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <SectionHeading eyebrow="After you send it" title={<>What <em>happens next.</em></>} />
        <NextSteps cards className="mt-10" />
      </section>

      {/* Appears once a video ID is added in lib/site.ts */}
      {site.whyChooseUsVideoId && (
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-5">
          <SectionHeading className="lg:col-span-2" eyebrow="Meet Prasanth" title={<>Why <em>choose us?</em></>} intro="A short hello from Prasanth on how we work and what to expect when you call." />
          <div className="relative aspect-video overflow-hidden rounded-3xl border border-line lg:col-span-3">
            <iframe className="absolute inset-0 size-full" src={`https://www.youtube-nocookie.com/embed/${site.whyChooseUsVideoId}`} title="Why choose SmartCity Loan Advisory?" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" />
          </div>
        </section>
      )}
    </>
  );
}
