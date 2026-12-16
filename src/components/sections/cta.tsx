import { BrandIcon } from "@/components/brand-icons";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { Phone } from "lucide-react";
import Image from "next/image";
import { EnquiryForm } from "./enquiry-form";
import { NextSteps } from "./next-steps";
import { SectionHeading } from "./section-heading";

// The form leads; the left side says who calls and what happens. On phones the order is heading, form, steps.
// notHome: for pages that aren't (only) about buying a home, such as business, car and personal loans.
export function CtaSection({ defaultNeed, notHome = false }: { defaultNeed?: string; notHome?: boolean }) {
  return (
    <section id="enquire" className="relative scroll-mt-28 py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_45%_at_75%_35%,color-mix(in_oklab,var(--brand)_18%,transparent),transparent),radial-gradient(40%_40%_at_10%_90%,color-mix(in_oklab,var(--glow)_14%,transparent),transparent)]" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-y-10 px-5 sm:px-8 lg:grid-cols-5 lg:grid-rows-[auto_1fr] lg:gap-x-12">
        <div className="min-w-0 lg:col-span-2">
          <SectionHeading eyebrow="Start here" title={notHome ? <>Let&apos;s talk <em>it through.</em></> : <>Let&apos;s find <em>your way home.</em></>} />
          <div className="mt-8 flex items-center gap-4">
            <Image src="/images/prasanth-bhaskar.jpg" alt="Prasanth Bhaskar" width={1180} height={1475} sizes="80px" className="size-20 shrink-0 rounded-full object-cover object-[50%_22%]" />
            <p className="text-lg leading-relaxed text-ink-soft">Prasanth or one of the team will call you, usually the same business day.</p>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-3 lg:col-start-3 lg:row-span-2 lg:row-start-1">
          <EnquiryForm defaultNeed={defaultNeed} title="Book a free chat" note="Takes about a minute." example={notHome ? "e.g. The best time to call is after lunch" : undefined} />
        </div>
        <div className="min-w-0 lg:col-span-2 lg:row-start-2">
          <NextSteps brief />
          <div className="mt-8 border-t border-line pt-6">
            <p className="font-medium text-ink">Prefer to talk now?</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button asChild variant="outline"><a href={site.phoneHref}><Phone /> {site.phone}</a></Button>
              <Button asChild variant="outline"><a href={site.whatsappHref} target="_blank" rel="noopener"><BrandIcon name="whatsapp" /> WhatsApp us</a></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
