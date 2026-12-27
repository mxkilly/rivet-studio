export type Phase = {
  number: string;
  name: string;
  window: string;
  title: string;
  summary: string;
  deliverables: string[];
};

export const phases: Phase[] = [
  {
    number: "01",
    name: "Discover",
    window: "Week 0–1",
    title: "Get the real problem on the table.",
    summary:
      "We start with a 60-minute working session, then talk to the people who use the product today. We audit what exists — analytics, code, content, tools — and agree on what success looks like in numbers.",
    deliverables: [
      "One-page project brief",
      "Success metrics and scope boundary",
      "Fixed price and launch date",
    ],
  },
  {
    number: "02",
    name: "Blueprint",
    window: "Week 1–2",
    title: "Decide the hard things while they're cheap to change.",
    summary:
      "We map the sitemap and user flows, wireframe the key screens, and build a clickable prototype. You test it with real people before a line of production code is written.",
    deliverables: [
      "Sitemap and user flows",
      "Wireframes and clickable prototype",
      "Stack decision and build plan",
    ],
  },
  {
    number: "03",
    name: "Build",
    window: "Week 2–Launch",
    title: "Working software every Friday.",
    summary:
      "Design and engineering move in one weekly loop. You get a staging link from week one, a demo every Friday, and written notes after each call. One invoice schedule, no surprise change orders.",
    deliverables: [
      "Weekly Friday demo and staging link",
      "Design system and production code",
      "Shared task board and Slack channel",
    ],
  },
  {
    number: "04",
    name: "Launch & care",
    window: "Launch week + 30 days",
    title: "Ship calmly. Stay close.",
    summary:
      "We run cross-device QA, accessibility checks, analytics, redirects, and a calm go-live checklist. Then we train your team, hand over every key, and stay on call for 30 days.",
    deliverables: [
      "QA, accessibility, and performance pass",
      "Team training and Loom walkthroughs",
      "All accounts, code, and designs in your name",
    ],
  },
];

export const standards = [
  {
    number: "01",
    title: "Senior people only",
    text: "The people you meet are the people doing the work. No bait-and-switch, no hand-offs to juniors.",
  },
  {
    number: "02",
    title: "Fixed quote before we start",
    text: "You approve the blueprint and price before build begins. Scope changes are priced first, in writing.",
  },
  {
    number: "03",
    title: "Working software every Friday",
    text: "You see real progress in a real browser each week — not a status deck and a promise.",
  },
  {
    number: "04",
    title: "You own everything",
    text: "Code, design files, domains, hosting, and third-party accounts are set up in your name from day one.",
  },
  {
    number: "05",
    title: "One reply, one business day",
    text: "Questions get a human answer within one business day. No ticket queues, no account-manager relay.",
  },
  {
    number: "06",
    title: "30 days of launch cover",
    text: "Every project includes a month of fixes, tweaks, and monitoring after go-live. We don't disappear.",
  },
];

export const team = [
  {
    initials: "MO",
    name: "Maya Okafor",
    role: "Founder & product lead",
    bio: "Sets the scope, keeps the build honest, and makes sure every decision ties back to a number worth moving.",
    base: "Austin, TX",
    focus: "Product strategy · Delivery",
  },
  {
    initials: "JL",
    name: "Jonas Lindqvist",
    role: "Design director",
    bio: "Turns messy requirements into interfaces with a clear point of view. Previously led design systems for two fintech products.",
    base: "Stockholm, SE",
    focus: "UX · UI · Design systems",
  },
  {
    initials: "PR",
    name: "Priya Raman",
    role: "Engineering lead",
    bio: "Architects for the second year, not just launch day. Writes the tests that let your team ship on a Friday without holding their breath.",
    base: "Bengaluru, IN",
    focus: "Full-stack · Performance · Cloud",
  },
  {
    initials: "TM",
    name: "Theo Martins",
    role: "AI & automation lead",
    bio: "Builds assistants and workflows with guardrails, evals, and a human in the loop — and says no to AI that doesn't earn its keep.",
    base: "Lisbon, PT",
    focus: "LLM workflows · Integrations",
  },
];

export const toolGroups = [
  { label: "Design", items: ["Figma", "Framer", "Storybook"] },
  { label: "Front-end", items: ["TypeScript", "React", "Next.js", "React Native"] },
  { label: "Back-end & data", items: ["Node.js", "Python", "PostgreSQL", "Supabase"] },
  { label: "Commerce", items: ["Shopify", "Hydrogen", "Stripe"] },
  { label: "Cloud & quality", items: ["Vercel", "AWS", "Cloudflare", "Playwright", "Sentry"] },
  { label: "AI & automation", items: ["OpenAI", "Anthropic", "n8n", "pgvector"] },
];
