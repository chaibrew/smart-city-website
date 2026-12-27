import { articleMetadata, ArticlePage } from "@/components/pages/article-page";
import { locationMetadata, LocationPage } from "@/components/pages/location-page";
import { serviceMetadata, ServicePage } from "@/components/pages/service-page";
import { articleSlugs } from "@/lib/content";
import { getLocation, locations } from "@/lib/locations";
import { getServiceByPath, services } from "@/lib/services";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Pages that sit at the top level because the WordPress site had them there:
// most service pages, the suburb landing pages and the blog articles.
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...services.filter((s) => !s.path.startsWith("/services/")).map((s) => s.path.slice(1, -1)),
    ...locations.map((l) => l.slug),
    ...articleSlugs,
  ].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceByPath(`/${slug}/`);
  if (service) return serviceMetadata(service);
  const location = getLocation(slug);
  if (location) return locationMetadata(location);
  if (articleSlugs.includes(slug)) return articleMetadata(slug);
  return {};
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const service = getServiceByPath(`/${slug}/`);
  if (service) return <ServicePage service={service} />;
  const location = getLocation(slug);
  if (location) return <LocationPage location={location} />;
  if (articleSlugs.includes(slug)) return <ArticlePage slug={slug} />;
  notFound();
}
