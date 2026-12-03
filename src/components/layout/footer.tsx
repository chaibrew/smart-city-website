import { services } from "@/lib/services";
import { nav, site } from "@/lib/site";
import Link from "next/link";
import { Logo } from "./logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line bg-bg-elevated">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-5 max-w-sm text-ink-soft">
            Local mortgage and finance brokers in Wright, helping Canberra families, investors and small businesses since {site.founded}.
          </p>
          <address className="mt-6 space-y-1 not-italic text-ink-soft">
            <div>{site.address.street}</div>
            <div>
              {site.address.locality} {site.address.region} {site.address.postcode}
            </div>
            <div className="pt-2">
              <a className="text-ink hover:text-brand" href={site.phoneHref}>{site.phone}</a>
            </div>
            <div>
              <a className="text-ink hover:text-brand" href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </address>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">Home loans</h2>
            <ul className="mt-4 space-y-2.5">
              {services.filter((s) => s.category === "home").map((s) => (
                <li key={s.slug}><Link className="text-ink-soft hover:text-ink" href={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">More finance</h2>
            <ul className="mt-4 space-y-2.5">
              {services.filter((s) => s.category !== "home").map((s) => (
                <li key={s.slug}><Link className="text-ink-soft hover:text-ink" href={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">Company</h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}><Link className="text-ink-soft hover:text-ink" href={n.href}>{n.label}</Link></li>
              ))}
              <li><Link className="text-ink-soft hover:text-ink" href="/disclaimer">Disclaimer</Link></li>
              <li><Link className="text-ink-soft hover:text-ink" href="/privacy">Privacy</Link></li>
            </ul>
            <h2 className="mt-8 text-sm font-semibold uppercase tracking-widest text-muted">Follow</h2>
            <ul className="mt-4 space-y-2.5">
              {Object.entries(site.socials).map(([k, v]) => (
                <li key={k}><a className="capitalize text-ink-soft hover:text-ink" href={v} target="_blank" rel="noopener">{k === "linkedin" ? "LinkedIn" : k}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto max-w-7xl space-y-3 px-5 py-8 text-xs leading-relaxed text-muted sm:px-8">
          <p>{site.compliance.credit} {site.compliance.insurance}</p>
          <p>{site.compliance.generalAdvice}</p>
          <p>
            © {year} {site.name}. We acknowledge the Ngunnawal people, Traditional Custodians of the land on which we live and work, and pay our respects to Elders past and present.
          </p>
        </div>
      </div>
    </footer>
  );
}
