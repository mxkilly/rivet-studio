import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import {
  budgetLabel,
  serviceLabel,
  timelineLabel,
  validateContact,
  type ContactPayload,
} from "@/lib/contact-schema";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type DeliveryMode = "demo" | "resend" | "webhook" | "saved";

type StoredInquiry = {
  id: string;
  receivedAt: string;
  inquiry: Omit<ContactPayload, "website">;
  delivery: DeliveryMode;
};

const MAX_BODY_BYTES = 24_000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 6;

const globalStore = globalThis as typeof globalThis & {
  __rivetRateLimit?: Map<string, number[]>;
  __rivetWriteQueue?: Promise<void>;
};

const rateLimitStore = (globalStore.__rivetRateLimit ??= new Map<string, number[]>());

function jsonResponse(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

function makeReference() {
  const now = new Date();
  const stamp = [
    String(now.getUTCFullYear()).slice(2),
    String(now.getUTCMonth() + 1).padStart(2, "0"),
    String(now.getUTCDate()).padStart(2, "0"),
  ].join("");
  const suffix = randomBytes(2).toString("hex").toUpperCase();
  return `RV-${stamp}-${suffix}`;
}

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (rateLimitStore.get(key) ?? []).filter((stamp) => now - stamp < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(key, recent);
    return true;
  }

  recent.push(now);
  rateLimitStore.set(key, recent);

  if (rateLimitStore.size > 500) {
    for (const [entryKey, stamps] of rateLimitStore) {
      if (stamps.every((stamp) => now - stamp >= RATE_LIMIT_WINDOW_MS)) {
        rateLimitStore.delete(entryKey);
      }
    }
  }

  return false;
}

function inquiryFile() {
  return path.join(process.cwd(), ".data", "inquiries.json");
}

/**
 * Local and self-hosted development log only. Serverless temp files are
 * ephemeral and must never be presented as durable inquiry storage.
 */
async function resolveInquiryFile() {
  const file = inquiryFile();
  try {
    await mkdir(path.dirname(file), { recursive: true });
    return file;
  } catch {
    return path.join(os.tmpdir(), "rivet-inquiries.json");
  }
}

async function saveInquiry(record: StoredInquiry) {
  const task = (globalStore.__rivetWriteQueue ?? Promise.resolve()).then(async () => {
    const file = await resolveInquiryFile();
    let existing: StoredInquiry[] = [];
    try {
      const raw = await readFile(file, "utf8");
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed as StoredInquiry[];
    } catch {
      // First inquiry, or an unreadable log — start a fresh list rather than lose this brief.
    }

    existing.push(record);
    await writeFile(file, `${JSON.stringify(existing, null, 2)}\n`, "utf8");
  });

  globalStore.__rivetWriteQueue = task.catch(() => undefined);
  await task;
}

function briefText(id: string, receivedAt: string, inquiry: StoredInquiry["inquiry"]) {
  const lines = [
    `New project brief — ${id}`,
    "",
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Company: ${inquiry.company || "—"}`,
    `Current website: ${inquiry.currentSite || "—"}`,
    `Service: ${serviceLabel(inquiry.service)}`,
    `Budget: ${budgetLabel(inquiry.budget)}`,
    `Timeline: ${timelineLabel(inquiry.timeline)}`,
    "",
    "Project details:",
    inquiry.details,
    "",
    "—",
    `Submitted ${receivedAt}`,
    `Reference ${id} · ${siteConfig.name}`,
  ];
  return lines.join("\n");
}

async function deliverViaResend(id: string, receivedAt: string, inquiry: StoredInquiry["inquiry"]) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || `${siteConfig.name} <onboarding@resend.dev>`;

  if (!apiKey || !to) return false;

  const recipients = to
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  if (recipients.length === 0) return false;

  const subject = `[${id}] ${inquiry.name}${inquiry.company ? ` · ${inquiry.company}` : ""} — ${serviceLabel(inquiry.service)}`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: recipients,
        reply_to: inquiry.email,
        subject,
        text: briefText(id, receivedAt, inquiry),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error(`[contact] Resend delivery failed (${response.status}): ${detail.slice(0, 400)}`);
      return false;
    }

    return true;
  } catch (error) {
    console.error("[contact] Resend delivery error:", error);
    return false;
  }
}

async function deliverViaWebhook(id: string, receivedAt: string, inquiry: StoredInquiry["inquiry"]) {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return false;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        event: "contact.inquiry",
        id,
        receivedAt,
        inquiry,
        text: briefText(id, receivedAt, inquiry),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error(`[contact] Webhook delivery failed (${response.status})`);
      return false;
    }

    return true;
  } catch (error) {
    console.error("[contact] Webhook delivery error:", error);
    return false;
  }
}

async function deliver(id: string, receivedAt: string, inquiry: StoredInquiry["inquiry"]): Promise<DeliveryMode> {
  const configured =
    Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) || Boolean(process.env.CONTACT_WEBHOOK_URL);

  if (!configured) return "demo";

  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
    const delivered = await deliverViaResend(id, receivedAt, inquiry);
    if (delivered) return "resend";
  }

  if (process.env.CONTACT_WEBHOOK_URL) {
    const delivered = await deliverViaWebhook(id, receivedAt, inquiry);
    if (delivered) return "webhook";
  }

  return "saved";
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse({ ok: false, message: "Send the brief as JSON." }, 415);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, message: "That brief is too large to send through the form." }, 413);
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, message: "That brief is too large to send through the form." }, 413);
    }
    raw = JSON.parse(text);
  } catch {
    return jsonResponse({ ok: false, message: "We couldn't read that request. Please try again." }, 400);
  }

  const { data, errors, valid } = validateContact(raw);

  // Honeypot: bots that fill the hidden "website" field get a quiet success and nothing is stored.
  if (data.website) {
    return jsonResponse({ ok: true, id: makeReference(), mode: "demo" });
  }

  if (!valid) {
    return jsonResponse(
      {
        ok: false,
        errors,
        message: "Check the highlighted fields before sending.",
      },
      422,
    );
  }

  // Vercel functions have no durable local filesystem. Do not accept a brief
  // without a delivery destination or claim a failed delivery was "saved".
  if (process.env.VERCEL && !(
    (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) ||
    process.env.CONTACT_WEBHOOK_URL
  )) {
    return jsonResponse({
      ok: false,
      message: "The contact form is not connected yet. Please try again after the preview is configured.",
    }, 503);
  }

  const key = clientKey(request);
  if (isRateLimited(key)) {
    return jsonResponse(
      {
        ok: false,
        message: `Too many briefs from this connection. Please wait a few minutes, or email ${siteConfig.email}.`,
      },
      429,
    );
  }

  const id = makeReference();
  const receivedAt = new Date().toISOString();
  const { website: _website, ...inquiry } = data;
  void _website;

  const mode = await deliver(id, receivedAt, inquiry);

  if (process.env.VERCEL) {
    if (mode !== "resend" && mode !== "webhook") {
      return jsonResponse({
        ok: false,
        message: "The contact service could not confirm delivery. Please try again later.",
      }, 503);
    }
  } else {
    // Keep the development log for local QA. Never imply this file survives a
    // serverless restart or that it backs production submissions.
    try {
      await saveInquiry({ id, receivedAt, inquiry, delivery: mode });
    } catch (error) {
      console.error("[contact] Could not write local inquiry log:", error);
      if (mode === "demo" || mode === "saved") {
        return jsonResponse({ ok: false, message: "The brief could not be saved. Please try again." }, 503);
      }
    }
  }

  return jsonResponse({ ok: true, id, mode });
}

export async function GET() {
  return jsonResponse({ ok: false, message: "Use POST to send a project brief." }, 405);
}
