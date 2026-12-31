export const siteConfig = {
  name: "Rivet Studio",
  brandLine: "by ULX LINK",
  parent: "ULX LINK",
  shortName: "Rivet",
  wordmark: "rivet",
  tagline: "Websites & software, built to hold.",
  description:
    "Rivet Studio by ULX LINK is a full-stack digital studio. We design, build, and care for websites, web apps, e-commerce stores, mobile apps, and AI automations — with one senior team from first call to launch.",
  // Preview deployments use their own origin. Set NEXT_PUBLIC_SITE_URL to
  // the primary custom domain before enabling indexing for a live launch.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://rivet.studio"),
  email: "hello@rivet.studio",
  location: "Remote-first · Austin, TX",
  availability: "Booking Q1 2027",
  slots: "2 project slots open",
  responseTime: "within 1 business day",
  founded: "2017",
  priceRange: "$$$",
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "Pricing", href: "/pricing" },
];

export const footerNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Selected work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "How we work", href: "/process" },
  { label: "Pricing", href: "/pricing" },
  { label: "Start a project", href: "/contact" },
];

export const serviceNav: NavItem[] = [
  { label: "Websites", href: "/services#websites" },
  { label: "Web apps", href: "/services#web-apps" },
  { label: "E-commerce", href: "/services#e-commerce" },
  { label: "Mobile apps", href: "/services#mobile-apps" },
  { label: "AI & automation", href: "/services#ai-automation" },
  { label: "Care & growth", href: "/services#care-growth" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export const studioFacts = [
  { value: "48", label: "Products shipped since 2017" },
  { value: "94%", label: "Clients who come back for a second build" },
  { value: "11 days", label: "Average time to a clickable demo" },
  { value: "0", label: "Launch dates missed in 2026" },
] as const;

export const clientWordmarks = [
  { name: "Harbor Health", style: "bold" },
  { name: "ledgerly", style: "mono" },
  { name: "CEDAR & STONE", style: "wide" },
  { name: "northline", style: "arrow" },
  { name: "Kanso", style: "soft" },
  { name: "Papertrail", style: "slash" },
] as const;
