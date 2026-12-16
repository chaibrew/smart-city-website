"use client";

import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
import { Button } from "@/components/ui/button";
import { moreNav, nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={cn(
          "mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full px-4 transition-all duration-500 sm:px-5",
          scrolled || open ? "border border-line bg-bg/75 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.4)] backdrop-blur-xl" : "border border-transparent",
        )}
      >
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "rounded-full px-3 py-2 text-[15px] xl:px-4 text-ink-soft transition-colors hover:text-ink",
                (n.href === "/" ? pathname === "/" : pathname.startsWith(n.href)) && "text-ink",
              )}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={site.phoneHref} className="hidden items-center gap-2 px-2 text-sm text-ink-soft hover:text-ink xl:flex">
            <Phone className="size-4" /> {site.phone}
          </a>
          <AnimatedThemeToggler />
          <Button asChild size="sm" variant="outline" className="hidden lg:inline-flex">
            <Link href="/apply-now/">Apply now</Link>
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact-us/#enquire">Book a free chat</Link>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-line lg:size-10 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 max-h-[calc(100svh-6rem)] max-w-7xl overflow-y-auto rounded-3xl border border-line bg-bg/95 p-3 backdrop-blur-xl lg:hidden"
          >
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="block rounded-2xl px-4 py-3 text-lg text-ink hover:bg-ink/5">
                {n.label}
              </Link>
            ))}
            <div className="mt-1 grid border-t border-line pt-1">
              {moreNav.map((n) => (
                <Link key={n.href} href={n.href} className="block rounded-2xl px-4 py-2.5 text-ink-soft hover:bg-ink/5">
                  {n.label}
                </Link>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 p-1">
              <Button asChild variant="outline">
                <a href={site.phoneHref}>
                  <Phone /> Call
                </a>
              </Button>
              <Button asChild>
                <Link href="/contact-us/#enquire">Book a free chat</Link>
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
