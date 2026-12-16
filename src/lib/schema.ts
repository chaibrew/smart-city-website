import { stripLinks } from "./content";
import { services } from "./services";
import { site } from "./site";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["FinancialService", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: "SmartCity Home Loans",
    url: site.url,
    logo: `${site.url}/brand/logo-full-780.png`,
    image: `${site.url}/opengraph-image`,
    description: site.description,
    telephone: "+61 1300 046 926",
    email: site.email,
    foundingDate: String(site.founded),
    priceRange: "Free consultation",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postcode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapsUrl,
    areaServed: [
      { "@type": "City", name: "Canberra" },
      { "@type": "AdministrativeArea", name: "Australian Capital Territory" },
      { "@type": "City", name: "Queanbeyan" },
      { "@type": "Country", name: "Australia" },
    ],
    sameAs: Object.values(site.socials),
    founder: { "@type": "Person", name: "Prasanth Bhaskar", jobTitle: "Director and Mortgage Broker" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Lending and finance services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${site.url}${s.path}` },
      })),
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: stripLinks(f.a) } })),
  };
}
