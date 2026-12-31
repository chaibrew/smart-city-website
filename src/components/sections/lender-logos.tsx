import { lenderLogo, lenders } from "@/lib/lenders";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function LenderLogos({ className }: { className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6", className)}>
      {lenders.map((l) => (
        <li key={l.logo} className="overflow-hidden rounded-2xl border border-line bg-white">
          <Image src={lenderLogo(l.logo)} alt={l.name} width={500} height={250} sizes="(min-width: 1024px) 190px, 45vw" className="h-auto w-full" />
        </li>
      ))}
    </ul>
  );
}
