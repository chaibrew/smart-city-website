import { breadcrumbJsonLd } from "@/lib/schema";
import Link from "next/link";
import { Fragment } from "react";

// Visible trail (every page links back to the home page) plus the matching structured data.
export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(all)) }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((it, i) => (
            <Fragment key={it.path}>
              {i > 0 && <li aria-hidden>/</li>}
              <li>{i < all.length - 1 ? <Link className="inline-block py-1 hover:text-ink" href={it.path}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}</li>
            </Fragment>
          ))}
        </ol>
      </nav>
    </>
  );
}
