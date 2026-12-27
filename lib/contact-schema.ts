import { budgetOptions, contactServiceOptions, timelineOptions } from "./build-sheets";

export const contactLimits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  company: { max: 120 },
  currentSite: { max: 300 },
  details: { min: 20, max: 4000 },
} as const;

export type ContactFieldName =
  | "name"
  | "email"
  | "company"
  | "currentSite"
  | "service"
  | "budget"
  | "timeline"
  | "details";

export const contactFieldOrder: ContactFieldName[] = [
  "name",
  "email",
  "company",
  "currentSite",
  "service",
  "budget",
  "timeline",
  "details",
];

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  currentSite: string;
  service: string;
  budget: string;
  timeline: string;
  details: string;
  /** Honeypot — must stay empty. */
  website: string;
};

export type ContactErrors = Partial<Record<ContactFieldName, string>>;

export type ContactValidation = {
  data: ContactPayload;
  errors: ContactErrors;
  valid: boolean;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SITE_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(:\d{1,5})?(\/[^\s]*)?$/i;

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function normalizeContactPayload(input: unknown): ContactPayload {
  const source = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;

  return {
    name: asString(source.name).replace(/\s+/g, " ").trim(),
    email: asString(source.email).trim().toLowerCase(),
    company: asString(source.company).replace(/\s+/g, " ").trim(),
    currentSite: asString(source.currentSite).trim(),
    service: asString(source.service).trim(),
    budget: asString(source.budget).trim(),
    timeline: asString(source.timeline).trim(),
    details: asString(source.details).replace(/\r\n/g, "\n").trim(),
    website: asString(source.website).trim(),
  };
}

export function validateContact(input: unknown): ContactValidation {
  const data = normalizeContactPayload(input);
  const errors: ContactErrors = {};

  if (!data.name) {
    errors.name = "Enter your name so we know who we're replying to.";
  } else if (data.name.length < contactLimits.name.min) {
    errors.name = "Your name needs at least 2 characters.";
  } else if (data.name.length > contactLimits.name.max) {
    errors.name = "Keep your name under 100 characters.";
  }

  if (!data.email) {
    errors.email = "Enter your work email so we can reply.";
  } else if (data.email.length > contactLimits.email.max || !EMAIL_RE.test(data.email)) {
    errors.email = "Enter a valid email address, like you@company.com.";
  }

  if (data.company.length > contactLimits.company.max) {
    errors.company = "Keep the company name under 120 characters.";
  }

  if (data.currentSite) {
    if (data.currentSite.length > contactLimits.currentSite.max) {
      errors.currentSite = "That address is too long — 300 characters max.";
    } else if (!SITE_RE.test(data.currentSite)) {
      errors.currentSite = "Enter an address like yourcompany.com, or leave it blank.";
    }
  }

  if (!contactServiceOptions.some((option) => option.value === data.service)) {
    errors.service = "Choose the service closest to what you need.";
  }

  if (!budgetOptions.some((option) => option.value === data.budget)) {
    errors.budget = "Pick a budget range — a rough guess is fine.";
  }

  if (!timelineOptions.some((option) => option.value === data.timeline)) {
    errors.timeline = "Let us know when you'd like to start.";
  }

  if (!data.details) {
    errors.details = "Tell us what you're building — a short paragraph is plenty.";
  } else if (data.details.length < contactLimits.details.min) {
    errors.details = `Add a little more detail — at least ${contactLimits.details.min} characters about the problem, users, or goal.`;
  } else if (data.details.length > contactLimits.details.max) {
    errors.details = "Keep it under 4,000 characters. If you need more room, email us directly.";
  }

  return { data, errors, valid: Object.keys(errors).length === 0 };
}

export function serviceLabel(value: string): string {
  return contactServiceOptions.find((option) => option.value === value)?.label ?? value;
}

export function budgetLabel(value: string): string {
  return budgetOptions.find((option) => option.value === value)?.label ?? value;
}

export function timelineLabel(value: string): string {
  return timelineOptions.find((option) => option.value === value)?.label ?? value;
}
