import { articleSlugs, getArticle } from "@/lib/content";
import { locations } from "@/lib/locations";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import type { MetadataRoute } from "next";

// Every indexable page. /thank-you/ is left out on purpose (noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-16");
  const entry = (path: string, priority: number, lastModified = now) => ({ url: `${site.url}${path}`, lastModified, changeFrequency: "monthly" as const, priority });
  return [
    entry("/", 1),
    ...["/services/", "/about-us/", "/contact-us/", "/apply-now/", "/areas-we-service/", "/calculators/", "/faq/", "/blogs/"].map((p) => entry(p, 0.7)),
    ...services.map((s) => entry(s.path, 0.8)),
    ...locations.map((l) => entry(`/${l.slug}/`, 0.6)),
    ...articleSlugs.map((s) => entry(`/${s}/`, 0.6, new Date(getArticle(s).meta.date))),
    ...["/privacy-policy/", "/disclaimer/"].map((p) => entry(p, 0.2)),
  ];
}
