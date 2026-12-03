import { cn } from "@/lib/utils";
import { Lorikeet } from "./lorikeet";
import { PowerfulOwl } from "./powerful-owl";

/** Lorikeet by day, Powerful Owl by night. Purely decorative. */
export function BushBird({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none select-none", className)}>
      <Lorikeet className="block h-auto w-full dark:hidden" />
      <PowerfulOwl className="hidden h-auto w-full dark:block" />
    </div>
  );
}
