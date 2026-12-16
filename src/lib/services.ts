// Service cards and short page blocks. Safe to import in client components.
// The long copy, FAQs and SEO titles for each page live in content/services/<slug>.md.

export type Service = {
  slug: string; // also the file name in content/services
  path: string; // the live address; matches the old WordPress URL
  title: string;
  short: string;
  category: "home" | "business" | "protect";
  icon: string; // lucide icon name, mapped in components/service-icon.tsx
  forYouIf: string[];
  howWeHelp: { title: string; body: string }[];
};

export const services: Service[] = [
  {
    slug: "home-loans",
    path: "/home-loans/",
    title: "Home loans",
    short: "Buying your next home or upgrading? Compare major banks and specialist lenders.",
    category: "home",
    icon: "House",
    forYouIf: [
      "You're buying your next home and want more than one bank's opinion",
      "You want a loan set up around how you save and spend",
      "You'd rather someone else chased the paperwork",
    ],
    howWeHelp: [
      { title: "Compare", body: "We look across banks, credit unions and specialist lenders, and explain the differences." },
      { title: "Set up", body: "We set up your rate, repayments and features to suit how you actually live." },
      { title: "Settle", body: "We look after the paperwork through to settlement, the day the home becomes yours." },
    ],
  },
  {
    slug: "first-home-buyers",
    path: "/services/first-home-buyers/",
    title: "First home buyers",
    short: "Your first home, explained step by step, with grants and schemes checked.",
    category: "home",
    icon: "KeyRound",
    forYouIf: [
      "You're buying your first home in the ACT or NSW",
      "You want to know if you're eligible for the 5% Deposit Scheme or ACT concessions",
      "You've got questions and want a patient, straight answer",
    ],
    howWeHelp: [
      { title: "Plan", body: "We work out a realistic budget, deposit target and timeline together." },
      { title: "Check schemes", body: "We check if you can use the 5% Deposit Scheme and the ACT stamp duty concession." },
      { title: "Pre-approval", body: "We help you apply for pre-approval, so you know your likely limit before you make an offer." },
    ],
  },
  {
    slug: "refinancing",
    path: "/services/refinancing/",
    title: "Refinancing",
    short: "Review your rate, fees and features, and see if switching is worth it.",
    category: "home",
    icon: "RefreshCcw",
    forYouIf: [
      "You haven't reviewed your loan in over a year",
      "Your fixed rate is ending soon",
      "You want to borrow against your home's value, or roll debts into one repayment",
    ],
    howWeHelp: [
      { title: "Review", body: "We compare your current loan with what's available today, including switching costs." },
      { title: "Negotiate", body: "Sometimes the best move is a better deal with your existing lender. We'll tell you if so." },
      { title: "Switch", body: "If moving makes sense, we help close the old loan and set up the new one." },
    ],
  },
  {
    slug: "self-employed",
    path: "/self-employed-home-loans/",
    title: "Self-employed loans",
    short: "For business owners, contractors and sole traders.",
    category: "home",
    icon: "Briefcase",
    forYouIf: [
      "You're a sole trader, contractor or company director",
      "You've been trading for less than two years",
      "Your taxable income doesn't reflect what your business really earns",
    ],
    howWeHelp: [
      { title: "Understand", body: "We look at your business the way a lender's credit team will." },
      { title: "Match", body: "We look for lenders that suit the documents you have." },
      { title: "Present", body: "We help you put together a complete application with the right supporting evidence." },
    ],
  },
  {
    slug: "investment-loans",
    path: "/property-investment-loans/",
    title: "Investment loans",
    short: "Structured by a broker who invests in property himself.",
    category: "home",
    icon: "TrendingUp",
    forYouIf: [
      "You're buying your first investment property",
      "You want to use the value in your home to buy another property",
      "You want your loans kept separate and easy to follow at tax time",
    ],
    howWeHelp: [
      { title: "Equity", body: "We work out how much of your home's value you could put towards the next one." },
      { title: "Structure", body: "We keep loans separate where possible, so one property isn't tied to another." },
      { title: "Plan ahead", body: "We think about your next purchase, not just this one." },
    ],
  },
  {
    slug: "low-deposit",
    path: "/low-deposit-home-loans/",
    title: "Low deposit loans",
    short: "Deposits from 5% for eligible buyers, with every cost explained.",
    category: "home",
    icon: "PiggyBank",
    forYouIf: [
      "You have a steady income but a smaller deposit",
      "Family is willing to help as guarantor",
      "You want to compare buying now with waiting to save more",
    ],
    howWeHelp: [
      { title: "Options", body: "We compare 5% deposit loans, guarantor loans and government schemes side by side." },
      { title: "LMI", body: "We show the real cost of lenders mortgage insurance, and when it might be worth it." },
      { title: "Approval", body: "Low-deposit loans are assessed closely. We prepare your application carefully." },
    ],
  },
  {
    slug: "home-guarantee-scheme",
    path: "/home-guarantee-scheme-loans/",
    title: "5% Deposit Scheme",
    short: "Australian Government scheme: eligible buyers need a 5% deposit and pay no lenders mortgage insurance (LMI).",
    category: "home",
    icon: "Landmark",
    forYouIf: [
      "You're a first home buyer, or haven't owned property in the last 10 years",
      "You're a single parent or guardian, who may need only a 2% deposit",
      "You want to avoid lenders mortgage insurance on a small deposit",
    ],
    howWeHelp: [
      { title: "Eligibility", body: "We check your eligibility and the current price cap for your area." },
      { title: "Participating lenders", body: "Only some lenders take part. We explain which ones and how they differ." },
      { title: "Apply", body: "We help you put together a complete application." },
    ],
  },
  {
    slug: "nurse-home-loans",
    path: "/home-loans-for-nurses/",
    title: "Home loans for nurses",
    short: "How lenders assess shift work, overtime and allowances.",
    category: "home",
    icon: "HeartPulse",
    forYouIf: [
      "You're a registered nurse, midwife or health professional",
      "Your income includes penalty rates, overtime or allowances",
      "You want to know how each lender treats shift work",
    ],
    howWeHelp: [
      { title: "Compare", body: "We show you how each lender treats healthcare workers, including any discounts you may be eligible for." },
      { title: "Shift income", body: "We present overtime and allowances the way lenders accept them." },
      { title: "Fits your roster", body: "Calls and meetings when your shifts allow, including evenings." },
    ],
  },
  {
    slug: "low-deposit-home-loans-for-nurses",
    path: "/low-deposit-home-loans-for-nurses/",
    title: "Low deposit loans for nurses",
    short: "Deposit options for nurses, and possible discounts on lenders mortgage insurance.",
    category: "home",
    icon: "HeartPulse",
    forYouIf: [
      "You're a nurse or healthcare worker with a smaller deposit",
      "You want to know if you could pay less lenders mortgage insurance",
      "You'd like to compare lenders' offers with the 5% Deposit Scheme",
    ],
    howWeHelp: [
      { title: "Deposit", body: "We work out what deposit you may need, including purchase costs." },
      { title: "Discounts", body: "We check which lenders offer concessions now. Eligibility conditions apply." },
      { title: "Compare", body: "We show you the total cost of each option, not just the headline rate." },
    ],
  },
  {
    slug: "bridging-loans",
    path: "/bridging-loans/",
    title: "Bridging loans",
    short: "Buy your next home before you sell the current one.",
    category: "home",
    icon: "Milestone",
    forYouIf: [
      "You've found your next home but haven't sold",
      "You're building and need to stay in your current home",
      "You want to avoid moving twice",
    ],
    howWeHelp: [
      { title: "The numbers", body: "We work out the most you'd owe, and the repayments, while you have both homes." },
      { title: "The plan", body: "We plan the sale timing and what happens if it takes longer." },
      { title: "Lender fit", body: "Bridging rules vary widely. We look for a lender that suits your situation." },
    ],
  },
  {
    slug: "home-investment-loans",
    path: "/home-investment-loans/",
    title: "Home & investment loans",
    short: "Not sure which loan you need? See how they compare.",
    category: "home",
    icon: "Building2",
    forYouIf: [
      "You're not sure which type of loan you need yet",
      "You own a home and are thinking about an investment property",
      "You want to see how the options fit together before you decide",
    ],
    howWeHelp: [
      { title: "Explain", body: "How loans for your own home and for investing differ." },
      { title: "Compare", body: "Rates, fees and features across our lenders." },
      { title: "Structure", body: "What to fix, what to leave flexible, and how your properties back each loan." },
    ],
  },
  {
    slug: "personal-loans",
    path: "/personal-loans/",
    title: "Personal loans",
    short: "For renovations, weddings, travel or consolidating debt.",
    category: "business",
    icon: "Wallet",
    forYouIf: [
      "You're planning a renovation, wedding or big purchase",
      "You want to consolidate credit cards into one repayment",
      "You want a clear comparison, not a sales pitch",
    ],
    howWeHelp: [
      { title: "Compare", body: "Fixed and variable, secured and unsecured, with total cost shown." },
      { title: "Alternatives", body: "We'll tell you if topping up your home loan would be cheaper." },
      { title: "Application", body: "We help you prepare the paperwork. Approval and timing depend on the lender." },
    ],
  },
  {
    slug: "business-loans",
    path: "/business-loans/",
    title: "Business loans",
    short: "Money for day-to-day costs, growth or a cash flow gap.",
    category: "business",
    icon: "Store",
    forYouIf: [
      "You're buying a business or expanding",
      "You need money for day-to-day costs",
      "You want help with gaps between invoices",
    ],
    howWeHelp: [
      { title: "Understand", body: "We learn how your business earns, spends and grows." },
      { title: "Match", body: "Banks and specialist business lenders, compared." },
      { title: "Present", body: "We prepare an application that tells your business's story clearly." },
    ],
  },
  {
    slug: "commercial-loans",
    path: "/commercial-loans/",
    title: "Commercial property loans",
    short: "Offices, warehouses and shops, including through a self-managed super fund.",
    category: "business",
    icon: "Building2",
    forYouIf: [
      "You're buying an office, warehouse, shop or mixed-use property",
      "You want your business to own its premises",
      "You're considering property in your self-managed super fund",
    ],
    howWeHelp: [
      { title: "Assess", body: "We look at the lease, the value and your cash flow the way lenders will." },
      { title: "Compare", body: "Major banks and specialist commercial lenders side by side." },
      { title: "Coordinate", body: "We work with your accountant and solicitor to settle on time." },
    ],
  },
  {
    slug: "asset-finance",
    path: "/asset-finance/",
    title: "Car, truck & equipment finance",
    short: "Vehicles and equipment for home or business.",
    category: "business",
    icon: "Truck",
    forYouIf: [
      "You're buying a car for the family",
      "You need vehicles or equipment for your business",
      "You want to compare the ways to pay for it",
    ],
    howWeHelp: [
      { title: "Compare", body: "Rates, balloon payments and terms across lenders." },
      { title: "Structure", body: "Business or personal, with the tax side checked by your accountant." },
      { title: "Apply", body: "We prepare the application with you. Approval and timing depend on the lender." },
    ],
  },
  {
    slug: "life-insurance",
    path: "/insurance-advice/",
    title: "Life insurance (general advice)",
    short: "Protecting your family and your mortgage.",
    category: "protect",
    icon: "ShieldCheck",
    forYouIf: [
      "You've just taken on a mortgage",
      "You have a partner or children who rely on your income",
      "You want to understand the types of cover available",
    ],
    howWeHelp: [
      { title: "Explain", body: "What life, disability (TPD), trauma and income protection cover each do." },
      { title: "Consider", body: "What to think about when choosing a level of cover." },
      { title: "Read the PDS", body: "We point you to the Product Disclosure Statement for any product you consider." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getServiceByPath = (path: string) => services.find((s) => s.path === path);
