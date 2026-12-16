import { CountUp } from "@/components/reactbits/count-up";
import { site } from "@/lib/site";

export function Stats() {
  const items = [
    { v: "$0", l: "Broker fee for home loans. The lender pays us" },
    { v: "Same day", l: "When we usually call you back, on business days" },
    { v: <CountUp to={new Date().getFullYear() - site.founded} suffix="+" />, l: `Years helping Canberrans, since ${site.founded}` },
  ];
  return (
    <section aria-label="SmartCity at a glance" className="relative">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-3">
        {items.map((it, i) => (
          <div key={i} className="bg-bg p-6 max-lg:first:col-span-2 sm:p-8">
            <div className="font-display text-4xl text-ink sm:text-6xl">{it.v}</div>
            <p className="mt-2 text-sm leading-snug text-muted">{it.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
