import fs from "node:fs";
import path from "node:path";

// Reads the Markdown files in /content at build time. Server only.
// Format: "key: value" lines between --- markers, then the body, then an optional "## FAQ" section
// where each "### question" is followed by its answer.

export type Faq = { q: string; a: string };
export type ContentDoc = { slug: string; meta: Record<string, string>; body: string; faqs: Faq[] };

const root = path.join(process.cwd(), "content");

function read(kind: "services" | "articles", slug: string): ContentDoc {
  const raw = fs.readFileSync(path.join(root, kind, `${slug}.md`), "utf8");
  const [, head, rest] = raw.split(/^---\n/m);
  const meta: Record<string, string> = {};
  for (const line of head.trim().split("\n")) {
    const i = line.indexOf(":");
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const [body, faqText = ""] = rest.split(/^## FAQ\n/m);
  const faqs = faqText
    .split(/^### /m)
    .slice(1)
    .map((b) => {
      const i = b.indexOf("\n");
      return { q: b.slice(0, i).trim(), a: b.slice(i).trim() };
    });
  return { slug, meta, body: body.trim(), faqs };
}

export const getServiceContent = (slug: string) => read("services", slug);

export const articleSlugs = fs
  .readdirSync(path.join(root, "articles"))
  .filter((f) => f.endsWith(".md"))
  .map((f) => f.slice(0, -3));

export const getArticle = (slug: string) => read("articles", slug);

export const getArticles = () => articleSlugs.map(getArticle).sort((a, b) => b.meta.date.localeCompare(a.meta.date));

export const formatDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Plain text for structured data.
export const stripLinks = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
