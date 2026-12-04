// Business facts. Source: the current smartcityloanadvisory.com.au site and the
// Google Business Profile (checked 3 Dec 2026). Facts only, no design carried over.
export const site = {
  name: "SmartCity Loan Advisory",
  shortName: "SmartCity",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://smartcityloanadvisory.com.au",
  tagline: "The smart way home.",
  description:
    "Local Canberra mortgage brokers who've bought, invested and built a life here. Home loans, first home buyers, refinancing, investment, self-employed and business finance across the ACT, at no cost to you.",
  phone: "1300 046 926",
  phoneHref: "tel:1300046926",
  mobile: "0438 626 348",
  mobileHref: "tel:0438626348",
  email: "info@smartcityloanadvisory.com.au",
  address: {
    street: "Shop 11, 4 Gornall Street",
    locality: "Wright",
    region: "ACT",
    postcode: "2611",
    country: "AU",
  },
  geo: { lat: -35.3215977, lng: 149.0375243 },
  mapsUrl: "https://maps.app.goo.gl/fybbrjzMfBYHacUCA",
  founded: 2016,
  googleRating: { value: 5.0, count: 96, checked: "December 2026" },
  lenderCount: 23,
  socials: {
    facebook: "https://www.facebook.com/homeloans.mortgagebroker/",
    instagram: "https://www.instagram.com/smartcity_loanadvisory/",
    linkedin: "https://www.linkedin.com/company/smartcity-homeloans/",
    pinterest: "https://au.pinterest.com/smartcity_homeloans/",
  },
  compliance: {
    credit:
      "SmartCity Loan Advisory is Credit Representative No. 494947, authorised under Australian Credit Licence No. 389328.",
    insurance:
      "Prasanth Bhaskar is an Authorised Representative (No. 001299110) of Consilium Advice Australia Pty Ltd (AFSL 246623) for general advice on life insurance.",
    generalAdvice:
      "Any insurance advice on this website is general only. It was prepared without taking into account your objectives, financial situation or needs. Before acting on it, consider whether it is appropriate for you. Before deciding whether to acquire a particular insurance product, obtain and read its Product Disclosure Statement (PDS).",
    calculators:
      "Calculator results are estimates for illustration only. They are not a quote, an offer of credit or a pre-approval, and they do not consider your full financial situation. Speak with us for advice about your circumstances.",
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/calculators", label: "Calculators" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
