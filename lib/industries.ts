// ==========================================================================
// Industries — landing pages for the verticals Rivet ships real work in.
//
// Each industry is anchored to a real case study (proofSlug) so the page leads
// with evidence, not promises. Copy is written to be specific to the vertical:
// the problems, the work, and the questions a buyer in that space actually asks.
// ==========================================================================

export type Industry = {
  slug: string;
  index: string;
  /** Short label used in cards and the breadcrumb. */
  name: string;
  /** Fuller label for headings and meta. */
  label: string;
  tagline: string;
  headline: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  /** Slug of the project that proves this vertical. */
  proofSlug: string;
  challenges: { title: string; text: string }[];
  focus: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    index: "01",
    name: "Healthcare",
    label: "Healthcare & digital health",
    tagline: "Software clinics can actually run their day in.",
    headline: "Websites and software for healthcare teams who don't have time for tool sprawl.",
    lead: "Clinics, practices, and digital-health teams arrive with the same problem: too many tools, too much admin, and patients waiting days for a reply. We design and build the scheduling, intake, and patient-facing software that gives your clinicians their afternoons back — without adding another system to babysit.",
    metaTitle: "Healthcare websites & software",
    metaDescription:
      "Rivet Studio builds scheduling, patient intake, and care-platform software for clinics and digital-health teams. HIPAA-aware engineering, a senior team, and fixed quotes.",
    proofSlug: "harbor-health",
    challenges: [
      {
        title: "Three tools and a shared inbox",
        text: "Scheduling in one place, intake in another, records somewhere else — and staff reconciling it all by hand at the end of the day.",
      },
      {
        title: "Patients waiting days",
        text: "A phone queue and a generic contact form mean enquiries sit unread, and booking falls to whoever picks up first.",
      },
      {
        title: "Admin that eats the afternoon",
        text: "Clinicians spend more time documenting and chasing schedules than caring for patients.",
      },
      {
        title: "Audit and compliance pressure",
        text: "Every new tool has to survive a security review, an audit trail, and a privacy question — or it can't ship.",
      },
    ],
    focus: [
      {
        title: "Care platforms & patient portals",
        text: "One place to book, triage, and document care — built around the decisions your staff actually make, not a database schema.",
      },
      {
        title: "Scheduling, triage & waitlists",
        text: "Smart waitlists, cancellations, and same-day add-ons as first-class states, so the exception never becomes a phone call.",
      },
      {
        title: "AI intake with a human in the loop",
        text: "Draft summaries from patient forms that staff approve before anything is saved or sent. Every draft links back to its source.",
      },
      {
        title: "HIPAA-aware engineering",
        text: "Least-privilege access, encrypted data flows, audit logging, and a security review we're prepared to sit through with you.",
      },
    ],
    faqs: [
      {
        question: "Do you understand HIPAA and healthcare compliance?",
        answer:
          "Yes. We build with least-privilege access, encrypted storage and data flows, and audit logging from day one, and we're comfortable working alongside your compliance or security team through their review. We'll flag anything that needs a business associate agreement early rather than at launch.",
      },
      {
        question: "Can you integrate with our EHR or practice-management system?",
        answer:
          "Usually. We start with a short technical audit of what you run today. If an integration is realistic we'll build it; if the vendor's API is a dead end we'll tell you plainly and propose the smallest workaround that removes the pain.",
      },
      {
        question: "How do you keep patient data safe?",
        answer:
          "Patient data never appears in demos without permission, access is least-privilege and logged, and we sign NDAs and DPAs on request. Sensitive flows are designed so nothing is saved or sent without a human approving it.",
      },
      {
        question: "Can you work with our clinical and front-desk staff?",
        answer:
          "That's the point. We shadow real clinics and trace every hand-off from first call to follow-up before we design anything, so the software fits the way your day actually runs.",
      },
    ],
  },
  {
    slug: "fintech",
    index: "02",
    name: "Fintech",
    label: "Fintech & payments",
    tagline: "Products people trust with their money.",
    headline: "Websites and software for fintech teams where trust is the product.",
    lead: "Ledgers, payouts, dashboards, and compliance surfaces — built so every number shows its work. We've shipped payouts platforms and reconciliations that turn messy, multi-channel money movement into something your customers and your auditors can both trust.",
    metaTitle: "Fintech websites & software",
    metaDescription:
      "Rivet Studio designs and engineers fintech products — payouts, ledgers, dashboards, and compliance surfaces — with auditable flows, a senior team, and fixed quotes.",
    proofSlug: "ledgerly",
    challenges: [
      {
        title: "Money movement across many channels",
        text: "Every sales channel reports differently, so reconciliation becomes a month-long spreadsheet ritual nobody trusts.",
      },
      {
        title: "Balances nobody can explain",
        text: "When a number can't be traced back to its source, customers escalate and auditors push back.",
      },
      {
        title: "Slow, error-prone close",
        text: "Fees, refunds, chargebacks, and adjustments get copied by hand, delaying payouts and inviting mistakes.",
      },
      {
        title: "Regulatory surface area",
        text: "Approvals, audit trails, and reporting aren't optional — they're the product's licence to operate.",
      },
    ],
    focus: [
      {
        title: "Payouts & ledgers",
        text: "Connectors that normalize transactions from every channel into one ledger model — fees, refunds, chargebacks, and adjustments included.",
      },
      {
        title: "Dashboards & reconciliation",
        text: "Matching suggestions with a plain-language reason, an audit trail, and a one-click export preview, so trust is visible.",
      },
      {
        title: "Payments integrations",
        text: "Stripe, Plaid, and the unglamorous edge cases — webhooks, retries, and reconciliation that doesn't fall over at month-end.",
      },
      {
        title: "Approvals & audit trails",
        text: "Payout schedules, approval steps, and activity history in the same flow, so a reconciled balance becomes a scheduled payment safely.",
      },
    ],
    faqs: [
      {
        question: "Have you shipped real payments integrations?",
        answer:
          "Yes — Stripe and Plaid among them, including the parts that rarely make it into the demo: webhooks, retries, duplicate detection, and reconciliation that holds up when volumes spike.",
      },
      {
        question: "How do you make balances and numbers trustworthy?",
        answer:
          "Every balance shows how it was calculated. Matching suggestions carry a reason and an audit trail, and exports can be previewed before they're committed, so neither your customers nor your auditors have to take anything on faith.",
      },
      {
        question: "Can you work within our regulatory constraints?",
        answer:
          "We're used to it. Approvals, segregation of duties, and reporting are designed in from the start, and we'll work with your compliance function rather than around it. If something needs legal review, we'll surface it early.",
      },
      {
        question: "Do you handle sensitive financial data carefully?",
        answer:
          "Least-privilege access, encrypted storage, no production data in demos without permission, and NDAs/DPAs on request. We follow your security review process and document what we touch.",
      },
    ],
  },
  {
    slug: "ecommerce",
    index: "03",
    name: "E-commerce",
    label: "E-commerce & DTC",
    tagline: "Stores that feel like your brand, not a template.",
    headline: "Storefronts for brands whose product deserves better than a generic theme.",
    lead: "We build headless Shopify and custom storefronts that lead with your material, your story, and your speed. Faster mobile, cleaner merchandising, and a checkout that doesn't lose the sale — then hand you a store your team can run without calling a developer.",
    metaTitle: "E-commerce & DTC storefronts",
    metaDescription:
      "Rivet Studio builds fast, story-led Shopify and headless storefronts for DTC brands. Art direction, conversion work, and Core Web Vitals — with fixed quotes.",
    proofSlug: "cedar-and-stone",
    challenges: [
      {
        title: "A template that flattens your brand",
        text: "The showroom feels warm and considered; the website feels like everyone else's. The story behind each piece disappears.",
      },
      {
        title: "Sluggish on mobile",
        text: "Heavy themes and third-party scripts drag the experience down exactly where most of your shoppers are.",
      },
      {
        title: "Hard to merchandise",
        text: "Bundles, swatches, and collections take developer time to change, so promotions stay flat and late.",
      },
      {
        title: "Conversion that plateaued",
        text: "Traffic grows but sales don't — the path from inspiration to checkout leaks at the details.",
      },
    ],
    focus: [
      {
        title: "Headless Shopify & Hydrogen",
        text: "A storefront that loads like a static page, with a tight image pipeline and fewer third-party scripts.",
      },
      {
        title: "Art direction & product storytelling",
        text: "Rooms, grain, and joints instead of product-on-white. Every product page explains how the piece is made and how it fits.",
      },
      {
        title: "Conversion & analytics",
        text: "Room bundles, swatches, delivery clarity, and a persistent cart drawer — then the tracking to prove what moved.",
      },
      {
        title: "A store your team can run",
        text: "An editorial CMS for collections and journal, so merchandising doesn't need a developer for every change.",
      },
    ],
    faqs: [
      {
        question: "Should we use a Shopify theme or go headless?",
        answer:
          "It depends on how much the experience matters to you. A custom theme is faster to launch; headless Hydrogen buys speed and design freedom at the cost of a more involved build. We'll give you a straight read on which fits your catalog and team.",
      },
      {
        question: "Can you replatform without losing our SEO?",
        answer:
          "Yes. We map every existing URL, set up redirects, and preserve metadata and structured data through the move, then verify rankings and crawl behavior after launch so nothing quietly disappears.",
      },
      {
        question: "How do you actually improve conversion?",
        answer:
          "We start with the journey, not the pixels — product storytelling, merchandising, and the path to checkout — then instrument it and run experiments. On recent builds that's shown up as double-digit conversion and AOV gains, measured against a pre-launch baseline.",
      },
      {
        question: "Will our team be able to run the store?",
        answer:
          "That's the goal. We hand over an editorial CMS and reusable sections so your team can update collections, bundles, and content without calling a developer — and we train them before we leave.",
      },
    ],
  },
  {
    slug: "field-ops",
    index: "04",
    name: "Field operations",
    label: "Field ops & logistics",
    tagline: "Paper clipboards, rebuilt for the web.",
    headline: "Software for the teams who work away from a desk.",
    lead: "Dispatch boards, field-crew apps, and proof-of-work tooling for logistics, trades, and field services. Offline-first, built for gloves and glare, with paperwork that writes itself — so your crews finish the job and your dispatchers go home on time.",
    metaTitle: "Field operations & logistics software",
    metaDescription:
      "Rivet Studio builds dispatch boards, offline field-crew apps, and proof-of-work tooling for logistics and field services. A senior team and fixed quotes.",
    proofSlug: "northline-ops",
    challenges: [
      {
        title: "Paper tickets and phone calls",
        text: "Jobs live on clipboards and in voicemails, so nobody knows where the work stands until someone rings in.",
      },
      {
        title: "No visibility until it's late",
        text: "Late arrivals, missing photos, and blocked access surface as complaints instead of exceptions you can act on.",
      },
      {
        title: "Invoices that go out days late",
        text: "Proof of work lives in a truck cab, so billing waits on someone getting back to a desk.",
      },
      {
        title: "Crews working with no signal",
        text: "Basements, rural routes, and dead zones mean a tool that needs bars is a tool that doesn't get used.",
      },
    ],
    focus: [
      {
        title: "Dispatch boards & live maps",
        text: "Drag jobs onto routes, watch progress live, and see exceptions — late arrivals, missing photos, blocked access — before they become phone calls.",
      },
      {
        title: "Offline field-crew apps",
        text: "Large targets, high-contrast states, and offline-first caching, so a crew can finish a job in a basement with no bars.",
      },
      {
        title: "Photo & signature proof of work",
        text: "Photos and signatures captured on site become structured evidence, not a photo lost in a camera roll.",
      },
      {
        title: "Reports & invoices that write themselves",
        text: "Field notes and photos become a client report and invoice draft a dispatcher reviews and sends in under a minute.",
      },
    ],
    faqs: [
      {
        question: "Does the field app work without a connection?",
        answer:
          "Yes. The crew app is offline-first: work is captured locally and syncs when signal returns, so a job in a basement or a rural route never blocks the paperwork.",
      },
      {
        question: "Can it integrate with our mapping and routing tools?",
        answer:
          "Usually. We've built on Mapbox and similar providers, and we'll audit your current routing setup first so the new tool fits how dispatch actually plans the day.",
      },
      {
        question: "How do crews learn it quickly?",
        answer:
          "We design for the environment they work in — gloves, glare, and one hand — and keep the interface to the few decisions that matter. Most crews are productive after a short session, not a training course.",
      },
      {
        question: "Can it export to our accounting software?",
        answer:
          "Yes. Completed jobs can flow into QuickBooks and other accounting tools as draft invoices, closing the gap between finishing a job and getting paid for it.",
      },
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
