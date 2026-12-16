import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The WordPress site, its Google Ads landing pages and its tag triggers all use URLs that end in "/".
  // In particular the Google Ads conversion fires on "/thank-you/", so do not turn this off.
  trailingSlash: true,
  images: { formats: ["image/avif", "image/webp"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // Every page on the old WordPress site keeps its own address, except the ones listed first.
    // Each redirect goes straight to its final page (one hop). Never point unknown URLs at the homepage.
    const to = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      to("/first-home-buyer-loans", "/services/first-home-buyers/"),
      to("/refinance-home-loans", "/services/refinancing/"),

      // WordPress author archives only listed the blog posts.
      to("/author/:name", "/blogs/"),
      // Old sitemap addresses submitted in Search Console.
      ...["sitemap_index", "page-sitemap", "post-sitemap"].map((s) => to(`/${s}.xml`, "/sitemap.xml")),

      // Addresses used by the first preview of this site, before it matched the live URLs.
      to("/about", "/about-us/"),
      to("/contact", "/contact-us/"),
      to("/privacy", "/privacy-policy/"),
      to("/services/home-loans", "/home-loans/"),
      to("/services/self-employed", "/self-employed-home-loans/"),
      to("/services/investment-loans", "/property-investment-loans/"),
      to("/services/low-deposit", "/low-deposit-home-loans/"),
      to("/services/home-guarantee-scheme", "/home-guarantee-scheme-loans/"),
      to("/services/nurse-home-loans", "/home-loans-for-nurses/"),
      to("/services/bridging-loans", "/bridging-loans/"),
      to("/services/personal-loans", "/personal-loans/"),
      to("/services/business-loans", "/business-loans/"),
      to("/services/commercial-loans", "/commercial-loans/"),
      to("/services/asset-finance", "/asset-finance/"),
      to("/services/life-insurance", "/insurance-advice/"),
    ];
  },
};

export default nextConfig;
