import { BrandIcon } from "@/components/brand-icons";
import { site } from "@/lib/site";
import { Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "./enquiry-form";
import { NextSteps } from "./next-steps";
import { SectionHeading } from "./section-heading";

export function CtaSection({ defaultNeed }: { defaultNeed?: string }) {
  return (
    <section id="enquire" className="relative scroll-mt-28 py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_45%_at_75%_35%,color-mix(in_oklab,var(--brand)_18%,transparent),transparent),radial-gradient(40%_40%_at_10%_90%,color-mix(in_oklab,var(--glow)_14%,transparent),transparent)]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading
            eyebrow="Start here"
            title={<>Let&apos;s find <em>your way home.</em></>}
            intro="Tell us a little about your plans. Here's what happens next."
          />
          <NextSteps className="mt-8" />
          <ul className="mt-8 space-y-1 border-t border-line pt-6 text-ink-soft">
            <li className="flex items-center gap-3"><Phone className="size-5 shrink-0 text-accent" /><a className="inline-block min-w-0 py-2 [overflow-wrap:anywhere] hover:text-ink" href={site.phoneHref}>{site.phone}</a></li>
            <li className="flex items-center gap-3"><BrandIcon name="whatsapp" className="size-5 shrink-0 text-accent" /><a className="inline-block min-w-0 py-2 hover:text-ink" href={site.whatsappHref} target="_blank" rel="noopener">WhatsApp {site.whatsapp}</a></li>
            <li className="flex items-center gap-3"><Mail className="size-5 shrink-0 text-accent" /><a className="inline-block min-w-0 py-2 [overflow-wrap:anywhere] hover:text-ink" href={`mailto:${site.email}`}>{site.email.split("@")[0]}@<wbr />{site.email.split("@")[1]}</a></li>
            <li className="flex items-center gap-3"><MapPin className="size-5 shrink-0 text-accent" /><a className="inline-block min-w-0 py-2 [overflow-wrap:anywhere] hover:text-ink" href={site.mapsUrl} target="_blank" rel="noopener">{site.address.street}, {site.address.locality} {site.address.region}</a></li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <EnquiryForm defaultNeed={defaultNeed} />
        </div>
      </div>
    </section>
  );
}
