// Lender panel as shown on the live site (Dec 2026), without Allianz. Logo files are in public/lenders.
export const lenders = [
  { name: "Commonwealth Bank", logo: "commonwealth-bank" },
  { name: "Westpac Group", logo: "westpac-group" },
  { name: "ANZ", logo: "anz" },
  { name: "NAB", logo: "nab" },
  { name: "ING", logo: "ing" },
  { name: "St.George", logo: "st-george" },
  { name: "Bankwest", logo: "bankwest" },
  { name: "Suncorp Bank", logo: "suncorp-bank" },
  { name: "BOQ", logo: "boq" },
  { name: "ME Bank", logo: "me-bank" },
  { name: "Pepper Money", logo: "pepper-money" },
  { name: "La Trobe Financial", logo: "la-trobe-financial" },
  { name: "Resimac", logo: "resimac" },
  { name: "Firstmac", logo: "firstmac" },
  { name: "Auswide Bank", logo: "auswide-bank" },
  { name: "Better Mortgage Management", logo: "better-mortgage-management" },
  { name: "Connective Home Loans", logo: "connective-home-loans" },
  { name: "People's Choice", logo: "peoples-choice" },
  { name: "Teachers Mutual Bank", logo: "teachers-mutual-bank" },
  { name: "Firefighters Mutual Bank", logo: "firefighters-mutual-bank" },
  { name: "Health Professionals Bank", logo: "health-professionals-bank" },
  { name: "UniBank", logo: "unibank" },
] as const;

export const lenderLogo = (logo: string) => `/lenders/${logo}.webp`;
