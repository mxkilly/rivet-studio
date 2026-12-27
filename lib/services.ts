export type Service = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  deliverables: string[];
  goodFor: string;
  timeline: string;
  priceFrom: string;
  stack: string[];
  sheetId?: "website" | "web-app" | "ecommerce" | "automation";
};

export const services: Service[] = [
  {
    slug: "websites",
    index: "01",
    name: "Websites",
    tagline: "Marketing sites that load fast, read clearly, and turn visitors into booked calls.",
    description:
      "A website should do more than exist. We start with positioning and the path to action, then design and build a site your team can update without calling a developer. Every build ships with analytics, SEO foundations, and a CMS that fits how you actually write.",
    deliverables: [
      "Positioning, sitemap, and conversion plan",
      "Custom UX and UI design — no templates",
      "Editor-friendly CMS and reusable sections",
      "Copy support and art direction",
      "Technical SEO, analytics, and event tracking",
      "Performance, accessibility, and cross-device QA",
    ],
    goodFor: "Startups, professional services, and growing teams replacing a dated or underperforming site.",
    timeline: "3–6 weeks",
    priceFrom: "$6k",
    stack: ["Next.js", "Sanity", "Webflow", "Vercel", "GA4"],
    sheetId: "website",
  },
  {
    slug: "web-apps",
    index: "02",
    name: "Web apps",
    tagline: "SaaS products, client portals, and internal tools built around how your team really works.",
    description:
      "From a zero-to-one MVP to replacing a room full of spreadsheets, we design and engineer web apps that people can learn in an afternoon. You get a clickable prototype before build starts, working software every week, and a codebase your future team can pick up.",
    deliverables: [
      "Product discovery and scope map",
      "Clickable prototype and user testing",
      "Design system and component library",
      "Front-end, API, and database engineering",
      "Authentication, roles, billing, and integrations",
      "Automated tests, monitoring, and deployment",
    ],
    goodFor: "Founders validating a product, and operations teams outgrowing spreadsheets or off-the-shelf tools.",
    timeline: "6–12 weeks",
    priceFrom: "$18k",
    stack: ["React", "Next.js", "Node.js", "PostgreSQL", "Supabase", "AWS"],
    sheetId: "web-app",
  },
  {
    slug: "e-commerce",
    index: "03",
    name: "E-commerce",
    tagline: "Storefronts without the plugin bloat. Fast catalogs, frictionless checkouts, more repeat orders.",
    description:
      "We build stores that feel like your brand and load like a static page. Whether that's a custom Shopify theme or a headless storefront, we obsess over product storytelling, Core Web Vitals, and the small details that move conversion — then hand you a store your team can run.",
    deliverables: [
      "Store strategy and customer journey",
      "Custom storefront design and art direction",
      "Shopify theme or headless Hydrogen build",
      "Product, collection, and bundle templates",
      "Payments, shipping, tax, and email flows",
      "Core Web Vitals and conversion tracking",
    ],
    goodFor: "DTC brands launching a store, replatforming, or stuck on a slow, generic theme.",
    timeline: "4–8 weeks",
    priceFrom: "$9k",
    stack: ["Shopify", "Hydrogen", "Stripe", "Klaviyo", "Sanity"],
    sheetId: "ecommerce",
  },
  {
    slug: "mobile-apps",
    index: "04",
    name: "Mobile apps",
    tagline: "iOS and Android apps that feel at home on the device — with a real plan for v1.1.",
    description:
      "We design mobile-first, build once where it makes sense, and keep native where it counts. That means fewer bugs, faster releases, and an app that feels right in the hand. We handle store submission, analytics, and the roadmap that gets you from launch to a habit-forming product.",
    deliverables: [
      "Mobile product strategy and user flows",
      "Native-feeling UI and interaction design",
      "iOS and Android build with React Native or native",
      "Offline states, push notifications, and deep links",
      "App Store and Play Store submission",
      "Crash reporting, analytics, and release pipeline",
    ],
    goodFor: "Field teams, membership products, and consumer apps where the phone is the primary workspace.",
    timeline: "8–14 weeks",
    priceFrom: "$22k",
    stack: ["React Native", "Expo", "Swift", "Kotlin", "Firebase"],
  },
  {
    slug: "ai-automation",
    index: "05",
    name: "AI & automation",
    tagline: "Assistants, document workflows, and integrations with guardrails, evals, and a human in the loop.",
    description:
      "We're allergic to AI theatre. We find the repetitive work that costs your team real hours, then automate that one workflow properly — with clear inputs, review steps, fallbacks, and a way to measure whether it's actually helping. If a simple rule beats a model, we'll tell you.",
    deliverables: [
      "Workflow audit and opportunity map",
      "RAG assistants grounded in your own documents",
      "Document extraction, drafting, and routing",
      "Integrations with your CRM, inbox, and tools",
      "Guardrails, evals, and human approval steps",
      "Cost, quality, and usage monitoring",
    ],
    goodFor: "Operations, support, and sales teams with repetitive, document-heavy work.",
    timeline: "3–6 weeks",
    priceFrom: "$7k",
    stack: ["TypeScript", "Python", "OpenAI", "Anthropic", "n8n", "pgvector"],
    sheetId: "automation",
  },
  {
    slug: "care-growth",
    index: "06",
    name: "Care & growth",
    tagline: "Monitoring, updates, experiments, and a quarterly roadmap from the people who built it.",
    description:
      "Launch day is the start line. Our care plans keep your product fast, secure, and improving — handling updates, backups, and fixes before they become fire drills, plus a steady cadence of experiments and improvements agreed with you each month.",
    deliverables: [
      "Hosting, monitoring, backups, and security patches",
      "Priority support with agreed response times",
      "Content and feature updates each month",
      "Conversion, SEO, and performance experiments",
      "Quarterly roadmap and health review",
      "Analytics and accessibility reporting",
    ],
    goodFor: "Teams without an in-house developer — or with one who has enough to do already.",
    timeline: "Monthly",
    priceFrom: "$1.8k/mo",
    stack: ["Vercel", "Cloudflare", "Sentry", "Checkly", "Plausible"],
  },
];

export const capabilities = [
  "Strategy & positioning",
  "Brand identity",
  "UX research",
  "UI & interaction design",
  "Design systems",
  "Copywriting",
  "CMS & Webflow",
  "Front-end engineering",
  "Back-end & APIs",
  "Mobile apps",
  "E-commerce",
  "AI & automation",
  "Cloud & DevOps",
  "Accessibility (WCAG 2.2)",
  "SEO & analytics",
  "CRO & experiments",
  "Integrations",
  "Care & maintenance",
];

export const engagementModels = [
  { name: "Sprint", length: "2 weeks", bestFor: "One focused outcome" },
  { name: "Project", length: "4–12 weeks", bestFor: "A complete build" },
  { name: "Partner", length: "Monthly", bestFor: "Ongoing design + engineering" },
];
