import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
    // Keep rankings from the current WordPress URLs.
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/home-investment-loans", destination: "/services", permanent: true },
      { source: "/first-home-buyer-loans", destination: "/services/first-home-buyers", permanent: true },
      { source: "/refinance-home-loans", destination: "/services/refinancing", permanent: true },
      { source: "/self-employed-home-loans", destination: "/services/self-employed", permanent: true },
      { source: "/property-investment-loans", destination: "/services/investment-loans", permanent: true },
      { source: "/low-deposit-home-loans", destination: "/services/low-deposit", permanent: true },
      { source: "/home-guarantee-scheme-loans", destination: "/services/home-guarantee-scheme", permanent: true },
      { source: "/home-loans-for-nurses", destination: "/services/nurse-home-loans", permanent: true },
      { source: "/low-deposit-home-loans-for-nurses", destination: "/services/nurse-home-loans", permanent: true },
      { source: "/bridging-loans", destination: "/services/bridging-loans", permanent: true },
      { source: "/home-loans", destination: "/services/home-loans", permanent: true },
      { source: "/personal-loans", destination: "/services/personal-loans", permanent: true },
      { source: "/business-loans", destination: "/services/business-loans", permanent: true },
      { source: "/commercial-loans", destination: "/services/commercial-loans", permanent: true },
      { source: "/asset-finance", destination: "/services/asset-finance", permanent: true },
      { source: "/insurance-advice", destination: "/services/life-insurance", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
    ];
  },
};

export default nextConfig;
