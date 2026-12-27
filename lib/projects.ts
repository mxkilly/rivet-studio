// Sample launch content. Replace names, metrics, and quotes with verified facts
// before publishing the site for a real studio.

export type ProjectCategory = "web-apps" | "e-commerce" | "ai-automation";

export type Project = {
  slug: string;
  index: string;
  client: string;
  sector: string;
  year: string;
  timeline: string;
  featured: boolean;
  categories: ProjectCategory[];
  categoryLabels: string[];
  title: string;
  metaTitle: string;
  summary: string;
  services: string[];
  stack: string[];
  metrics: { value: string; label: string }[];
  challenge: string;
  approach: { title: string; text: string }[];
  built: string[];
  quote: { text: string; name: string; role: string; initials: string };
  artifactAlt: string;
};

export const categoryFilters: { value: string; label: string }[] = [
  { value: "all", label: "All work" },
  { value: "web-apps", label: "Web apps" },
  { value: "e-commerce", label: "E-commerce" },
  { value: "ai-automation", label: "AI & automation" },
];

export const projects: Project[] = [
  {
    slug: "harbor-health",
    index: "01",
    client: "Harbor Health",
    sector: "Digital health",
    year: "2026",
    timeline: "12 weeks",
    featured: true,
    categories: ["web-apps", "ai-automation"],
    categoryLabels: ["Web app", "AI"],
    title: "A care platform that gives clinicians their afternoons back.",
    metaTitle: "Harbor Health — A care platform case study",
    summary:
      "One place to book, triage, and document care — replacing three tools, a shared inbox, and a phone queue for 40 clinicians.",
    services: [
      "Product strategy",
      "UX/UI design",
      "Web app engineering",
      "AI intake assistant",
      "HIPAA-ready cloud",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "AWS", "OpenAI"],
    metrics: [
      { value: "−38%", label: "Admin time per clinician" },
      { value: "11k", label: "Patient visits booked each month" },
      { value: "4.8/5", label: "Average patient rating" },
    ],
    challenge:
      "Harbor Health's 40 clinicians ran their day across three tools, a shared inbox, and a phone queue. Patients waited days for a reply, and staff stayed late reconciling schedules. The brief was simple: one place to book, triage, and document care — without adding another system to babysit.",
    approach: [
      {
        title: "Map the real day",
        text: "We shadowed six clinics and traced every hand-off from first call to follow-up. The scheduling flow was rebuilt around the three decisions staff make most, not around a database schema.",
      },
      {
        title: "Design for the edge case",
        text: "Waitlists, cancellations, insurance holds, and same-day add-ons became first-class states in the interface. Clinicians see what needs attention now, with everything else tucked away.",
      },
      {
        title: "Put AI behind a human",
        text: "The intake assistant drafts summaries from patient forms for staff to approve. Nothing is saved or sent without a click, and every draft links back to its source.",
      },
    ],
    built: [
      "Unified scheduling and smart waitlists",
      "Patient intake with AI-drafted summaries",
      "Role-based clinician and front-desk views",
      "Automated SMS reminders and follow-ups",
      "Reporting dashboard for clinic managers",
      "Audit logging and encrypted data flows",
    ],
    quote: {
      text: "Rivet didn't just rebuild our scheduling tool. They gave our clinicians back two hours a day — and they explained every decision in language our board could follow.",
      name: "Dr. Amara Osei",
      role: "COO, Harbor Health",
      initials: "AO",
    },
    artifactAlt:
      "Harbor Health scheduling dashboard showing today's appointments, a patient waitlist, and an AI-drafted intake summary.",
  },
  {
    slug: "ledgerly",
    index: "02",
    client: "Ledgerly",
    sector: "Creator fintech",
    year: "2026",
    timeline: "10 weeks",
    featured: true,
    categories: ["web-apps"],
    categoryLabels: ["Web app", "Fintech"],
    title: "Every creator payout, in one clean ledger.",
    metaTitle: "Ledgerly — Every payout in one clean ledger",
    summary:
      "A payouts platform that turns statements from six sales channels into one reconciled, export-ready ledger.",
    services: ["Brand refresh", "Product design", "SaaS engineering", "Payments integrations"],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Plaid"],
    metrics: [
      { value: "$2.4M", label: "Creator payouts reconciled" },
      { value: "82%", label: "Faster month-end close" },
      { value: "4.9/5", label: "Customer support rating" },
    ],
    challenge:
      "Ledgerly's customers sold through six channels, and every payout arrived in a different format. Founders spent the first week of each month copying numbers into spreadsheets, second-guessing fees, and delaying creator payments.",
    approach: [
      {
        title: "One source of truth",
        text: "We designed connectors that normalize transactions from every channel into a single ledger model — fees, refunds, chargebacks, and adjustments included.",
      },
      {
        title: "Make trust visible",
        text: "Every balance shows how it was calculated. Matching suggestions come with a plain-language reason, an audit trail, and a one-click export preview.",
      },
      {
        title: "Close the loop",
        text: "Payout schedules, approval steps, and month-end exports live in the same flow, so a reconciled balance turns into a scheduled payment without leaving the page.",
      },
    ],
    built: [
      "Connected accounts for six sales channels",
      "Automated transaction matching and suggestions",
      "Payout scheduling with approval steps",
      "Ledger export to CSV and QuickBooks",
      "Team roles and activity history",
      "Anomaly alerts for missing or duplicate payouts",
    ],
    quote: {
      text: "The first agency that showed us working software every single week. No theatre, no surprise invoice.",
      name: "Daniel Reyes",
      role: "CEO, Ledgerly",
      initials: "DR",
    },
    artifactAlt:
      "Ledgerly payouts dashboard with a total balance, monthly payout bar chart, and a table of reconciled payouts.",
  },
  {
    slug: "cedar-and-stone",
    index: "03",
    client: "Cedar & Stone",
    sector: "D2C furniture",
    year: "2025",
    timeline: "6 weeks",
    featured: true,
    categories: ["e-commerce"],
    categoryLabels: ["E-commerce"],
    title: "Furniture that looks as good online as it does in the room.",
    metaTitle: "Cedar & Stone — Headless Shopify storefront",
    summary:
      "A headless Shopify storefront that puts the workshop's craft first — and makes checkout feel effortless.",
    services: ["E-commerce strategy", "Art direction", "Headless Shopify build", "CRO & analytics"],
    stack: ["Shopify", "Hydrogen", "React", "Sanity", "Klaviyo"],
    metrics: [
      { value: "+41%", label: "Conversion rate" },
      { value: "1.2s", label: "Mobile largest contentful paint" },
      { value: "+28%", label: "Average order value" },
    ],
    challenge:
      "Cedar & Stone's showroom felt warm, considered, and premium. Their website felt like a generic template from 2018 — slow on mobile, hard to merchandise, and light on the story behind each piece. Online sales had plateaued while showroom visits kept growing.",
    approach: [
      {
        title: "Lead with the material",
        text: "Art direction moved from product-on-white to rooms, grain, and joints. Every product page explains how the piece is made, how it ages, and how it fits.",
      },
      {
        title: "Build for speed",
        text: "A headless Hydrogen storefront, a tight image pipeline, and fewer third-party scripts took the mobile experience from sluggish to 1.2 seconds.",
      },
      {
        title: "Make the next step obvious",
        text: "Room bundles, fabric swatches, delivery clarity, and a persistent cart drawer shortened the path from inspiration to checkout.",
      },
    ],
    built: [
      "Custom headless Shopify storefront",
      "Story-led product detail templates",
      "Shop-the-room bundles and fabric swatches",
      "Cart drawer with delivery estimates",
      "Reviews and post-purchase email flows",
      "Editorial CMS for collections and journal",
    ],
    quote: {
      text: "We launched in six weeks with a site that finally feels like our showroom. Online revenue is up 41%, and we can update collections without calling a developer.",
      name: "June Park",
      role: "Founder, Cedar & Stone",
      initials: "JP",
    },
    artifactAlt:
      "Cedar & Stone storefront showing a lounge chair product page with color swatches, a room bundle option, and an Add to cart button.",
  },
  {
    slug: "northline-ops",
    index: "04",
    client: "Northline Ops",
    sector: "Logistics",
    year: "2026",
    timeline: "8 weeks",
    featured: false,
    categories: ["web-apps", "ai-automation"],
    categoryLabels: ["Web app", "AI"],
    title: "A field crew's clipboard, rebuilt for the web.",
    metaTitle: "Northline Ops — Field dispatch app case study",
    summary:
      "A dispatch and field-ops tool that replaced paper work orders with live routes, photo proof, and automatic reports.",
    services: ["Discovery & workflow mapping", "UX/UI design", "Web app engineering", "AI report drafting"],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Mapbox", "OpenAI"],
    metrics: [
      { value: "320", label: "Field crews onboarded" },
      { value: "6.2 hrs", label: "Saved per dispatcher each week" },
      { value: "99.98%", label: "Uptime since launch" },
    ],
    challenge:
      "Northline's dispatchers coordinated 320 crews with paper tickets and phone calls. Nobody knew where a job stood until someone called in, and invoices went out days late because proof of work lived in a truck cab.",
    approach: [
      {
        title: "Design for gloves and glare",
        text: "The field app uses large targets, high-contrast states, and offline-first caching, so a crew can finish a job in a basement with no bars.",
      },
      {
        title: "One board for dispatch",
        text: "Dispatchers drag jobs onto routes, watch progress on a live map, and see exceptions — late arrivals, missing photos, blocked access — before they become phone calls.",
      },
      {
        title: "Paperwork that writes itself",
        text: "Photos and field notes become a structured client report and invoice draft. A dispatcher reviews, edits, and sends in under a minute.",
      },
    ],
    built: [
      "Drag-and-drop dispatch board with live map",
      "Offline-capable field crew web app",
      "Photo and signature proof of work",
      "AI-drafted client reports and invoice summaries",
      "Route templates and exception alerts",
      "QuickBooks export and weekly performance digest",
    ],
    quote: {
      text: "Our dispatchers used to end the day on the phone chasing paperwork. Now they close the board by 4:30 and go home.",
      name: "Marcus Bell",
      role: "VP Operations, Northline Ops",
      initials: "MB",
    },
    artifactAlt:
      "Northline Ops dispatch board with active crews, a route map, and a work-order status list.",
  },
  {
    slug: "campaign-portfolio",
    index: "05",
    client: "Elena Vance",
    sector: "Politics & civic tech",
    year: "2026",
    timeline: "6 weeks",
    featured: true,
    categories: ["web-apps"],
    categoryLabels: ["Web app", "Campaign"],
    title: "A campaign platform built to earn trust, not just votes.",
    metaTitle: "Elena Vance — Campaign platform case study",
    summary:
      "A donor-first campaign website and volunteer coordination tool that turned a local council race into an organized, data-driven operation.",
    services: [
      "Brand identity",
      "UX/UI design",
      "Web app engineering",
      "Donations integration",
      "Volunteer management",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Vercel"],
    metrics: [
      { value: "$340k", label: "Online donations raised" },
      { value: "2.1k", label: "Volunteers signed up" },
      { value: "68%", label: "Average email open rate" },
    ],
    challenge:
      "Elena Vance's council campaign had energy but no infrastructure: donations came through a static PayPal link, volunteers were coordinated over group texts, and there was no central place to share policy positions. The campaign needed a digital home that could scale past launch day without a full-time staffer to run it.",
    approach: [
      {
        title: "Design for trust first",
        text: "Policy pages were written in plain language and placed one click from the homepage. Donation forms asked for the minimum up front, with recurring options surfaced only after the first gift.",
      },
      {
        title: "One dashboard for the team",
        text: "Volunteer sign-ups, shift assignments, and door-knocking territories live in a single dashboard the campaign manager can update from a phone between events.",
      },
      {
        title: "Fast, mobile-first",
        text: "Most traffic arrives by phone on election day. The site ships under one second on 4G and stays up under traffic spikes from local press coverage.",
      },
    ],
    built: [
      "Campaign homepage with policy positions and endorsement carousel",
      "Secure donation flow with Stripe and receipt emails",
      "Volunteer sign-up and shift-scheduling dashboard",
      "Press kit and media contact page",
      "Email capture with automated welcome sequence",
      "Accessibility audit and WCAG AA compliance",
    ],
    quote: {
      text: "Rivet gave us a campaign website that actually worked on election day — donations, volunteers, and press all in one place, and it loaded faster than our opponent's.",
      name: "Tariq Mahmood",
      role: "Campaign Manager, Elena Vance for Council",
      initials: "TM",
    },
    artifactAlt:
      "Elena Vance campaign homepage showing policy positions, a donation form, and a volunteer sign-up card.",
  },
  {
    slug: "fresh-market",
    index: "06",
    client: "Fresh Basket Market",
    sector: "Grocery retail",
    year: "2026",
    timeline: "8 weeks",
    featured: true,
    categories: ["e-commerce"],
    categoryLabels: ["E-commerce"],
    title: "Neighborhood groceries, online without losing the personal touch.",
    metaTitle: "Fresh Basket Market — Online grocery case study",
    summary:
      "A headless e-commerce storefront for a three-store supermarket chain, with local delivery slots, loyalty look-up, and a weekly-orders feature for regular customers.",
    services: ["E-commerce strategy", "Headless storefront", "UX/UI design", "Payments integration", "CMS training"],
    stack: ["Shopify", "Hydrogen", "React", "Sanity", "Klaviyo"],
    metrics: [
      { value: "+52%", label: "Online orders month-over-month" },
      { value: "14 min", label: "Average checkout time" },
      { value: "4.7/5", label: "Customer satisfaction" },
    ],
    challenge:
      "Fresh Basket's three neighborhood supermarkets had loyal foot traffic but no online presence. Regular customers asked for delivery every week, and the owners didn't want to lose the personal, neighborhood feel by bolting on a generic grocery app.",
    approach: [
      {
        title: "Keep the neighborhood feel",
        text: "Product pages highlight local suppliers and seasonal produce with the same warmth as the in-store chalkboards. Staff picks and staff-written recipe cards carry through online.",
      },
      {
        title: "Delivery slots that make sense",
        text: "Customers book a local delivery window instead of an anonymous courier slot, and orders are packed and dispatched from the nearest store.",
      },
      {
        title: "Rewards without an app",
        text: "The loyalty program lives in the website account — customers look up their points by phone number at checkout, no app download required.",
      },
    ],
    built: [
      "Headless Shopify storefront with local product catalog",
      "Scheduled local delivery and click-and-collect slots",
      "Loyalty look-up and reward redemption at checkout",
      "Weekly recurring order templates for regulars",
      "Staff picks and recipe editorial section",
      "Store hours and location finder per branch",
    ],
    quote: {
      text: "Our regulars order online now and still come in to say hello. Rivet built us a store that feels like our shop, not a warehouse.",
      name: "Maya Chen",
      role: "Owner, Fresh Basket Market",
      initials: "MC",
    },
    artifactAlt:
      "Fresh Basket Market online grocery page showing seasonal produce, delivery slot selector, and staff picks.",
  },
  {
    slug: "district-hub",
    index: "07",
    client: "Riverdale Public Schools",
    sector: "K-12 education",
    year: "2026",
    timeline: "10 weeks",
    featured: true,
    categories: ["web-apps"],
    categoryLabels: ["Web app", "Education"],
    title: "A district portal built for parents, teachers, and administrators.",
    metaTitle: "Riverdale Public Schools — District portal case study",
    summary:
      "A unified district website and parent portal that centralizes enrollment, attendance, lunch payments, and teacher-family messaging across six schools.",
    services: ["Discovery & requirements", "UX/UI design", "Web app engineering", "SIS integration", "Accessibility"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "AWS", "Azure AD"],
    metrics: [
      { value: "6", label: "Schools unified on one portal" },
      { value: "−40%", label: "Inbound phone calls to district office" },
      { value: "94%", label: "Parent portal activation" },
    ],
    challenge:
      "Riverdale Public Schools ran six schools on six different systems. Parents juggled separate logins for grades, lunch money, and absence reporting, and the district office spent most of its day answering the same questions by phone.",
    approach: [
      {
        title: "One login for everything",
        text: "Enrollment, attendance, lunch balances, and teacher messages live behind a single parent login that works the same whether a family has one child or four across different schools.",
      },
      {
        title: "Built for every family",
        text: "The portal meets WCAG AA, works on the cheapest Android phone a family might own, and offers language selection for the district's most common home languages.",
      },
      {
        title: "Quiet for teachers",
        text: "Messaging and attendance are integrated into tools teachers already use, so the portal reduces paperwork instead of adding to it.",
      },
    ],
    built: [
      "Unified parent portal with single sign-on across six schools",
      "Online enrollment and re-enrollment forms",
      "Lunch payment and balance tracking",
      "Teacher-to-family messaging with read receipts",
      "Attendance reporting and absence excusal",
      "District news and calendar with per-school filtering",
    ],
    quote: {
      text: "For the first time, parents can handle enrollment, lunch money, and absence notes in one place — and our office phones finally stopped ringing off the hook.",
      name: "Dr. Lisa Ngo",
      role: "Superintendent, Riverdale Public Schools",
      initials: "LN",
    },
    artifactAlt:
      "Riverdale Public Schools parent portal dashboard showing enrollment, lunch balance, and teacher messages.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}
