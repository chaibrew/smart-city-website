import { LenderLogos } from "./lender-logos";
import { SectionHeading } from "./section-heading";

export function Lenders() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8">
      <SectionHeading
        eyebrow="Our lender panel"
        title={<>Many lenders. <em>One conversation.</em></>}
        intro="Banks can only offer you their own loans. We compare home loans from major banks and specialist lenders on our panel, so the loan fits you rather than the other way round."
      />
      <LenderLogos className="mt-12" />
      <p className="mt-6 text-xs text-muted">Lender panel as at December 2026. Not every lender suits every borrower. Lender names and logos are trademarks of their owners.</p>
    </section>
  );
}
