// Business facts. Source: the current smartcityloanadvisory.com.au site and the
// Google Business Profile (checked 3 Dec 2026). Facts only, no design carried over.
export const site = {
  name: "SmartCity Loan Advisory",
  shortName: "SmartCity",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://smartcityloanadvisory.com.au",
  tagline: "The smart way home.",
  description:
    "Mortgage broker in Wright, Canberra. Compare first home, refinance and investment loans from major banks and specialist lenders on our panel.",
  phone: "1300 046 926",
  phoneHref: "tel:1300046926",
  whatsapp: "0469 046 926",
  whatsappHref: "https://wa.me/61469046926",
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
  // The only lender claim used on the site. Do not put a number on it.
  lenderClaim: "We compare home loans from major banks and specialist lenders on our panel",
  // YouTube video ID for the "Why choose us?" video on the contact page. The section stays hidden while this is empty.
  whyChooseUsVideoId: "",
  socials: {
    facebook: "https://www.facebook.com/homeloans.mortgagebroker/",
    instagram: "https://www.instagram.com/smartcity_loanadvisory/",
    linkedin: "https://www.linkedin.com/company/smartcityloanadvisory/",
    youtube: "https://www.youtube.com/@smartcityloanadvisory",
    pinterest: "https://au.pinterest.com/smartcity_homeloans/",
  },
  compliance: {
    credit:
      "Credit Representative No. 494947, authorised under Australian Credit Licence No. 389328.",
    insurance:
      "For general advice on life insurance, Prasanth Bhaskar is an Authorised Representative (No. 001299110) of Consilium Advice Australia Pty Ltd (AFSL 246623).",
    generalAdvice:
      "Insurance general advice warning: The insurance advice on this website is general only. It has been prepared without taking into account your objectives, financial situation or needs. Before acting on it, consider whether it is appropriate for you. Before deciding whether to acquire a particular insurance product, obtain and read its Product Disclosure Statement (PDS).",
    calculators:
      "Calculator results are estimates for illustration only. They are not a quote, an offer of credit or a pre-approval, and they do not consider your full financial situation. Speak with us for advice about your circumstances.",
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/about-us/", label: "About" },
  { href: "/calculators/", label: "Calculators" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact-us/", label: "Contact" },
] as const;

// Secondary links: footer and mobile menu.
export const moreNav = [
  { href: "/apply-now/", label: "Apply now" },
  { href: "/areas-we-service/", label: "Areas we service" },
  { href: "/blogs/", label: "Blog" },
] as const;
