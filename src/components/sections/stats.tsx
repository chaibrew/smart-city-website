import { CountUp } from "@/components/reactbits/count-up";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export function Stats() {
  const items = [
    { v: <CountUp to={site.googleRating.value} decimals={1} />, l: `Google rating from ${site.googleRating.count} reviews` },
    { v: <CountUp to={services.length} />, l: "Services, from first home loans to business finance" },
    { v: <CountUp to={new Date().getFullYear() - site.founded} suffix="+" />, l: `Years helping Canberrans, since ${site.founded}` },
    { v: <CountUp to={0} prefix="$" />, l: "Broker fee for home loans. The lender pays us" },
  ];
  return (
    <section aria-label="SmartCity at a glance" className="relative">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
        {items.map((it, i) => (
          <div key={i} className="bg-bg p-6 sm:p-8">
            <div className="font-display text-5xl text-ink sm:text-6xl">{it.v}</div>
            <p className="mt-2 text-sm leading-snug text-muted">{it.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
