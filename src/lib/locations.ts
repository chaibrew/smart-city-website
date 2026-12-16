// The 20 suburb and city landing pages. Slugs match the live WordPress URLs exactly, because some are
// Google Ads landing pages. "local" is the copy written for that place; the rest comes from the template
// in components/pages/location-page.tsx.

export type District = "molonglo" | "woden" | "canberra" | "nsw" | "further";

export type Location = {
  slug: string;
  name: string;
  state: "ACT" | "NSW" | "NT" | "QLD";
  district: District;
  local: string;
  metaTitle: string;
  metaDescription: string;
  timing?: boolean; // extra "How long does approval take?" section
  why?: boolean; // extra "Why SmartCity?" section
  faqs?: { q: string; a: string }[];
};

export const locations: Location[] = [
  {
    slug: "wright-mortgage-brokers", name: "Wright", state: "ACT", district: "molonglo", timing: true,
    local: "Wright is a newer suburb in the Molonglo Valley, and it is where SmartCity Loan Advisory is based. We help local buyers, investors and families compare loans for new homes, house and land packages and refinancing. Drop in to our office at Shop 11, 4 Gornall Street by appointment, or call us.",
    metaTitle: "Mortgage Broker Wright ACT",
    metaDescription: "Visit SmartCity Loan Advisory in Wright for help with home loans, refinancing and investment finance. Discuss your plans with our mortgage brokers.",
  },
  {
    slug: "mortgage-broker-coombs-3", name: "Coombs", state: "ACT", district: "molonglo",
    local: "Coombs is a newer suburb in the Molonglo Valley, close to Wright and Denman Prospect. Many buyers here look at newly built homes or house and land packages, so we explain how lenders assess these purchases.",
    metaTitle: "Mortgage Broker Coombs ACT",
    metaDescription: "Buying or refinancing in Coombs? Compare home loans with SmartCity Loan Advisory, a mortgage broker based next door in Wright, ACT.",
  },
  {
    slug: "mortgage-brokers-denman-prospect", name: "Denman Prospect", state: "ACT", district: "molonglo",
    local: "Denman Prospect is a newer suburb in the Molonglo Valley, alongside Wright, Coombs and Whitlam. If you are buying land, building or purchasing off the plan, we compare lenders and explain how construction and settlement timing can affect your loan.",
    metaTitle: "Mortgage Broker Denman Prospect ACT",
    metaDescription: "Buying land, building or refinancing in Denman Prospect? SmartCity Loan Advisory compares lenders and explains how build timing affects your loan.",
  },
  {
    slug: "whitlam-act-mortgage-brokers", name: "Whitlam", state: "ACT", district: "molonglo",
    local: "Whitlam is a newer suburb in the Molonglo Valley, alongside Wright, Coombs and Denman Prospect. Buyers in newer estates often look at house and land packages, which can involve staged payments and different lender requirements, so we explain the process early.",
    metaTitle: "Mortgage Broker Whitlam ACT",
    metaDescription: "Planning a house and land package or refinance in Whitlam? Compare home loans with SmartCity Loan Advisory, your Molonglo Valley mortgage broker.",
  },
  {
    slug: "mortgage-broker-2611-weston", name: "Weston", state: "ACT", district: "woden", why: true,
    local: "Weston is part of the Weston Creek district of Canberra, alongside suburbs such as Duffy, Holder, Rivett and Stirling. If you are buying, upgrading or refinancing in Weston Creek, we compare lenders and explain how each loan could suit your plans.",
    metaTitle: "Mortgage Broker Weston ACT",
    metaDescription: "Mortgage broker for Weston and Weston Creek. SmartCity Loan Advisory helps you compare first home, upgrade and refinance loans. Based in nearby Wright.",
    faqs: [
      { q: "How can a mortgage broker in Weston help if I'm short on time?", a: "We compare lenders, help prepare the paperwork and keep you updated, and we can meet by phone or video. You still make every decision about the lender and the loan." },
      { q: "What should I consider before applying for a home loan in Weston?", a: "Look at the rate, fees, loan features and the lender's eligibility rules together. We explain how each loan compares so you can choose one that suits your plans." },
      { q: "Can a mortgage broker in Weston help with a car loan?", a: "Yes. We compare car and asset finance options and explain the repayments, fees and any balloon payment before you apply. See our [asset finance](/asset-finance/) page." },
      { q: "What should first home buyers in Weston know?", a: "Eligible buyers may be able to use the Australian Government 5% Deposit Scheme or the ACT Home Buyer Concession Scheme. Rules and price caps apply, so we check the current position with you." },
      { q: "What affects approval for a refinance in Weston?", a: "Lenders look at your credit history, debts, income and the value of your property. Approval is always at the lender's discretion, so we help you prepare a complete application." },
    ],
  },
  {
    slug: "act-curtin-mortgage-broker", name: "Curtin", state: "ACT", district: "woden",
    local: "Curtin is an established suburb in the Woden Valley district of Canberra. If you are buying an established home, renovating or upgrading, we compare loan options including refinancing and equity access, subject to lender policy.",
    metaTitle: "Mortgage Broker Curtin ACT",
    metaDescription: "Buying, renovating or refinancing in Curtin? SmartCity Loan Advisory compares home loan options and explains the costs. Based in nearby Wright, ACT.",
  },
  {
    slug: "2605-garran-mortgage-broker", name: "Garran", state: "ACT", district: "woden",
    local: "Garran is an established suburb in the Woden Valley district of Canberra. Buyers here often upgrade, renovate or refinance, so we compare options that suit your equity, repayments and plans.",
    metaTitle: "Mortgage Broker Garran ACT",
    metaDescription: "Upgrading, renovating or refinancing in Garran? Compare home loans with SmartCity Loan Advisory and understand your equity, repayments and options.",
  },
  {
    slug: "mortgage-broker-act-phillip", name: "Phillip", state: "ACT", district: "woden",
    local: "Phillip sits in the Woden Valley district next to the Woden Town Centre, with a mix of apartments and townhouses. If you are buying an apartment, lenders may apply extra checks to the building and loan-to-value ratio, and we explain these before you apply.",
    metaTitle: "Mortgage Broker Phillip ACT",
    metaDescription: "Buying an apartment or townhouse in Phillip? SmartCity Loan Advisory explains the extra lender checks and compares home loan options for you.",
  },
  {
    slug: "woden-act-mortgage-broker", name: "Woden", state: "ACT", district: "woden",
    local: "Woden Valley covers the Woden Town Centre and suburbs such as Curtin, Garran, Phillip and Hughes. With a mix of established homes and apartments, we help buyers and investors compare lenders and understand how property type can affect borrowing.",
    metaTitle: "Mortgage Broker Woden ACT",
    metaDescription: "Mortgage broker for Woden Valley, including Curtin, Garran, Phillip and Hughes. Compare home, investment and refinance loans with SmartCity.",
  },
  {
    slug: "mortgage-brokers-belconnen", name: "Belconnen", state: "ACT", district: "canberra", why: true,
    local: "Belconnen is a large district in Canberra’s north-west, centred on the Belconnen Town Centre and Lake Ginninderra. It has a mix of established houses, townhouses and apartments, so we compare loans for each property type and explain the costs involved.",
    metaTitle: "Mortgage Broker Belconnen ACT",
    metaDescription: "Buying a house, townhouse or apartment in Belconnen? SmartCity Loan Advisory compares home loans for each property type and explains the costs.",
  },
  {
    slug: "gungahlin-2912-mortgage-broker", name: "Gungahlin", state: "ACT", district: "canberra",
    local: "Gungahlin is a district in Canberra’s north, including suburbs such as Franklin, Crace, Harrison and Casey, and it is linked to the city by light rail. Many buyers here are choosing between house and land packages, townhouses and apartments, which can change the lender requirements and deposit you need.",
    metaTitle: "Mortgage Broker Gungahlin ACT",
    metaDescription: "Mortgage broker for Gungahlin, including Franklin, Crace, Harrison and Casey. Compare first home, house and land, and refinance loans with SmartCity.",
  },
  {
    slug: "mortgage-broker-tuggeranong", name: "Tuggeranong", state: "ACT", district: "canberra",
    local: "Tuggeranong is a district in Canberra’s south, with suburbs such as Kambah, Wanniassa and Gordon, and Lake Tuggeranong at its centre. Buyers here often compare established family homes with newer townhouses, so we look at your deposit, the property type and the lender policy that applies before you start inspecting.",
    metaTitle: "Mortgage Broker Tuggeranong ACT",
    metaDescription: "Mortgage broker for Tuggeranong, including Kambah, Wanniassa and Gordon. Compare home loans and refinance options with SmartCity Loan Advisory.",
  },
  {
    slug: "queanbeyan-mortgage-broker", name: "Queanbeyan", state: "NSW", district: "nsw",
    local: "Queanbeyan is a regional city just across the border from Canberra in NSW. Because the property is in NSW, state duty and concession rules differ from the ACT, so we explain what applies to your purchase and compare lenders.",
    metaTitle: "Mortgage Broker Queanbeyan",
    metaDescription: "Buying or refinancing in Queanbeyan? Compare home loan options with SmartCity Loan Advisory and get help with borrowing capacity, deposits and applications.",
  },
  {
    slug: "2620-tralee-mortgage-brokers", name: "Tralee", state: "NSW", district: "nsw",
    local: "Tralee is in Queanbeyan, NSW, just south of the ACT border. Because the property is in NSW, state duty and concession rules differ from the ACT, so we explain what applies to your purchase and compare lenders.",
    metaTitle: "Mortgage Broker Tralee NSW",
    metaDescription: "Buying in Tralee? SmartCity Loan Advisory explains how NSW duty and concessions differ from the ACT and compares home loan options for you.",
  },
  {
    slug: "mortgage-brokers-googong-nsw", name: "Googong", state: "NSW", district: "nsw",
    local: "Googong is a planned township south of Queanbeyan in NSW. Many buyers here look at newly built homes or house and land packages, and NSW rules apply. We compare lenders and explain how new-build timing can affect your loan.",
    metaTitle: "Mortgage Broker Googong",
    metaDescription: "Planning a home purchase in Googong? SmartCity Loan Advisory helps you compare loan options, assess borrowing capacity and prepare your application.",
  },
  {
    slug: "murrumbateman-mortgage-brokers", name: "Murrumbateman", state: "NSW", district: "nsw",
    local: "Murrumbateman is a village in the Yass Valley, NSW, north of Canberra and known for its wineries. Rural and semi-rural properties can have different lender requirements, such as land size and valuation, so we explain these before you apply.",
    metaTitle: "Mortgage Broker Murrumbateman",
    metaDescription: "Buying or refinancing in Murrumbateman? SmartCity Loan Advisory helps you compare home loan options and plan your application with our Canberra team.",
  },
  {
    slug: "mortgage-brokers-nsw-cooma", name: "Cooma", state: "NSW", district: "nsw",
    local: "Cooma is a regional town in the Snowy Monaro region of NSW. Lenders can treat regional and rural properties differently, so we compare options and explain valuation, deposit and security requirements.",
    metaTitle: "Mortgage Broker Cooma NSW",
    metaDescription: "Home loan support for Cooma buyers and homeowners. SmartCity Loan Advisory helps you compare purchase and refinance options and prepare your application.",
  },
  {
    slug: "wollongong-mortgage-brokers", name: "Wollongong", state: "NSW", district: "nsw",
    local: "We are based in Wright, ACT and help clients across Australia, including Wollongong in NSW. NSW duty and concession rules differ from the ACT, so we explain what applies to your purchase and compare lenders.",
    metaTitle: "Mortgage Broker Wollongong NSW",
    metaDescription: "Buying or refinancing in Wollongong? SmartCity Loan Advisory compares home loan options by phone and video, and explains the NSW rules that apply.",
  },
  {
    slug: "mortgage-alice-springs", name: "Alice Springs", state: "NT", district: "further", why: true,
    local: "We are based in Wright, ACT and help clients across Australia, including Alice Springs in the Northern Territory. Stamp duty, concessions and grants differ by state and territory, so we explain what applies to your purchase and compare lenders.",
    metaTitle: "Mortgage Broker Alice Springs NT",
    metaDescription: "Buying or refinancing in Alice Springs? SmartCity Loan Advisory compares home loan options by phone and video, and explains the NT rules that apply.",
  },
  {
    slug: "mortgage-broker-cairns-qld", name: "Cairns", state: "QLD", district: "further",
    local: "We are based in Wright, ACT and help clients across Australia, including Cairns in Queensland. Stamp duty, concessions and grants differ by state, so we explain what applies to your purchase and compare lenders.",
    metaTitle: "Mortgage Broker Cairns QLD",
    metaDescription: "Buying or refinancing in Cairns? SmartCity Loan Advisory compares home loan options by phone and video, and explains the Queensland rules that apply.",
  },
];

const districts: { key: District; title: string; note: string }[] = [
  { key: "molonglo", title: "Molonglo Valley", note: "Our office is here, in Wright. Newer suburbs, with plenty of new builds and house and land packages." },
  { key: "woden", title: "Woden and Weston Creek", note: "Established homes, townhouses and apartments, a short drive from our office." },
  { key: "canberra", title: "North and south Canberra", note: "From Gungahlin and Belconnen down to Tuggeranong, for houses, townhouses and apartments." },
  { key: "nsw", title: "Around NSW", note: "From just over the border to the coast, where NSW duty and concession rules apply." },
  { key: "further", title: "Further away", note: "We help by phone and video, and explain the rules that apply in your state or territory." },
];

// Districts with their places, ready for the map, the list and the "other areas" links.
export const areaGroups = districts.map((d) => ({
  ...d,
  places: locations.filter((l) => l.district === d.key).map(({ slug, name, state }) => ({ slug, name, state })),
}));
export type AreaGroup = (typeof areaGroups)[number];

export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
