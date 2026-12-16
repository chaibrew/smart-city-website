import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const steps = [
  { t: "Tell us your plans", b: "Send a short enquiry or call us. We'll talk through where you are and where you want to be." },
  { t: "We do the comparing", b: "We compare rates, fees and features across our lenders, then show you the options side by side." },
  { t: "We handle the paperwork", b: "We help with the forms, chase the lender and tell you what's happening along the way." },
  { t: "Keys, and beyond", b: "We're with you until the home is yours, then check in each year to see if your loan still suits you." },
];

export function Process() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8">
      <SectionHeading eyebrow="How it works" title={<>Four steps. <em>We take most of them.</em></>} />
      <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.t}>
            <Reveal delay={i * 0.08} className="relative h-full rounded-3xl border border-line p-7 max-md:flex max-md:gap-5 max-md:p-5">
              <span className="font-display text-6xl text-accent/90 max-md:text-4xl">0{i + 1}</span>
              <div>
              <h3 className="text-xl md:mt-6 font-medium text-ink">{s.t}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.b}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
