import { Birdwing } from "@/components/bush/birdwing";
import { RepaymentCalculator } from "@/components/calculators/repayment";
import { Hero } from "@/components/hero/hero";
import { CtaSection } from "@/components/sections/cta";
import { FaqList } from "@/components/sections/faq-list";
import { Lenders } from "@/components/sections/lenders";
import { Process } from "@/components/sections/process";
import { Reviews } from "@/components/sections/reviews";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServicesGrid } from "@/components/sections/services-grid";
import { Stats } from "@/components/sections/stats";
import { Story } from "@/components/sections/story";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/faqs";
import { faqJsonLd } from "@/lib/schema";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const homeFaqs = faqs.slice(0, 5);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(homeFaqs)) }} />
      <Hero />
      <div className="space-y-20 pb-20 pt-10 sm:space-y-36 sm:pb-28 sm:pt-12">
        <div className="px-5 sm:px-8"><Stats /></div>
        <ServicesGrid limit={8} />
        <Story />
        <Process />
        <Lenders />
        <Reviews />
        <section className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Run the numbers" title={<>What would my <em>repayments</em> be?</>} />
            <Button asChild variant="outline"><Link href="/calculators">Borrowing power calculator <ArrowRight /></Link></Button>
          </div>
          <RepaymentCalculator />
          <p className="mt-4 text-xs text-muted">Estimates only, not a quote or offer of credit.</p>
        </section>
        <section className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-3">
          <div>
            <SectionHeading eyebrow="FAQ" title={<>Good <em>questions.</em></>} intro={<>More in our <Link className="underline underline-offset-4" href="/faq">full FAQ</Link>.</>} />
            {/* A birdwing butterfly drifting through the empty space beside the questions */}
            <Birdwing className="ml-6 mt-10 hidden w-[110px] lg:block" />
          </div>
          <div className="lg:col-span-2"><FaqList items={homeFaqs} /></div>
        </section>
        <CtaSection />
      </div>
    </>
  );
}
