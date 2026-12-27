# SmartCity Loan Advisory website

Next.js (App Router) + Tailwind CSS v4 + shadcn/ui patterns + Motion + Magic UI + React Bits components. Built for Vercel.

## Run locally
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Environment variables (Vercel > Project > Settings > Environment Variables)
- `RESEND_API_KEY` – **required in production.** Enquiry emails are sent through Resend. Without it the form shows an error asking people to call, so no enquiry is silently lost. (In `npm run dev` enquiries are logged to the terminal instead.)
- `ENQUIRY_TO` – inbox for enquiries (defaults to info@smartcityloanadvisory.com.au)
- `ENQUIRY_FROM` – verified sender, e.g. `SmartCity website <enquiries@smartcityloanadvisory.com.au>`
- `NEXT_PUBLIC_SITE_URL` – e.g. https://smartcityloanadvisory.com.au (canonical URLs, sitemap, structured data, and the host that tracking runs on)
- `NEXT_PUBLIC_ANALYTICS=on` – optional, turns tracking on away from the live domain for testing. It sends real data to the client's reports.

## Where things live
- `src/lib/site.ts` – phone, WhatsApp, address, licence wording, lender claim, socials, "Why choose us?" video ID
- `src/lib/services.ts` – service cards and addresses; `content/services/*.md` – page copy, FAQs, SEO titles
- `content/articles/*.md` – blog articles; add a file here and it appears on /blogs/ and in the sitemap
- `src/lib/locations.ts` – the 20 suburb and city pages, grouped by district; template in `src/components/pages/location-page.tsx`. A new place also needs a pin (longitude, latitude and zoom level) in `src/components/areas/map-data.ts`
- `src/lib/lenders.ts` – lender panel; logos in `public/lenders`
- `src/lib/reviews.ts` – real Google reviews (copied word for word)
- `src/components/analytics.tsx` – Tag Manager, GA4 and the one-conversion-per-enquiry rule
- `src/components/hero/` – the Mount Ainslie scene (SVG, code-drawn) and its animation
- `src/components/magicui/`, `src/components/reactbits/` – animated UI components

## URLs
Page addresses match the old WordPress site, including the trailing slash, because some are Google Ads landing pages.
Redirects are in `next.config.ts`. Keep them direct (one hop) and never point unknown URLs at the home page.

## Before launch
- Set `RESEND_API_KEY` and send a test enquiry
- Add the "Why choose us?" video: put its YouTube ID in `whyChooseUsVideoId` in `src/lib/site.ts`
- Copy review by the licensee's compliance team
