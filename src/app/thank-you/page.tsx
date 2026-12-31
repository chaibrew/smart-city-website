import { NextSteps } from "@/components/sections/next-steps";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { CheckCircle2, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

// The enquiry form sends people here. Loading this page is what records the Google Ads conversion
// (see components/analytics.tsx), so don't link to it from anywhere else.
export const metadata: Metadata = {
  title: "Thank You",
  description: "Your enquiry has been received.",
  alternates: { canonical: "/thank-you/" },
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-3xl flex-col items-center justify-center px-5 pb-20 pt-32 text-center">
      <CheckCircle2 className="size-14 text-accent" />
      <h1 className="mt-6 font-display text-6xl text-ink sm:text-7xl">Thank you</h1>
      <p className="mt-5 text-lg leading-relaxed text-ink-soft">
        We have your details. Here&apos;s what happens next.
      </p>
      <NextSteps className="mt-9 max-w-md text-left" />
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg"><Link href="/">Back to the home page</Link></Button>
        <Button asChild size="lg" variant="outline"><a href={site.phoneHref}><Phone /> {site.phone}</a></Button>
      </div>
    </section>
  );
}
