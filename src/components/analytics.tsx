"use client";

import { site } from "@/lib/site";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Same tags as the WordPress site: two Tag Manager containers and one GA4 property.
// GTM-5392LLJ holds the Google Ads conversion. It fires when a page whose URL contains "/thank-you/" loads,
// so the enquiry form does a full page load to /thank-you/, and tags only load there straight after a real
// enquiry. Refreshing or opening /thank-you/ directly records nothing, which keeps it to one conversion each.
const GTM = ["GTM-5392LLJ", "GTM-5ZWDJKXB"];
const GA4 = "G-3WGSHZW3PX";

export const ENQUIRY_FLAG = "scla_enquiry";

let loaded = false;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function justEnquired() {
  try {
    const yes = sessionStorage.getItem(ENQUIRY_FLAG) === "1";
    sessionStorage.removeItem(ENQUIRY_FLAG);
    return yes;
  } catch {
    return false;
  }
}

export function Analytics() {
  const pathname = usePathname();
  useEffect(() => {
    // Live domain only, so previews and local work never reach the client's reports.
    const host = location.hostname.replace(/^www\./, "");
    const on = host === new URL(site.url).hostname.replace(/^www\./, "") && host !== "localhost";
    if (loaded || !(on || process.env.NEXT_PUBLIC_ANALYTICS === "on")) return;
    if (pathname.startsWith("/thank-you") && !justEnquired()) return;
    loaded = true;

    const dl = (window.dataLayer = window.dataLayer ?? []);
    dl.push({ "gtm.start": Date.now(), event: "gtm.js" });
    GTM.forEach((id) => addScript(`https://www.googletagmanager.com/gtm.js?id=${id}`));
    // gtag.js only reads real Arguments objects from the data layer, not arrays.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    function gtag(..._args: unknown[]) {
      // eslint-disable-next-line prefer-rest-params
      dl.push(arguments);
    }
    gtag("js", new Date());
    gtag("config", GA4);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA4}`);
  }, [pathname]);
  return null;
}
