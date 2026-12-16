import { Markdown } from "@/components/content/markdown";
import { CtaSection } from "@/components/sections/cta";
import { FaqList } from "@/components/sections/faq-list";
import { PageHeader } from "@/components/sections/page-header";
import { formatDate, getArticle, slugify } from "@/lib/content";
import { faqJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export function articleMetadata(slug: string): Metadata {
  const { meta } = getArticle(slug);
  return {
    title: { absolute: meta.metaTitle },
    description: meta.metaDescription,
    alternates: { canonical: `/${slug}/` },
    openGraph: { type: "article", title: meta.metaTitle, description: meta.metaDescription, url: `/${slug}/`, publishedTime: meta.date, images: [meta.hero] },
  };
}

export function ArticlePage({ slug }: { slug: string }) {
  const { meta, body, faqs } = getArticle(slug);
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  const jsonld = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: meta.h1,
      description: meta.metaDescription,
      datePublished: meta.date,
      image: `${site.url}${meta.hero}`,
      mainEntityOfPage: `${site.url}/${slug}/`,
      author: { "@id": `${site.url}/#business` },
      publisher: { "@id": `${site.url}/#business` },
    },
    ...(faqs.length ? [faqJsonLd(faqs)] : []),
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      <PageHeader long crumbs={[{ name: "Blog", path: "/blogs/" }, { name: meta.h1, path: `/${slug}/` }]} eyebrow="Blog" title={meta.h1} className="pb-10 sm:pb-12">
        <p className="mt-6 text-muted">{site.name} · <time dateTime={meta.date}>{formatDate(meta.date)}</time></p>
      </PageHeader>
      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <Image src={meta.hero} alt="" width={1200} height={630} priority sizes="(min-width: 1280px) 1216px, 100vw" className="h-auto w-full rounded-3xl border border-line" />
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <nav aria-label="On this page" className="lg:sticky lg:top-28">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">On this page</h2>
              <ol className="mt-4 space-y-1 border-l border-line">
                {headings.map((h) => (
                  <li key={h}><a href={`#${slugify(h)}`} className="block py-1.5 pl-4 text-ink-soft hover:text-ink">{h}</a></li>
                ))}
                {faqs.length > 0 && <li><a href="#faq" className="block py-1.5 pl-4 text-ink-soft hover:text-ink">FAQ</a></li>}
              </ol>
            </nav>
          </aside>
          <article className="min-w-0 max-w-3xl lg:col-span-8">
            <Markdown text={body} />
            {faqs.length > 0 && (
              <section id="faq" className="scroll-mt-28 pt-12">
                <h2 className="mb-6 font-display text-4xl text-ink sm:text-5xl">FAQ</h2>
                <FaqList items={faqs} />
              </section>
            )}
            <p className="mt-12 rounded-2xl border border-line p-6 text-sm leading-relaxed text-muted">
              This article is general information only. It does not consider your objectives, financial situation or needs, and it isn&apos;t tax or legal advice. Credit is subject to the lender&apos;s assessment and approval. {site.compliance.credit}
            </p>
            <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              <Link className="text-ink underline underline-offset-4" href="/blogs/">All articles</Link>
              <Link className="text-ink underline underline-offset-4" href="/">SmartCity home page</Link>
            </p>
          </article>
        </div>
      </div>
      <div className="pb-20 sm:pb-28"><CtaSection notHome={slug.startsWith("chattel")} /></div>
    </>
  );
}
