export type Plan = {
  id: "sprint" | "project" | "partner";
  code: string;
  name: string;
  price: string;
  unit: string;
  description: string;
  bestFor: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlight?: boolean;
};

export const plans: Plan[] = [
  {
    id: "sprint",
    code: "A",
    name: "Sprint",
    price: "$4,800",
    unit: "fixed",
    description: "A focused two-week push for teams who need momentum fast.",
    bestFor: "Validating an idea, fixing a leaky funnel, or shipping one high-impact page.",
    features: [
      "2-week sprint with one agreed outcome",
      "1 senior designer + 1 engineer",
      "Landing page, audit, prototype, or automation",
      "Weekly demo and handover walkthrough",
      "30 days of launch cover",
    ],
    ctaLabel: "Book a sprint",
    ctaHref: "/contact?type=not-sure",
  },
  {
    id: "project",
    code: "B",
    name: "Project",
    price: "$12,000",
    unit: "fixed",
    description: "A complete website, storefront, app, or automation — scoped, designed, built, and launched by one senior team.",
    bestFor: "The whole build: 4–12 weeks, one fixed quote, one team accountable for launch.",
    features: [
      "4–12 weeks, fixed scope and price",
      "Product lead, designer, and engineer",
      "Weekly Friday demos from week one",
      "Copy support, QA, and accessibility checks",
      "30 days of launch cover included",
    ],
    ctaLabel: "Scope your project",
    ctaHref: "/contact",
    highlight: true,
  },
  {
    id: "partner",
    code: "C",
    name: "Partner",
    price: "$9,500",
    unit: "/ month",
    description: "An embedded design and engineering team for ongoing releases, experiments, and care.",
    bestFor: "Teams who need steady senior capacity without a hiring cycle or a long agency ramp.",
    features: [
      "Embedded senior designer + engineer",
      "Monthly roadmap, weekly releases",
      "Care plan, monitoring, and analytics included",
      "Priority response, same business day",
      "Pause or cancel with 30 days' notice",
    ],
    ctaLabel: "Talk about a partner plan",
    ctaHref: "/contact?type=not-sure",
  },
];

export type ComparisonValue = boolean | string;

export const comparisonRows: { label: string; values: [ComparisonValue, ComparisonValue, ComparisonValue] }[] = [
  { label: "Discovery workshop", values: ["60 minutes", "2 working sessions", "Ongoing"] },
  { label: "UX & UI design", values: [true, true, true] },
  { label: "Senior engineering", values: ["1 engineer", "2 engineers", "Dedicated squad"] },
  { label: "Weekly Friday demo", values: [true, true, true] },
  { label: "Staging link from week one", values: [true, true, true] },
  { label: "Content and copy support", values: ["Light", true, true] },
  { label: "Accessibility & QA pass", values: [true, true, true] },
  { label: "Launch and handover", values: [false, true, true] },
  { label: "Launch cover", values: [false, "30 days", "Ongoing"] },
  { label: "Care plan", values: ["Optional add-on", "Optional add-on", "Included"] },
  { label: "Roadmap & experiments", values: [false, false, true] },
  { label: "Notice to pause or cancel", values: ["n/a", "n/a", "30 days"] },
];

export const priceFactors = [
  {
    title: "Scope & templates",
    text: "A five-page site with one template is a different job from a 40-page catalog with filters and role-based dashboards. We price the actual surface area.",
  },
  {
    title: "Integrations",
    text: "Payments, CRMs, ERPs, booking systems, and single sign-on each add design, build, and testing time. We quote them individually so you can cut or defer.",
  },
  {
    title: "Speed & timing",
    text: "A fixed launch date with parallel content and design work can add 10–20%. If the date is firm, tell us early — we'll plan around it.",
  },
  {
    title: "Content readiness",
    text: "If your copy and assets are ready, we move faster. If not, we can write and art-direct them — priced upfront, never as a surprise.",
  },
  {
    title: "Compliance & security",
    text: "HIPAA, SOC 2, PCI, and complex data-residency requirements add architecture and review time. We've done it before and quote it honestly.",
  },
  {
    title: "Existing code",
    text: "Taking over a codebase starts with a short paid audit. Sometimes the best answer is a focused repair, not a rebuild — and we'll say so.",
  },
];

export const pricingFaqs = [
  {
    question: "Why fixed price instead of hourly?",
    answer:
      "You're buying an outcome, not a timesheet. We estimate from the blueprint, agree on the number, and carry the delivery risk. If we're slower than planned, that's on us.",
  },
  {
    question: "What does a typical project cost?",
    answer:
      "Most websites land between $9k and $24k, e-commerce builds between $14k and $35k, and custom web apps between $24k and $60k. After a 30-minute call we'll tell you where yours fits — or whether a smaller sprint is the smarter first step.",
  },
  {
    question: "How do payments work?",
    answer:
      "Projects are billed 50% to reserve your dates, 25% at blueprint approval, and 25% before launch. Sprints are paid up front. Partner plans are billed monthly in advance.",
  },
  {
    question: "What if I need to change scope?",
    answer:
      "We price the change first, in writing, including its impact on the timeline. If it's smaller than a day of work, we usually absorb it. Nothing starts until you approve.",
  },
  {
    question: "Can we start with something smaller?",
    answer:
      "Yes. The two-week Sprint exists for exactly that: one page, one audit, one prototype, or one automation that proves how we work together before a larger build.",
  },
  {
    question: "Are there ongoing costs?",
    answer:
      "Hosting, domains, software licences, and third-party APIs are billed directly to you — usually $50–$400 a month depending on traffic and tools. We don't mark them up.",
  },
  {
    question: "Do you offer equity or revenue shares?",
    answer:
      "No. We keep pricing simple and cash-based. It keeps our advice honest and our incentives pointed at shipping the thing you hired us for.",
  },
];
