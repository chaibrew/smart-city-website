import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const steps = [
  { t: "Tell us your plans", b: "Fill in a short enquiry or give us a call. We'll talk through where you are and where you want to be. No cost, no obligation, no credit check." },
  { t: "We do the comparing", b: "We compare home loans from major banks and specialist lenders on our panel, then show you the options side by side, in plain English." },
  { t: "We handle the paperwork", b: "Application, valuation, approval, conditions. We chase it all and keep you updated." },
  { t: "Keys, and beyond", b: "We're with you to settlement, then check in each year to make sure your loan still suits you." },
];

export function Process() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8">
      <SectionHeading eyebrow="How it works" title={<>Four steps. <em>We take most of them.</em></>} />
      <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.t}>
            <Reveal delay={i * 0.08} className="relative h-full rounded-3xl border border-line p-7">
              <span className="font-display text-6xl text-accent/90">0{i + 1}</span>
              <h3 className="mt-6 text-xl font-medium text-ink">{s.t}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.b}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
