import { CtaSection } from "@/components/sections/cta";
import { PageHeader } from "@/components/sections/page-header";
import { PlaceholderPortrait } from "@/components/sections/placeholder-portrait";
import { Reveal } from "@/components/sections/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { prasanthFacts } from "@/components/sections/story";
import { breadcrumbJsonLd } from "@/lib/schema";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Local Canberra Mortgage Brokers",
  description: "Meet Prasanth Bhaskar and the SmartCity team: local Canberra mortgage brokers in Wright who've bought, invested and built a life here since 2016.",
  alternates: { canonical: "/about" },
};

const team = [
  { name: "Prasanth Bhaskar", role: "Director and Mortgage Broker", bio: "MBA (UTS), Diploma of Finance and Mortgage Broking. Founded SmartCity in 2016." },
  { name: "Team member", role: "Role to be confirmed", bio: "Name, photo and a line about them coming soon." },
  { name: "Team member", role: "Role to be confirmed", bio: "Name, photo and a line about them coming soon." },
  { name: "Team member", role: "Role to be confirmed", bio: "Name, photo and a line about them coming soon." },
];

const values = [
  { t: "Straight answers", b: "If a loan isn't right for you, or now isn't the time, we'll tell you." },
  { t: "Your choice", b: "We show you the options and the trade-offs. You choose the lender and the loan." },
  { t: "Fully disclosed", b: "We explain how we're paid and how we compare products. No surprises." },
  { t: "Here for the long run", b: "Most of our clients come back, or send their friends. We check in every year." },
];

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])) }} />
      <PageHeader flora="wattle" eyebrow="About SmartCity" title={<>Canberra is home. <em>We&apos;d like it to be yours too.</em></>} intro="We're a small, local team in Wright. We've bought here, invested here and are raising our families here, and we bring that experience to every loan." />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 sm:pb-28 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <PlaceholderPortrait label="Prasanth Bhaskar with family" className="aspect-[4/3] w-full sm:aspect-[4/5]" tone={2} />
        </Reveal>
        <div className="space-y-6 text-lg leading-relaxed text-ink-soft">
          <SectionHeading eyebrow="Our story" title="From Kerala to Canberra." />
          <p>
            Prasanth Bhaskar is a Malayalee who moved to Australia more than 25 years ago as a first-generation migrant. Like a lot of new arrivals, he had to learn the Australian property and lending system from the ground up.
          </p>
          <p>
            Since then he&apos;s earned an MBA from the University of Technology Sydney, bought the home where he's raising his family of four, built an investment property portfolio, and in 2016 started his own business. That business is SmartCity.
          </p>
          <p>
            It&apos;s why we work the way we do. We explain things plainly, we answer the phone, and we treat every client the way we&apos;d want our own family treated, whether you&apos;re buying your first unit in Belconnen or your fifth investment property.
          </p>
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line text-base sm:grid-cols-2">
            {prasanthFacts.map((f) => (
              <div key={f.k} className="bg-bg p-5">
                <dt className="font-medium text-ink">{f.k}</dt>
                <dd className="mt-1 text-sm text-muted">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:pb-28 sm:px-8">
        <SectionHeading eyebrow="The team" title={<>The people <em>you&apos;ll talk to.</em></>} />
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-12 sm:gap-6 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <article>
                <PlaceholderPortrait label={m.name} className="aspect-[4/5] w-full" tone={i} />
                <h3 className="mt-4 font-display text-2xl text-ink sm:mt-5 sm:text-3xl">{m.name}</h3>
                <p className="text-sm font-medium text-accent">{m.role}</p>
                <p className="mt-2 text-sm text-ink-soft sm:text-base">{m.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:pb-28 sm:px-8">
        <SectionHeading eyebrow="What we believe" title={<>How we <em>work.</em></>} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.t} className="rounded-3xl border border-line p-7">
              <h3 className="text-xl font-medium text-ink">{v.t}</h3>
              <p className="mt-2 text-ink-soft">{v.b}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="pb-20 sm:pb-28"><CtaSection /></div>
    </>
  );
}
