import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-center justify-center px-5 pt-32 text-center">
      <p className="font-display text-8xl text-accent">404</p>
      <h1 className="mt-4 font-display text-5xl text-ink">This street doesn&apos;t exist yet.</h1>
      <p className="mt-4 text-ink-soft">Canberra keeps growing, but this page hasn&apos;t been built.</p>
      <Button asChild className="mt-8"><Link href="/">Take me home</Link></Button>
    </section>
  );
}
