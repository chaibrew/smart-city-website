# SmartCity Loan Advisory website

Next.js (App Router) + Tailwind CSS v4 + shadcn/ui patterns + Motion + Magic UI + React Bits components. Built for Vercel.

## Run locally
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Environment variables (Vercel > Project > Settings > Environment Variables)
- `NEXT_PUBLIC_SITE_URL` – e.g. https://smartcityloanadvisory.com.au (used for canonical URLs, sitemap, structured data)
- `RESEND_API_KEY` – enquiry form emails are sent through Resend. Without it, enquiries are only logged.
- `ENQUIRY_TO` – inbox for enquiries (defaults to info@smartcityloanadvisory.com.au)
- `ENQUIRY_FROM` – verified sender, e.g. `SmartCity website <enquiries@smartcityloanadvisory.com.au>`

## Where things live
- `src/lib/site.ts` – phone, address, licence numbers, Google rating, socials
- `src/lib/services.ts` – all 14 service pages (copy, FAQs, SEO titles)
- `src/lib/reviews.ts` – real Google reviews (copied word for word)
- `src/lib/lenders.ts` – the 23-lender panel
- `src/components/hero/` – the Mount Ainslie scene (SVG, code-drawn) and its animation
- `src/components/magicui/` – Marquee, Orbiting Circles, Meteors, Animated Theme Toggler
- `src/components/reactbits/` – BlurText, CountUp, SpotlightCard
- `next.config.ts` – 301 redirects from the old WordPress URLs

## Placeholders to replace before launch
- Team photos and the 3 team member names/roles (`src/app/about/page.tsx`, `src/components/sections/placeholder-portrait.tsx`)
- Privacy policy text (`src/app/privacy/page.tsx`)
- Copy review by your licensee's compliance team
