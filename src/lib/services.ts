// Service content. Facts come from the current site's service list; copy is new.
// Review all copy with your licensee's compliance team before going live.

export type Service = {
  slug: string;
  title: string;
  short: string;
  category: "home" | "business" | "protect";
  icon: string; // lucide icon name, mapped in components/service-icon.tsx
  intro: string;
  forYouIf: string[];
  howWeHelp: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "home-loans",
    title: "Home loans",
    short: "Buying your next home in Canberra, compared across 23 lenders.",
    category: "home",
    icon: "House",
    intro:
      "Whether you're upsizing in Gungahlin, downsizing in the inner south or moving across town, we compare loans from 23 lenders and structure one around your plans, not a bank's sales target.",
    forYouIf: [
      "You're buying your next home and want more than one bank's opinion",
      "You want an offset, redraw or split loan set up properly from day one",
      "You'd rather someone else chased the paperwork",
    ],
    howWeHelp: [
      { title: "Compare", body: "We look across banks, credit unions and specialist lenders and explain the trade-offs in plain English." },
      { title: "Structure", body: "Fixed, variable or split; offset or redraw. We set the loan up for how you actually live." },
      { title: "Settle", body: "We manage the application, valuation and settlement so you can focus on the move." },
    ],
    faqs: [
      { q: "How much can I borrow?", a: "It depends on your income, expenses, existing debts and the lender's policy, which varies a lot between lenders. Our borrowing power calculator gives a rough guide, and we can give you a proper figure after a short chat." },
      { q: "Do you only work with big banks?", a: "No. We work with 23 lenders, including the major banks, regional and mutual banks, and specialist non-bank lenders." },
    ],
    metaTitle: "Home Loans Canberra | Mortgage Broker",
    metaDescription: "Compare home loans from 23 lenders with a local Canberra mortgage broker. Personal advice, loan structuring and support through to settlement, at no cost to you.",
  },
  {
    slug: "first-home-buyers",
    title: "First home buyers",
    short: "Your first home, explained step by step, with grants and schemes checked.",
    category: "home",
    icon: "KeyRound",
    intro:
      "Buying your first home is a big step, and nobody should have to do it confused. We explain every stage, check which government schemes and concessions you may qualify for, and stay with you until the keys are in your hand.",
    forYouIf: [
      "You're buying your first home in the ACT or NSW",
      "You want to know if you're eligible for the 5% Deposit Scheme or ACT concessions",
      "You've got questions and want a patient, straight answer",
    ],
    howWeHelp: [
      { title: "Plan", body: "We work out a realistic budget, deposit target and timeline together." },
      { title: "Check schemes", body: "We check eligibility for government deposit schemes and ACT Home Buyer Concession Scheme." },
      { title: "Pre-approval", body: "We arrange pre-approval so you can bid or make offers with confidence." },
    ],
    faqs: [
      { q: "How much deposit do I need?", a: "Some buyers can purchase with a 5% deposit, or less with a guarantor or an eligible government scheme. A larger deposit usually means a lower loan amount and may avoid lenders mortgage insurance (LMI)." },
      { q: "What is LMI?", a: "Lenders mortgage insurance protects the lender, not you, when you borrow more than about 80% of the property value. Eligible government schemes and some professions can avoid it." },
    ],
    metaTitle: "First Home Buyer Mortgage Broker Canberra",
    metaDescription: "First home in Canberra? A local broker who explains every step, checks government scheme eligibility and arranges pre-approval across 23 lenders.",
  },
  {
    slug: "refinancing",
    title: "Refinancing",
    short: "Check your rate, cut your repayments or consolidate debt.",
    category: "home",
    icon: "RefreshCcw",
    intro:
      "Lenders often save their sharpest rates for new customers. A refinance review shows whether your current loan still suits you, and if a switch makes sense once fees and features are counted.",
    forYouIf: [
      "You haven't reviewed your loan in over a year",
      "Your fixed rate is ending soon",
      "You want to release equity or roll debts into one repayment",
    ],
    howWeHelp: [
      { title: "Review", body: "We compare your current loan with what's available today, including switching costs." },
      { title: "Negotiate", body: "Sometimes the best move is a better deal with your existing lender. We'll tell you if so." },
      { title: "Switch", body: "If moving makes sense, we handle the discharge, new application and settlement." },
    ],
    faqs: [
      { q: "Does refinancing cost anything?", a: "There can be discharge, application or break fees, particularly on fixed loans. We include these in the comparison so you can see the real saving." },
    ],
    metaTitle: "Refinance Home Loan Canberra | Mortgage Broker",
    metaDescription: "Refinance your Canberra home loan with a local broker. We compare 23 lenders, count the switching costs, and handle the paperwork.",
  },
  {
    slug: "self-employed",
    title: "Self-employed loans",
    short: "For business owners, contractors and sole traders.",
    category: "home",
    icon: "Briefcase",
    intro:
      "We run a small business too, so we know your tax return rarely tells the whole story. We know which lenders accept BAS, accountant letters or a shorter trading history, and how to present your income properly.",
    forYouIf: [
      "You're a sole trader, contractor or company director",
      "You've been trading for less than two years",
      "Your taxable income doesn't reflect what your business really earns",
    ],
    howWeHelp: [
      { title: "Understand", body: "We look at your business the way a lender's credit team will." },
      { title: "Match", body: "We go to lenders whose policies fit your documents, including low-doc options." },
      { title: "Present", body: "A well-prepared application with the right supporting evidence gets faster answers." },
    ],
    faqs: [
      { q: "Can I get a loan with one year of tax returns?", a: "Some lenders will consider one year of financials, or BAS statements, depending on your industry and history. We know which ones." },
    ],
    metaTitle: "Self-Employed Home Loans Canberra | Low Doc",
    metaDescription: "Self-employed home loans in Canberra from a broker who runs a small business too. Low-doc and alternative-income options across 23 lenders.",
  },
  {
    slug: "investment-loans",
    title: "Investment loans",
    short: "Structured by a broker who invests in property himself.",
    category: "home",
    icon: "TrendingUp",
    intro:
      "Prasanth is a property investor, so the advice comes from experience. We help you structure investment loans so they stay flexible as your portfolio grows.",
    forYouIf: [
      "You're buying your first investment property",
      "You want to use equity in your home to grow a portfolio",
      "You want your loans set up for tax-time clarity",
    ],
    howWeHelp: [
      { title: "Equity", body: "We work out how much usable equity you have and how to access it." },
      { title: "Structure", body: "Separate splits, interest-only or principal and interest, and avoiding cross-securing where possible." },
      { title: "Plan ahead", body: "We think about your next purchase, not just this one." },
    ],
    faqs: [
      { q: "Should my investment loan be interest-only?", a: "It depends on your goals and cash flow. Interest-only lowers repayments for a period but doesn't reduce the loan. Talk to your accountant about tax, and to us about lender options." },
    ],
    metaTitle: "Investment Property Loans Canberra | Mortgage Broker",
    metaDescription: "Investment loans from a Canberra broker who invests in property himself. Equity release, loan structure and portfolio planning across 23 lenders.",
  },
  {
    slug: "low-deposit",
    title: "Low deposit loans",
    short: "Buy sooner with as little as 5% deposit.",
    category: "home",
    icon: "PiggyBank",
    intro:
      "Saving a 20% deposit in Canberra can take years. With the right lender, a guarantor or an eligible government scheme, you may be able to buy with as little as 5%.",
    forYouIf: [
      "You have a steady income but a smaller deposit",
      "Family is willing to help as guarantor",
      "You want to compare paying LMI with waiting to save more",
    ],
    howWeHelp: [
      { title: "Options", body: "We compare 5% deposit loans, guarantor loans and government schemes side by side." },
      { title: "LMI", body: "We show the real cost of LMI, and when it might be worth it." },
      { title: "Approval", body: "Low-deposit loans are assessed closely. We prepare your application carefully." },
    ],
    faqs: [
      { q: "Is a 5% deposit a good idea?", a: "It can get you into the market sooner, but you'll borrow more and may pay LMI. We'll show you both paths so you can decide." },
    ],
    metaTitle: "Low Deposit Home Loans Canberra | 5% Deposit",
    metaDescription: "Buy in Canberra with as little as 5% deposit. Compare low-deposit, guarantor and government scheme options with a local mortgage broker.",
  },
  {
    slug: "home-guarantee-scheme",
    title: "5% Deposit Scheme",
    short: "Australian Government scheme to buy with 5% and no LMI.",
    category: "home",
    icon: "Landmark",
    intro:
      "The Australian Government 5% Deposit Scheme (formerly the Home Guarantee Scheme) lets eligible buyers purchase with a 5% deposit, or 2% for eligible single parents, without paying lenders mortgage insurance. Eligibility rules and property price caps apply, and they change, so we check the current rules for you.",
    forYouIf: [
      "You're a first home buyer, or haven't owned property in the last 10 years",
      "You're a single parent or guardian looking at the Family Home Guarantee",
      "You want to avoid LMI on a small deposit",
    ],
    howWeHelp: [
      { title: "Eligibility", body: "We check your eligibility and the current price cap for your area." },
      { title: "Participating lenders", body: "Only some lenders take part. We know which ones and how their policies differ." },
      { title: "Reserve and apply", body: "We help you reserve a place and complete the application properly." },
    ],
    faqs: [
      { q: "Is there an income limit?", a: "Scheme rules change from time to time. Talk to us for the rules that apply on the day you apply, or check housingaustralia.gov.au." },
    ],
    metaTitle: "5% Deposit Scheme Canberra | Home Guarantee Scheme Broker",
    metaDescription: "Check your eligibility for the Australian Government 5% Deposit Scheme with a Canberra mortgage broker. Buy with 5% down and no LMI if eligible.",
  },
  {
    slug: "nurse-home-loans",
    title: "Home loans for nurses",
    short: "Low deposit options and LMI waivers for nurses and health workers.",
    category: "home",
    icon: "HeartPulse",
    intro:
      "Some lenders offer nurses, midwives and other health professionals reduced or waived LMI, and they count shift allowances and overtime more generously. We know which lenders, and how to use it.",
    forYouIf: [
      "You're a registered nurse, midwife or health professional",
      "Your income includes penalty rates, overtime or allowances",
      "You want to buy with a small deposit without paying LMI",
    ],
    howWeHelp: [
      { title: "LMI waivers", body: "We match you with lenders that offer health professional LMI waivers." },
      { title: "Shift income", body: "We present overtime and allowances the way lenders accept them." },
      { title: "Fits your roster", body: "Calls and meetings when your shifts allow, including evenings." },
    ],
    faqs: [
      { q: "Do I need to be an AHPRA-registered nurse?", a: "Most lender offers require registration and a minimum income, and rules vary by lender. We'll check what you qualify for." },
    ],
    metaTitle: "Home Loans for Nurses Canberra | LMI Waiver",
    metaDescription: "Home loans for nurses and health workers in Canberra. Low-deposit options, possible LMI waivers and lenders that count shift income.",
  },
  {
    slug: "bridging-loans",
    title: "Bridging loans",
    short: "Buy your next home before you sell the current one.",
    category: "home",
    icon: "Milestone",
    intro:
      "Found the right place before you've sold? A bridging loan covers the gap, so you don't miss out or rush your sale.",
    forYouIf: [
      "You've found your next home but haven't sold",
      "You're building and need to stay in your current home",
      "You want to avoid moving twice",
    ],
    howWeHelp: [
      { title: "Peak debt", body: "We work out the peak debt and repayments during the bridging period." },
      { title: "Exit plan", body: "We plan the sale timing and what happens if it takes longer." },
      { title: "Lender fit", body: "Bridging policies vary widely. We find the right one for your situation." },
    ],
    faqs: [
      { q: "How long can a bridging loan last?", a: "Typically 6 to 12 months, depending on the lender and whether you're buying an established home or building." },
    ],
    metaTitle: "Bridging Loans Canberra | Buy Before You Sell",
    metaDescription: "Bridging finance in Canberra so you can buy before you sell. A local broker who plans the numbers and the exit with you.",
  },
  {
    slug: "personal-loans",
    title: "Personal loans",
    short: "For renovations, weddings, travel or consolidating debt.",
    category: "business",
    icon: "Wallet",
    intro:
      "We compare secured and unsecured personal loans and look at whether another option, like a home loan top-up, would cost you less.",
    forYouIf: [
      "You're planning a renovation, wedding or big purchase",
      "You want to consolidate credit cards into one repayment",
      "You want a clear comparison, not a sales pitch",
    ],
    howWeHelp: [
      { title: "Compare", body: "Fixed and variable, secured and unsecured, with total cost shown." },
      { title: "Alternatives", body: "We'll tell you if a top-up or redraw would be cheaper." },
      { title: "Quick answers", body: "Personal loans can be approved quickly once the paperwork is right." },
    ],
    faqs: [],
    metaTitle: "Personal Loans Canberra | Finance Broker",
    metaDescription: "Compare personal loans in Canberra with a local finance broker. Renovations, debt consolidation and big purchases.",
  },
  {
    slug: "business-loans",
    title: "Business loans",
    short: "Working capital, expansion and cash flow finance.",
    category: "business",
    icon: "Store",
    intro:
      "We're small business owners too. We help you find finance to buy, grow or steady your business, from unsecured working capital to secured term loans.",
    forYouIf: [
      "You're buying a business or expanding",
      "You need working capital or an overdraft",
      "You want invoice or cash flow finance",
    ],
    howWeHelp: [
      { title: "Understand", body: "We learn how your business earns, spends and grows." },
      { title: "Match", body: "Banks and specialist business lenders, compared." },
      { title: "Present", body: "A strong credit submission that tells your business's story clearly." },
    ],
    faqs: [],
    metaTitle: "Business Loans Canberra | Small Business Finance Broker",
    metaDescription: "Business loans in Canberra from brokers who run a small business too. Working capital, expansion and cash flow finance.",
  },
  {
    slug: "commercial-loans",
    title: "Commercial property loans",
    short: "Offices, warehouses, shops and SMSF property.",
    category: "business",
    icon: "Building2",
    intro:
      "Buying commercial property, or a premises for your own business? Commercial lending is assessed differently, and the right lender makes a big difference to the deposit and terms.",
    forYouIf: [
      "You're buying an office, warehouse, shop or mixed-use property",
      "You want your business to own its premises",
      "You're considering property in your SMSF",
    ],
    howWeHelp: [
      { title: "Assess", body: "We review lease, valuation and serviceability the way lenders will." },
      { title: "Compare", body: "Major banks and specialist commercial lenders side by side." },
      { title: "Coordinate", body: "We work with your accountant and solicitor to settle on time." },
    ],
    faqs: [],
    metaTitle: "Commercial Property Loans Canberra | Commercial Finance",
    metaDescription: "Commercial property and SMSF lending in Canberra. Offices, warehouses and retail, compared across banks and specialist lenders.",
  },
  {
    slug: "asset-finance",
    title: "Car, truck & equipment finance",
    short: "Vehicles and equipment for home or business.",
    category: "business",
    icon: "Truck",
    intro:
      "From a family car to a fleet of utes or a new excavator, we arrange asset finance that fits your cash flow, including chattel mortgages and leases for business.",
    forYouIf: [
      "You're buying a car for the family",
      "You need vehicles or equipment for your business",
      "You want to compare chattel mortgage, lease and hire purchase",
    ],
    howWeHelp: [
      { title: "Compare", body: "Rates, balloon payments and terms across lenders." },
      { title: "Structure", body: "Business or personal, with a structure your accountant will like." },
      { title: "Fast", body: "Asset finance approvals can be quick once the details are in." },
    ],
    faqs: [],
    metaTitle: "Car & Equipment Finance Canberra | Asset Finance",
    metaDescription: "Car, truck and equipment finance in Canberra. Chattel mortgage, leases and personal car loans compared by a local broker.",
  },
  {
    slug: "life-insurance",
    title: "Life insurance (general advice)",
    short: "Protecting your family and your mortgage.",
    category: "protect",
    icon: "ShieldCheck",
    intro:
      "A home loan is a long commitment. General advice on life, TPD, trauma and income protection insurance helps you think about how your family would manage if something went wrong.",
    forYouIf: [
      "You've just taken on a mortgage",
      "You have a partner or children who rely on your income",
      "You want to understand the types of cover available",
    ],
    howWeHelp: [
      { title: "Explain", body: "Life, TPD, trauma and income protection cover, explained in plain English." },
      { title: "Consider", body: "What to think about when choosing a level of cover." },
      { title: "Read the PDS", body: "We point you to the Product Disclosure Statement for any product you consider." },
    ],
    faqs: [],
    metaTitle: "Life Insurance General Advice Canberra",
    metaDescription: "General advice on life, TPD, trauma and income protection insurance from SmartCity Loan Advisory in Canberra. General advice only; read the PDS.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
