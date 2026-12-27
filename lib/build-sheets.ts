export type BuildTypeId = "website" | "web-app" | "ecommerce" | "automation";

export type BuildSheet = {
  id: BuildTypeId;
  label: string;
  shortLabel: string;
  price: string;
  timeline: string;
  bestFor: string;
  team: string;
  stack: string;
  note: string;
};

export const buildSheets: BuildSheet[] = [
  {
    id: "website",
    label: "Website",
    shortLabel: "Website",
    price: "$6k–$18k",
    timeline: "3–6 weeks",
    bestFor: "Marketing sites, landing pages, CMS builds",
    team: "Designer + engineer",
    stack: "Next.js · Sanity · Vercel",
    note: "Most marketing sites land between $9k and $24k once copy, CMS, and integrations are included.",
  },
  {
    id: "web-app",
    label: "Web app",
    shortLabel: "Web app",
    price: "$18k–$60k",
    timeline: "6–12 weeks",
    bestFor: "SaaS products, client portals, internal tools",
    team: "Product lead + 2 engineers",
    stack: "React · Node.js · PostgreSQL",
    note: "A focused MVP usually starts around $24k. Complex roles, billing, or compliance push it higher.",
  },
  {
    id: "ecommerce",
    label: "E-commerce",
    shortLabel: "E-commerce",
    price: "$9k–$35k",
    timeline: "4–8 weeks",
    bestFor: "Shopify builds, headless storefronts, replatforms",
    team: "Designer + commerce engineer",
    stack: "Shopify · Hydrogen · Stripe",
    note: "Catalog size, subscriptions, and ERP integrations are the biggest price drivers.",
  },
  {
    id: "automation",
    label: "AI & automation",
    shortLabel: "AI & automation",
    price: "$7k–$28k",
    timeline: "3–6 weeks",
    bestFor: "AI assistants, document workflows, ops integrations",
    team: "AI engineer + designer",
    stack: "TypeScript · Python · LLM APIs",
    note: "We start with the smallest workflow that proves value, then expand once it's measured.",
  },
];

export const defaultBuildSheet = buildSheets[0];

export function getBuildSheet(id: string | null | undefined): BuildSheet | undefined {
  return buildSheets.find((sheet) => sheet.id === id);
}

export type ContactService = BuildTypeId | "mobile" | "not-sure";

export const contactServiceOptions: { value: ContactService; label: string }[] = [
  { value: "website", label: "Website" },
  { value: "web-app", label: "Web app" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "automation", label: "AI & automation" },
  { value: "mobile", label: "Mobile app" },
  { value: "not-sure", label: "Not sure yet" },
];

export const budgetOptions = [
  { value: "under-8k", label: "Under $8k" },
  { value: "8k-15k", label: "$8k – $15k" },
  { value: "15k-30k", label: "$15k – $30k" },
  { value: "30k-60k", label: "$30k – $60k" },
  { value: "60k-plus", label: "$60k+" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const timelineOptions = [
  { value: "asap", label: "As soon as possible" },
  { value: "4-6-weeks", label: "In 4–6 weeks" },
  { value: "2-3-months", label: "In 2–3 months" },
  { value: "exploring", label: "Just exploring" },
] as const;
