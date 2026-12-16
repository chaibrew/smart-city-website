import { services } from "@/lib/services";
import { BrandIcon, SocialLinks } from "@/components/brand-icons";
import { moreNav, nav, site } from "@/lib/site";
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
              <a className="inline-block py-2 text-ink [overflow-wrap:anywhere] hover:text-brand sm:py-0" href={site.phoneHref}>{site.phone}</a>
            </div>
            <div>
              <a className="inline-flex items-center gap-2 py-2 text-ink hover:text-brand sm:py-0" href={site.whatsappHref} target="_blank" rel="noopener"><BrandIcon name="whatsapp" className="size-4 text-accent" /> WhatsApp {site.whatsapp}</a>
            </div>
            <div>
              <a className="inline-block py-2 text-ink [overflow-wrap:anywhere] hover:text-brand sm:py-0" href={`mailto:${site.email}`}>{site.email.split("@")[0]}@<wbr />{site.email.split("@")[1]}</a>
            </div>
          </address>
          <h2 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-widest text-muted">Follow us</h2>
          <SocialLinks />
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">Home loans</h2>
            <ul className="mt-3 space-y-0.5 sm:mt-4 sm:space-y-2.5">
              {services.filter((s) => s.category === "home").map((s) => (
                <li key={s.slug}><Link className="inline-block py-2 text-ink-soft hover:text-ink sm:py-0" href={s.path}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">More finance</h2>
            <ul className="mt-3 space-y-0.5 sm:mt-4 sm:space-y-2.5">
              {services.filter((s) => s.category !== "home").map((s) => (
                <li key={s.slug}><Link className="inline-block py-2 text-ink-soft hover:text-ink sm:py-0" href={s.path}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="max-sm:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">Company</h2>
            <ul className="mt-3 space-y-0.5 max-sm:columns-2 max-sm:gap-8 sm:mt-4 sm:space-y-2.5">
              {[...nav, ...moreNav].map((n) => (
                <li key={n.href}><Link className="inline-block py-2 text-ink-soft hover:text-ink sm:py-0" href={n.href}>{n.label}</Link></li>
              ))}
              <li><Link className="inline-block py-2 text-ink-soft hover:text-ink sm:py-0" href="/disclaimer/">Disclaimer</Link></li>
              <li><Link className="inline-block py-2 text-ink-soft hover:text-ink sm:py-0" href="/privacy-policy/">Privacy policy</Link></li>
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
