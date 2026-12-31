import { cn } from "@/lib/utils";
import Link from "next/link";

export function PillLinks({ links, className }: { links: { href: string; label: string }[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="inline-block rounded-full border border-line px-5 py-2.5 text-ink hover:bg-ink/5">{l.label}</Link>
        </li>
      ))}
    </ul>
  );
}
