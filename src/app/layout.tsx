import { Analytics } from "@/components/analytics";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ThemeProvider } from "@/components/theme-provider";
import { localBusinessJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, Poppins } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["500", "600"], display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mortgage Broker Canberra | SmartCity Loan Advisory",
    template: "%s | SmartCity Loan Advisory",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "mortgage broker Canberra", "home loans Canberra", "first home buyer Canberra", "refinance Canberra",
    "mortgage broker ACT", "mortgage broker Wright", "Molonglo mortgage broker", "investment loans Canberra",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "/",
    siteName: site.name,
    title: "SmartCity Loan Advisory | The smart way home",
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: "SmartCity Loan Advisory | The smart way home", description: site.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
  icons: { icon: "/brand/logo-mark-256.png", apple: "/brand/logo-mark-256.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050816" },
    { media: "(prefers-color-scheme: light)", color: "#f6f2ea" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" suppressHydrationWarning className={`${geist.variable} ${instrument.variable} ${poppins.variable} antialiased`}>
      <body className="min-h-svh bg-bg text-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }} />
        <ThemeProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-cta focus:px-4 focus:py-2 focus:text-cta-ink">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
