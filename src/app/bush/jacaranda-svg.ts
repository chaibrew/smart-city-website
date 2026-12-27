import { JacarandaArt } from "@/components/bush/jacaranda-canopy";
import { createElement } from "react";

/**
 * The calculators header's jacaranda as an SVG file: thousands of shapes that would otherwise be written into the
 * page twice (once as HTML, once in React's data). Built once at build time and cached by the browser.
 */
export async function jacarandaSvg(barkInk: string) {
  // Loaded here rather than at the top, so it stays out of anything else that imports this folder
  const { renderToStaticMarkup } = await import("react-dom/server");
  // A standalone image can't see the page's CSS, so the outline colour is written in
  const svg = renderToStaticMarkup(createElement(JacarandaArt, { barkInk })).replaceAll("var(--bark-ink)", barkInk);
  return new Response(svg, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" },
  });
}
