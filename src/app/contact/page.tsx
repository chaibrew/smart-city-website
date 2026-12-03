import { EnquiryForm } from "@/components/sections/enquiry-form";
import { PageHeader } from "@/components/sections/page-header";
import { breadcrumbJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";
import { Mail, MapPin, Phone, Smartphone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact a Canberra Mortgage Broker",
  description: "Make an enquiry with SmartCity Loan Advisory, Shop 11, 4 Gornall Street, Wright ACT. Call 1300 046 926 or fill in our short form for a free chat.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const items = [
    { i: Phone, l: "Call", v: site.phone, h: site.phoneHref },
    { i: Smartphone, l: "Mobile", v: site.mobile, h: site.mobileHref },
    { i: Mail, l: "Email", v: site.email, h: `mailto:${site.email}` },
    { i: MapPin, l: "Visit", v: `${site.address.street}, ${site.address.locality} ${site.address.region} ${site.address.postcode}`, h: site.mapsUrl },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])) }} />
      <PageHeader flora="waratah" eyebrow="Contact" title={<>Let&apos;s have <em>a chat.</em></>} intro="Fill in the form and we'll call you back, usually the same business day. Prefer to talk now? Call us." />
      <section id="enquire" className="mx-auto grid max-w-7xl scroll-mt-28 grid-cols-1 gap-12 px-5 pb-20 sm:pb-28 sm:px-8 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3"><EnquiryForm /></div>
        <aside className="min-w-0 space-y-3 lg:col-span-2">
          {items.map(({ i: Icon, l, v, h }) => (
            <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noopener" className="flex items-start gap-4 rounded-2xl border border-line p-5 transition hover:bg-ink/5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink/5 text-accent"><Icon className="size-5" /></span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">{l}</span>
                <span className="block text-lg text-ink [overflow-wrap:anywhere]">{v.includes("@") ? <>{v.split("@")[0]}@<wbr />{v.split("@")[1]}</> : v}</span>
              </span>
            </a>
          ))}
          <p className="px-1 pt-2 text-sm text-muted">Appointments in person in Wright, by phone or by video. Evening times available on request.</p>
        </aside>
      </section>
    </>
  );
}
