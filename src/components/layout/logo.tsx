import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

// SmartCity mark from the current logo file, with the wordmark set live in Poppins
// so it stays readable on both night and sunrise backgrounds.
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="SmartCity Loan Advisory home page" className={cn("group flex min-h-11 items-center gap-2.5", className)}>
      <Image src="/brand/logo-mark-256.png" alt="" width={36} height={40} priority className="h-9 w-auto transition-transform duration-500 group-hover:-rotate-6" />
      <span className="font-logo leading-none">
        <span className="block text-[19px] font-semibold tracking-tight text-ink">SmartCity</span>
        <span className="block text-[9.5px] font-medium tracking-[0.14em] text-muted">LOAN ADVISORY</span>
      </span>
    </Link>
  );
}
