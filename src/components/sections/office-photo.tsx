import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function OfficePhoto({ className }: { className?: string }) {
  return (
    <figure className={cn("overflow-hidden rounded-3xl border border-line bg-bg-elevated", className)}>
      <Image
        src="/images/wright-office.jpg"
        alt="Reception at the SmartCity Loan Advisory office in Wright: timber feature wall with the SmartCity sign, white front desk and a glass meeting room."
        width={1940}
        height={1480}
        sizes="(min-width: 1024px) 600px, 100vw"
        className="h-auto w-full"
      />
      <figcaption className="p-5">
        <span className="block font-display text-2xl text-ink">Our office in Wright</span>
        <a className="text-sm text-muted hover:text-ink" href={site.mapsUrl} target="_blank" rel="noopener">{site.address.street}, {site.address.locality} {site.address.region} {site.address.postcode}</a>
      </figcaption>
    </figure>
  );
}
