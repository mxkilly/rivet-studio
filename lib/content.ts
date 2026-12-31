// ==========================================================================
// Content store — the single source of truth for admin-editable site copy.
//
// Phase 1 storage is a JSON file at data/content.json (local + self-host).
// The read/write surface here is deliberately thin so the Neon Postgres
// adapter can replace readContent/saveContent without touching callers.
//
// Pages stay statically prerendered: reads go through unstable_cache, and
// saves invalidate the data cache (updateTag) plus regenerate every route
// under the root layout (revalidatePath) so edits appear on the next
// request without turning the site dynamic.
// ==========================================================================

import { promises as fs } from "node:fs";
import path from "node:path";

import { revalidatePath, unstable_cache, updateTag } from "next/cache";

import { buildSheets as defaultBuildSheets, type BuildSheet, type BuildTypeId } from "./build-sheets";
import { plans as defaultPlans, type Plan } from "./pricing";
import { projects as seedProjects, type Project } from "./projects";
import { services as defaultServices } from "./services";
import { studioFacts, siteConfig } from "./site";

export const CONTENT_TAG = "rivet-content";

const CONTENT_FILE = path.join(process.cwd(), "data", "content.json");

export type StudioFact = { value: string; label: string };

export type ContactChannel = {
  type: "email" | "phone" | "whatsapp" | "telegram" | "location" | "address";
  label: string;
  value: string; // displayed value
  href?: string; // click target (mailto:, tel:, https://...)
};

export type SocialLink = {
  platform: string; // twitter, linkedin, instagram, etc.
  handle: string;
  url: string;
};

export type BrandSettings = {
  founderName: string;
  foundedYear: string;
  tagline: string;
  description: string;
  priceRange: string;
};

export type AdminPlan = {
  id: Plan["id"];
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

export type AdminServicePrice = { slug: string; priceFrom: string };
export type AdminSheetPrice = { id: BuildTypeId; price: string; note: string };

export type AdminProject = Project;

export type AdminContent = {
  brand: BrandSettings;
  studioFacts: StudioFact[];
  availability: {
    booking: string;
    slots: string;
    location: string;
    responseTime: string;
  };
  contactChannels: ContactChannel[];
  socials: SocialLink[];
  copy: {
    seniorLine: string;
  };
  plans: AdminPlan[];
  servicePrices: AdminServicePrice[];
  buildSheets: AdminSheetPrice[];
  email: {
    includedTag: string;
    cardText: string;
  };
  projects: AdminProject[];
};

export const DEFAULT_EMAIL_CARD_TEXT =
  "Every client gets their own professional inbox — name@yourbusiness.com — set up, migrated, and kept deliverable. No more personal-address quotes or mail that lands in spam.";

export const DEFAULT_BRAND: BrandSettings = {
  founderName: "Maya & Priya",
  foundedYear: "2017",
  tagline: siteConfig.tagline,
  description: siteConfig.description,
  priceRange: siteConfig.priceRange,
};

export const DEFAULT_CONTACT_CHANNELS: ContactChannel[] = [
  {
    type: "email",
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    type: "phone",
    label: "Phone",
    value: "+1 (555) 014-2290",
    href: "tel:+15550142290",
  },
  {
    type: "whatsapp",
    label: "WhatsApp",
    value: "+1 555 014 2290",
    href: "https://wa.me/15550142290",
  },
  {
    type: "telegram",
    label: "Telegram",
    value: "@rivetstudio",
    href: "https://t.me/rivetstudio",
  },
  {
    type: "location",
    label: "Location",
    value: "Remote-first · Austin, TX",
    href: "https://maps.google.com/?q=Austin+TX",
  },
];

export const DEFAULT_SOCIALS: SocialLink[] = [
  { platform: "Twitter", handle: "@rivetstudio", url: "https://x.com/rivetstudio" },
  { platform: "LinkedIn", handle: "rivet-studio", url: "https://linkedin.com/company/rivet-studio" },
  { platform: "Instagram", handle: "@rivetstudio", url: "https://instagram.com/rivetstudio" },
];

export function defaultContent(): AdminContent {
  return {
    brand: DEFAULT_BRAND,
    studioFacts: studioFacts.map((fact) => ({ value: fact.value, label: fact.label })),
    availability: {
      booking: siteConfig.availability,
      slots: siteConfig.slots,
      location: siteConfig.location,
      responseTime: siteConfig.responseTime,
    },
    contactChannels: [...DEFAULT_CONTACT_CHANNELS],
    socials: [...DEFAULT_SOCIALS],
    copy: {
      seniorLine: "Senior people, start to finish.",
    },
    plans: defaultPlans.map((plan) => ({ ...plan, features: [...plan.features] })),
    servicePrices: defaultServices.map((service) => ({
      slug: service.slug,
      priceFrom: service.priceFrom,
    })),
    buildSheets: defaultBuildSheets.map((sheet) => ({
      id: sheet.id,
      price: sheet.price,
      note: sheet.note,
    })),
    email: {
      includedTag: "Included with every build",
      cardText: DEFAULT_EMAIL_CARD_TEXT,
    },
    // Seeded from the built-in catalog in lib/projects.ts so the studio desk
    // starts with the seven launch case studies; admin edits persist here.
    projects: seedProjects.map((project) => ({ ...project })),
  };
}

/* ---------- Reading ------------------------------------------------------ */

type StoredContent = {
  brand?: unknown;
  studioFacts?: unknown;
  availability?: unknown;
  contactChannels?: unknown;
  socials?: unknown;
  copy?: unknown;
  plans?: unknown;
  servicePrices?: unknown;
  buildSheets?: unknown;
  email?: unknown;
  projects?: unknown;
};

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function pickString(source: unknown, key: string, fallback: string): string {
  if (isObject(source)) {
    const value = (source as Record<string, unknown>)[key];
    if (isString(value)) return value;
  }
  return fallback;
}

function pickBoolean(source: unknown, key: string, fallback: boolean): boolean {
  if (isObject(source)) {
    const value = (source as Record<string, unknown>)[key];
    if (typeof value === "boolean") return value;
  }
  return fallback;
}

function asRecordArray(value: unknown): Record<string, unknown>[] {
  if (!Array.isArray(value)) return [];
  return (value as unknown[]).filter(isObject);
}

function asStringArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return fallback;
  return value.filter(isString);
}

function mergePlans(base: AdminPlan[], stored: unknown): AdminPlan[] {
  if (!Array.isArray(stored)) return base;

  return base.map((plan) => {
    const match = stored.find(
      (item) => isObject(item) && (item as AdminPlan).id === plan.id,
    );
    if (!match) return plan;

    const storedFeatures = asStringArray((match as AdminPlan).features, plan.features);

    return {
      ...plan,
      name: pickString(match, "name", plan.name),
      price: pickString(match, "price", plan.price),
      unit: pickString(match, "unit", plan.unit),
      description: pickString(match, "description", plan.description),
      bestFor: pickString(match, "bestFor", plan.bestFor),
      features: storedFeatures.length > 0 ? storedFeatures : plan.features,
      ctaLabel: pickString(match, "ctaLabel", plan.ctaLabel),
    };
  });
}

function mergeContent(base: AdminContent, stored: StoredContent | null): AdminContent {
  if (!stored) return base;

  const merged: AdminContent = { ...base };

  merged.brand = {
    founderName: pickString(stored.brand, "founderName", base.brand.founderName),
    foundedYear: pickString(stored.brand, "foundedYear", base.brand.foundedYear),
    tagline: pickString(stored.brand, "tagline", base.brand.tagline),
    description: pickString(stored.brand, "description", base.brand.description),
    priceRange: pickString(stored.brand, "priceRange", base.brand.priceRange),
  };

  const storedFacts = asRecordArray(stored.studioFacts);
  if (storedFacts.length === base.studioFacts.length) {
    merged.studioFacts = base.studioFacts.map((fact, index) => {
      const item = storedFacts[index];
      return {
        value: pickString(item, "value", fact.value),
        label: pickString(item, "label", fact.label),
      };
    });
  }

  merged.availability = {
    booking: pickString(stored.availability, "booking", base.availability.booking),
    slots: pickString(stored.availability, "slots", base.availability.slots),
    location: pickString(stored.availability, "location", base.availability.location),
    responseTime: pickString(stored.availability, "responseTime", base.availability.responseTime),
  };

  const storedChannels = asRecordArray(stored.contactChannels);
  if (storedChannels.length > 0) {
    merged.contactChannels = storedChannels.map((c) => ({
      type: pickString(c, "type", "email") as ContactChannel["type"],
      label: pickString(c, "label", "Channel"),
      value: pickString(c, "value", ""),
      href: isString(c.href) ? c.href : undefined,
    }));
  }

  const storedSocials = asRecordArray(stored.socials);
  if (storedSocials.length > 0) {
    merged.socials = storedSocials.map((s) => ({
      platform: pickString(s, "platform", "Social"),
      handle: pickString(s, "handle", ""),
      url: pickString(s, "url", ""),
    }));
  }

  merged.copy = {
    seniorLine: pickString(stored.copy, "seniorLine", base.copy.seniorLine),
  };

  merged.plans = mergePlans(base.plans, stored.plans);

  const storedServicePrices = asRecordArray(stored.servicePrices);
  if (storedServicePrices.length > 0) {
    merged.servicePrices = base.servicePrices.map((item) => {
      const match = storedServicePrices.find((entry) => entry.slug === item.slug);
      return { slug: item.slug, priceFrom: pickString(match, "priceFrom", item.priceFrom) };
    });
  }

  const storedSheets = asRecordArray(stored.buildSheets);
  if (storedSheets.length > 0) {
    merged.buildSheets = base.buildSheets.map((item) => {
      const match = storedSheets.find((entry) => entry.id === item.id);
      return {
        id: item.id,
        price: pickString(match, "price", item.price),
        note: pickString(match, "note", item.note),
      };
    });
  }

  merged.email = {
    includedTag: pickString(stored.email, "includedTag", base.email.includedTag),
    cardText: pickString(stored.email, "cardText", base.email.cardText),
  };

  const storedProjects = asRecordArray(stored.projects);
  // A stored `projects` array is authoritative — including an empty one, so
  // the studio desk can remove every work without the seed resurrecting them.
  if (Array.isArray(stored.projects)) {
    merged.projects = storedProjects.map((p) => ({
      slug: pickString(p, "slug", "untitled"),
      index: pickString(p, "index", ""),
      client: pickString(p, "client", ""),
      sector: pickString(p, "sector", ""),
      year: pickString(p, "year", ""),
      timeline: pickString(p, "timeline", ""),
      featured: pickBoolean(p, "featured", false),
      categories: asStringArray(p.categories as unknown[], ["web-apps"]),
      categoryLabels: asStringArray(p.categoryLabels as unknown[], ["Work"]),
      title: pickString(p, "title", ""),
      metaTitle: pickString(p, "metaTitle", pickString(p, "title", "")),
      summary: pickString(p, "summary", ""),
      services: asStringArray(p.services as unknown[], []),
      stack: asStringArray(p.stack as unknown[], []),
      metrics: asRecordArray(p.metrics).map((m) => ({
        value: pickString(m, "value", ""),
        label: pickString(m, "label", ""),
      })),
      challenge: pickString(p, "challenge", ""),
      approach: asRecordArray(p.approach).map((a) => ({
        title: pickString(a, "title", ""),
        text: pickString(a, "text", ""),
      })),
      built: asStringArray(p.built as unknown[], []),
      quote: {
        text: pickString(p.quote, "text", ""),
        name: pickString(p.quote, "name", ""),
        role: pickString(p.quote, "role", ""),
        initials: pickString(p.quote, "initials", ""),
      },
      artifactAlt: pickString(p, "artifactAlt", ""),
    }));
  }

  return merged;
}

async function readContent(): Promise<AdminContent> {
  let stored: StoredContent | null = null;
  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (parsed && isObject(parsed)) {
      stored = parsed as StoredContent;
    }
  } catch {
    // No store file yet (or unreadable) — defaults apply.
  }
  return mergeContent(defaultContent(), stored);
}

/**
 * Cached content read. Pages and shared components call this during render;
 * the data cache is invalidated on save (see saveContent).
 */
export const getContent = unstable_cache(readContent, ["rivet-content"], {
  tags: [CONTENT_TAG],
  revalidate: 3600,
});

/* ---------- Writing ------------------------------------------------------ */

export type SaveResult = { ok: true } | { ok: false; error: string };

export async function saveContent(doc: AdminContent): Promise<SaveResult> {
  if (process.env.VERCEL) {
    return { ok: false, error: "The admin content store is unavailable on Vercel without a database." };
  }
  try {
    await fs.mkdir(path.dirname(CONTENT_FILE), { recursive: true });
    await fs.writeFile(CONTENT_FILE, `${JSON.stringify(doc, null, 2)}\n`, "utf8");
  } catch {
    return {
      ok: false,
      error:
        "Couldn't write data/content.json — the filesystem is read-only in this environment. Saves work locally; the Neon Postgres adapter replaces this store in the next phase.",
    };
  }

  updateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
  return { ok: true };
}

/* ---------- View helpers -------------------------------------------------- */

/** slug → priceFrom map consumed by ServiceAccordion. */
export function servicePriceMap(content: AdminContent): Record<string, string> {
  return Object.fromEntries(content.servicePrices.map((item) => [item.slug, item.priceFrom]));
}

/** Static estimator sheets with admin price/note overrides merged in, for BuildSheet. */
export function getBuildSheets(content: AdminContent): BuildSheet[] {
  return defaultBuildSheets.map((sheet) => {
    const override = content.buildSheets.find((item) => item.id === sheet.id);
    return override ? { ...sheet, price: override.price, note: override.note } : sheet;
  });
}

/**
 * Admin-managed works. The built-in catalog in lib/projects.ts seeds the
 * store on first read; every add, edit, delete, and featured toggle in the
 * studio desk lands here and is what the public /work pages render.
 */
export function getWorks(content: AdminContent): Project[] {
  return content.projects;
}

export function getFeaturedWorks(content: AdminContent): Project[] {
  return content.projects.filter((project) => project.featured);
}

export function getWork(content: AdminContent, slug: string): Project | undefined {
  return content.projects.find((project) => project.slug === slug);
}
