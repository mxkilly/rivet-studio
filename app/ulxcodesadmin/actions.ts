"use server";

// ==========================================================================
// Studio desk server actions — login/logout and per-section content saves.
// Every save re-reads the current store, patches one section, writes it back,
// and invalidates the caches so the public site picks the change up on the
// next request.
// ==========================================================================

import { redirect } from "next/navigation";

import {
  ADMIN_PATH,
  clearFailures,
  checkPassword,
  clearAdminSession,
  createAdminSession,
  isAdminAuthenticated,
  isDeskPreview,
  isLockedOut,
  recordFailure,
} from "@/lib/admin";
import { getContent, saveContent, type AdminContent } from "@/lib/content";

async function requireAdmin(): Promise<void> {
  if (isDeskPreview()) {
    redirect(`${ADMIN_PATH}?readonly=1`);
  }
  if (!(await isAdminAuthenticated())) {
    redirect(`${ADMIN_PATH}?error=1`);
  }
}

async function saveSection(patch: (current: AdminContent) => AdminContent): Promise<void> {
  await requireAdmin();
  const current = await getContent();
  const result = await saveContent(patch(current));
  redirect(result.ok ? `${ADMIN_PATH}?saved=1` : `${ADMIN_PATH}?saved=error`);
}

function str(formData: FormData, key: string, fallback: string): string {
  const value = formData.get(key);
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

function lines(formData: FormData, key: string, fallback: string[]): string[] {
  const raw = formData.get(key);
  if (typeof raw !== "string") return fallback;
  const parsed = raw
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  return parsed.length > 0 ? parsed : fallback;
}

function optionalLink(formData: FormData, key: string, fallback: string, allowed: string[]): string {
  const value = formData.get(key);
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  if (!trimmed) return "";
  try {
    const url = new URL(trimmed);
    return allowed.includes(url.protocol) ? trimmed : fallback;
  } catch {
    return fallback;
  }
}

/* ---------- Session ------------------------------------------------------ */

export async function loginAction(formData: FormData): Promise<void> {
  if (isDeskPreview()) {
    redirect(`${ADMIN_PATH}?readonly=1`);
  }
  const lockout = await isLockedOut();
  if (lockout.locked) {
    redirect(`${ADMIN_PATH}?locked=1&retry=${lockout.retryAfterMs}`);
  }

  const password = formData.get("password");
  if (typeof password !== "string" || !checkPassword(password)) {
    await recordFailure();
    redirect(`${ADMIN_PATH}?error=1`);
  }

  await clearFailures();
  await createAdminSession();
  redirect(ADMIN_PATH);
}

export async function logoutAction(): Promise<void> {
  if (isDeskPreview()) {
    redirect(ADMIN_PATH);
  }
  await clearAdminSession();
  redirect(ADMIN_PATH);
}

/* ---------- Content sections --------------------------------------------- */

export async function saveBrandAction(formData: FormData): Promise<void> {
  await saveSection((current) => ({
    ...current,
    brand: {
      founderName: str(formData, "brand-founder-name", current.brand.founderName),
      foundedYear: str(formData, "brand-founded-year", current.brand.foundedYear),
      tagline: str(formData, "brand-tagline", current.brand.tagline),
      description: str(formData, "brand-description", current.brand.description),
      priceRange: str(formData, "brand-price-range", current.brand.priceRange),
    },
  }));
}

export async function saveFactsAction(formData: FormData): Promise<void> {
  await saveSection((current) => ({
    ...current,
    studioFacts: current.studioFacts.map((fact, index) => ({
      value: str(formData, `facts-${index}-value`, fact.value),
      label: str(formData, `facts-${index}-label`, fact.label),
    })),
  }));
}

export async function saveAvailabilityAction(formData: FormData): Promise<void> {
  await saveSection((current) => ({
    ...current,
    availability: {
      booking: str(formData, "booking", current.availability.booking),
      slots: str(formData, "slots", current.availability.slots),
      location: str(formData, "location", current.availability.location),
      responseTime: str(formData, "response-time", current.availability.responseTime),
    },
  }));
}

export async function saveContactChannelsAction(formData: FormData): Promise<void> {
  await saveSection((current) => ({
    ...current,
    contactChannels: current.contactChannels.map((channel, index) => ({
      type: channel.type,
      label: str(formData, `channels-${index}-label`, channel.label),
      value: str(formData, `channels-${index}-value`, channel.value),
      href: optionalLink(formData, `channels-${index}-href`, channel.href ?? "", [
        "mailto:", "tel:", "https:",
      ]),
    })),
  }));
}

export async function saveSocialsAction(formData: FormData): Promise<void> {
  await saveSection((current) => ({
    ...current,
    socials: current.socials.map((social, index) => ({
      platform: str(formData, `socials-${index}-platform`, social.platform),
      handle: str(formData, `socials-${index}-handle`, social.handle),
      url: optionalLink(formData, `socials-${index}-url`, social.url, ["https:"]),
    })),
  }));
}

export async function saveCopyAction(formData: FormData): Promise<void> {
  await saveSection((current) => ({
    ...current,
    copy: {
      seniorLine: str(formData, "senior-line", current.copy.seniorLine),
    },
  }));
}

export async function savePlansAction(formData: FormData): Promise<void> {
  await saveSection((current) => ({
    ...current,
    plans: current.plans.map((plan) => ({
      ...plan,
      name: str(formData, `${plan.id}-name`, plan.name),
      price: str(formData, `${plan.id}-price`, plan.price),
      unit: str(formData, `${plan.id}-unit`, plan.unit),
      description: str(formData, `${plan.id}-description`, plan.description),
      bestFor: str(formData, `${plan.id}-best-for`, plan.bestFor),
      features: lines(formData, `${plan.id}-features`, plan.features),
      ctaLabel: str(formData, `${plan.id}-cta`, plan.ctaLabel),
    })),
  }));
}

export async function saveEmailAction(formData: FormData): Promise<void> {
  await saveSection((current) => ({
    ...current,
    email: {
      includedTag: str(formData, "email-tag", current.email.includedTag),
      cardText: str(formData, "email-text", current.email.cardText),
    },
  }));
}

export async function saveServicePricesAction(formData: FormData): Promise<void> {
  await saveSection((current) => ({
    ...current,
    servicePrices: current.servicePrices.map((item, index) => ({
      slug: item.slug,
      priceFrom: str(formData, `service-${index}-price`, item.priceFrom),
    })),
  }));
}

export async function saveBuildSheetsAction(formData: FormData): Promise<void> {
  await saveSection((current) => ({
    ...current,
    buildSheets: current.buildSheets.map((item, index) => ({
      id: item.id,
      price: str(formData, `sheet-${index}-price`, item.price),
      note: str(formData, `sheet-${index}-note`, item.note),
    })),
  }));
}

export async function saveProjectsAction(formData: FormData): Promise<void> {
  await saveSection((current) => {
    const raw = str(formData, "projects", JSON.stringify(current.projects));
    let parsed: AdminContent["projects"] = current.projects;
    try {
      parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) parsed = current.projects;
    } catch {
      parsed = current.projects;
    }
    return { ...current, projects: parsed };
  });
}

export async function toggleProjectFeaturedAction(formData: FormData): Promise<void> {
  await saveSection((current) => {
    const slug = str(formData, "slug", "");
    if (!slug) return current;
    return {
      ...current,
      projects: current.projects.map((p) =>
        p.slug === slug ? { ...p, featured: !p.featured } : p,
      ),
    };
  });
}

export async function deleteProjectAction(formData: FormData): Promise<void> {
  await saveSection((current) => {
    const slug = str(formData, "slug", "");
    if (!slug) return current;
    return {
      ...current,
      projects: current.projects.filter((p) => p.slug !== slug),
    };
  });
}
