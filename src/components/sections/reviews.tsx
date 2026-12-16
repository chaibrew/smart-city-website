import { Marquee } from "@/components/magicui/marquee";
import { reviews, type Review } from "@/lib/reviews";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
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
    // Longer reviews get a wider card, so every review shows in full from tablet size up
    <figure className={cn("flex w-[300px] shrink-0 flex-col rounded-3xl border border-line bg-bg-elevated p-6", r.text.length > 350 ? "sm:w-[580px]" : "sm:w-[400px]")}>
      <div className="flex items-center justify-between">
        <span className="flex text-accent" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-4 fill-current" />
          ))}
        </span>
        <GoogleG />
      </div>
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-soft max-sm:line-clamp-6">“{r.text}”</blockquote>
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
  const half = Math.ceil(reviews.length / 2);
  return (
    <section>
      <div className="mx-auto mb-12 flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 sm:px-8">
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
      <div className="relative">
        <Marquee repeat={3} pauseOnHover className="[--duration:90s] [--gap:1rem]">
          {reviews.slice(0, half).map((r) => <ReviewCard key={r.name} r={r} />)}
        </Marquee>
        <Marquee repeat={3} pauseOnHover reverse className="mt-2 [--duration:95s] [--gap:1rem]">
          {reviews.slice(half).map((r) => <ReviewCard key={r.name} r={r} />)}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-bg sm:w-1/6" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-bg sm:w-1/6" />
      </div>
    </section>
  );
}
