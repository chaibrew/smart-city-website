import { homeReviews, reviews, type Review } from "@/lib/reviews";
import { site } from "@/lib/site";
import { Star } from "lucide-react";
import { SectionHeading } from "./section-heading";

function GoogleG() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
      <path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6a5.1 5.1 0 0 1-2.2 3.4v2.8h3.6c2.1-2 3.2-4.9 3.2-8.3z" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.9A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7H2.1a11 11 0 0 0 0 10z" />
      <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4z" />
    </svg>
  );
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-line bg-bg-elevated p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <span className="flex text-accent" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-4 fill-current" />
          ))}
        </span>
        <GoogleG />
      </div>
      <blockquote className="mt-4 flex-1 leading-relaxed text-ink-soft">“{r.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-full bg-ink/5 font-medium text-ink">{r.name[0]}</span>
        <span>
          <span className="block font-medium text-ink">{r.name}</span>
          <span className="block text-xs text-muted">Google review{r.when ? ` · ${r.when}` : ""}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  const shown = homeReviews.flatMap((name) => reviews.filter((r) => r.name === name));
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Reviews" title={<>Canberra says it <em>better than we can.</em></>} />
        <a href={site.mapsUrl} target="_blank" rel="noopener" className="flex items-center gap-3 rounded-full border border-line px-5 py-3 text-ink hover:bg-ink/5">
          <GoogleG />
          <span className="font-semibold">{site.googleRating.value.toFixed(1)}</span>
          <span className="flex text-accent">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-current" />
            ))}
          </span>
          <span className="text-sm text-muted">Read all {site.googleRating.count} reviews</span>
        </a>
      </div>
      <ul aria-label="Google reviews" tabIndex={0} className="grid gap-4 max-lg:-mx-5 max-lg:flex max-lg:snap-x max-lg:snap-mandatory max-lg:scroll-px-5 max-lg:overflow-x-auto max-lg:px-5 max-lg:pb-3 lg:grid-cols-3">
        {shown.map((r) => <li key={r.name} className="max-lg:w-[85%] max-lg:max-w-[420px] max-lg:shrink-0 max-lg:snap-start"><ReviewCard r={r} /></li>)}
      </ul>
    </section>
  );
}
