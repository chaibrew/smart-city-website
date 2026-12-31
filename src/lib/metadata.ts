import { site } from "@/lib/site";
import type { Metadata } from "next";

// trailingSlash is on, so the slash saves link-preview crawlers a redirect.
const shareImage = { url: "/opengraph-image/", width: 1200, height: 630, alt: "SmartCity Loan Advisory: the smart way home. Local Canberra mortgage brokers." };

type Page = {
  title: string;
  description: string;
  path: string;
  /** Use the title as it is, without " | SmartCity Loan Advisory" on the end. */
  absoluteTitle?: boolean;
  /** Set for blog articles: their own cover image and date. */
  article?: { image: string; publishedTime: string };
};

// Next.js replaces the layout's openGraph and twitter objects instead of merging
// them, so every page has to set all of its own share details, image included.
export function pageMetadata({ title, description, path, absoluteTitle, article }: Page): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const images = [article?.image ?? shareImage];
  const shared = { title: fullTitle, description, url: path, siteName: site.name, locale: "en_AU", images };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: article ? { ...shared, type: "article", publishedTime: article.publishedTime } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
