import { CtaSection } from "@/components/sections/cta";
import { PageHeader } from "@/components/sections/page-header";
import { formatDate, getArticles } from "@/lib/content";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Finance & Home Loan Blog",
  description: "Plain-English guides to home loans, lenders mortgage insurance, low doc lending and vehicle finance from SmartCity Loan Advisory in Canberra.",
  alternates: { canonical: "/blogs/" },
};

export default function BlogPage() {
  return (
    <>
      <PageHeader flora="gum" crumbs={[{ name: "Blog", path: "/blogs/" }]} eyebrow="Blog" title={<>News and <em>articles.</em></>} intro="Plain-English guides to home loans and finance, so you know what to ask before you sign." />
      <section aria-label="Articles" className="mx-auto grid max-w-7xl gap-6 px-5 pb-20 sm:grid-cols-2 sm:px-8 sm:pb-28">
        {getArticles().map((a) => (
          <article key={a.slug} className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-bg-elevated">
            <Image src={a.meta.hero} alt="" width={1200} height={630} sizes="(min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
            <div className="flex flex-1 flex-col p-7">
              <time dateTime={a.meta.date} className="text-sm text-muted">{formatDate(a.meta.date)}</time>
              <h2 className="mt-3 text-balance font-display text-3xl leading-tight text-ink">
                <Link href={`/${a.slug}/`} className="after:absolute after:inset-0 group-hover:underline decoration-glow/60 underline-offset-4">{a.meta.h1}</Link>
              </h2>
              <p className="mt-3 text-ink-soft">{a.meta.excerpt}</p>
            </div>
          </article>
        ))}
      </section>
      <div className="pb-20 sm:pb-28"><CtaSection /></div>
    </>
  );
}
