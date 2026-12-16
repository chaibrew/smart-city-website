import { serviceMetadata, ServicePage } from "@/components/pages/service-page";
import { getServiceByPath, services } from "@/lib/services";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Only first home buyers and refinancing live under /services/. The rest keep their WordPress address (see app/[slug]).
export const dynamicParams = false;

export function generateStaticParams() {
  return services.filter((s) => s.path.startsWith("/services/")).map((s) => ({ slug: s.path.split("/")[2] }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getServiceByPath(`/services/${(await params).slug}/`);
  return service ? serviceMetadata(service) : {};
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const service = getServiceByPath(`/services/${(await params).slug}/`);
  if (!service) notFound();
  return <ServicePage service={service} />;
}
