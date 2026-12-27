// ==========================================================================
// Content store — the single source of truth for admin-editable site copy.
//
// Phase 1 storage is a JSON file at data/content.json (local + self-host).
// The read/write surface here is deliberately thin so the Neon Postgres
// adapter can replace readContent/saveContent without touching callers.
//
// Pages stay statically prerendered: reads go through unstable_cache, and
// saves invalidate the data cache (updateTag) plus regenerate every
// route under the root layout (revalidatePath) so edits appear on the next
// request without turning the site dynamic.
// ==========================================================================

import { promises as fs } from "node:fs";
import path from "node:path";

import { revalidatePath, unstable_cache, updateTag } from "next/cache";

import { buildSheets as defaultBuildSheets, type BuildSheet, type BuildTypeId } from "./build-sheets";
import { plans as defaultPlans, type Plan } from "./pricing";
import { services as defaultServices } from "./services";
import { siteConfig, studioFacts } from "./site";

export const CONTENT_TAG = "rivet-content";

const CONTENT_FILE = path.join(process.cwd(), "data", "content.json");

export type StudioFact = { value: string; label: string };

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

export type AdminContent = {
  studioFacts: StudioFact[];
  availability: {
    booking: string;
    slots: string;
    location: string;
    responseTime: string;
  };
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
};

export const DEFAULT_EMAIL_CARD_TEXT =
  "Every client gets their own professional inbox — name@yourbusiness.com — set up, migrated, and kept deliverable. No more personal-address quotes or mail that lands in spam.";

export function defaultContent(): AdminContent {
  return {
    studioFacts: studioFacts.map((fact) => ({ value: fact.value, label: fact.label })),
    availability: {
      booking: siteConfig.availability,
      slots: siteConfig.slots,
      location: siteConfig.location,
      responseTime: siteConfig.responseTime,
    },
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
  };
}

/* ---------- Reading ------------------------------------------------------ */

type StoredContent = {
  studioFacts?: unknown;
  availability?: unknown;
  copy?: unknown;
  plans?: unknown;
  servicePrices?: unknown;
  buildSheets?: unknown;
  email?: unknown;
};

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function pickString(source: unknown, key: string, fallback: string): string {
  if (source && typeof source === "object") {
    const value = (source as Record<string, unknown>)[key];
    if (isString(value)) return value;
  }
  return fallback;
}

/** Narrows unknown JSON to an array of record entries (never throws). */
function asRecordArray(value: unknown): Record<string, unknown>[] {
  if (!Array.isArray(value)) return [];
  return (value as unknown[]).filter(
    (entry): entry is Record<string, unknown> => typeof entry === "object" && entry !== null,
  );
}

function mergePlans(base: AdminPlan[], stored: unknown): AdminPlan[] {
  if (!Array.isArray(stored)) return base;

  return base.map((plan) => {
    const match = stored.find(
      (item) => item && typeof item === "object" && (item as AdminPlan).id === plan.id,
    );
    if (!match) return plan;

    const storedFeatures = (match as AdminPlan).features;
    const features = Array.isArray(storedFeatures)
      ? storedFeatures.filter(isString)
      : plan.features;

    return {
      ...plan,
      name: pickString(match, "name", plan.name),
      price: pickString(match, "price", plan.price),
      unit: pickString(match, "unit", plan.unit),
      description: pickString(match, "description", plan.description),
      bestFor: pickString(match, "bestFor", plan.bestFor),
      features: features.length > 0 ? features : plan.features,
      ctaLabel: pickString(match, "ctaLabel", plan.ctaLabel),
    };
  });
}

function mergeContent(base: AdminContent, stored: StoredContent | null): AdminContent {
  if (!stored) return base;

  const merged: AdminContent = { ...base };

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

  return merged;
}

async function readContent(): Promise<AdminContent> {
  let stored: StoredContent | null = null;
  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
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