// ==========================================================================
// Studio desk auth — phase 1 password gate.
//
// Deliberately simple: a shared password from ADMIN_PASSWORD, exchanged for
// an HMAC-signed httpOnly session cookie. This is a placeholder for local
// and early testing; before production, swap checkPassword/createSessionToken
// for a real provider (Auth.js or Clerk) behind the same isAdminAuthenticated
// call sites.
//
// The panel lives at a non-guessable path (ADMIN_PATH) on purpose — /admin
// is the first thing every scanner tries.
//
// Protection (phase 1):
//   • Failed login attempts are counted in a sliding 15-minute window.
//   • After 5 failures the desk locks out for 15 minutes.
//   • The session cookie is httpOnly, sameSite=strict, secure in production.
// ==========================================================================

import { cookies, headers } from "next/headers";

export const ADMIN_PATH = "/ulxcodesadmin";
export const ADMIN_COOKIE = "rivet_desk_session";

const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const FAILURE_MAX = 5;
const FAILURE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

const encoder = new TextEncoder();

const failures = new Map<string, { count: number; firstAt: number }>();

function getSecret(): string {
  // Never accept a production session signed with the predictable dev key.
  if (process.env.NODE_ENV === "production" && !process.env.ADMIN_SESSION_SECRET) {
    throw new Error("ADMIN_SESSION_SECRET is required for production admin sessions");
  }
  return process.env.ADMIN_SESSION_SECRET ?? "rivet-desk-dev-secret-change-before-production";
}

function getPassword(): string | null {
  const configured = process.env.ADMIN_PASSWORD;
  if (configured) return configured;
  // Dev-only fallback. Production fails closed so a deploy without
  // ADMIN_PASSWORD set can never be opened with the baked-in default.
  return process.env.NODE_ENV === "production" ? null : "rivet-studio-dev";
}

/** Length-tolerant, constant-time-ish string compare. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function clientKey(): Promise<string> {
  const store = await headers();
  const forwarded = store.get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || store.get("x-real-ip") || "unknown";
  return `desk:${ip}`;
}

function now(): number {
  return Date.now();
}

export async function recordFailure(): Promise<void> {
  const key = await clientKey();
  const entry = failures.get(key);
  const t = now();
  if (!entry || t - entry.firstAt > FAILURE_WINDOW_MS) {
    failures.set(key, { count: 1, firstAt: t });
    return;
  }
  entry.count += 1;
}

export async function clearFailures(): Promise<void> {
  failures.delete(await clientKey());
}

export async function isLockedOut(): Promise<{ locked: boolean; retryAfterMs: number }> {
  const entry = failures.get(await clientKey());
  if (!entry) return { locked: false, retryAfterMs: 0 };
  const t = now();
  if (entry.count < FAILURE_MAX) return { locked: false, retryAfterMs: 0 };
  if (t - entry.firstAt > FAILURE_WINDOW_MS + LOCKOUT_MS) {
    failures.delete(await clientKey());
    return { locked: false, retryAfterMs: 0 };
  }
  const retryAfterMs = entry.firstAt + FAILURE_WINDOW_MS + LOCKOUT_MS - t;
  return { locked: retryAfterMs > 0, retryAfterMs: Math.max(0, retryAfterMs) };
}

/**
 * Read-only studio desk preview for Vercel deployments.
 *
 * The phase-one content store is a JSON file, which is not durable on Vercel,
 * so saving stays disabled there. Pre-launch deployments (NEXT_PUBLIC_SITE_LIVE
 * not "true") and all tagged preview deployments render the desk read-only so
 * the panel can be reviewed on Vercel. Once the site is live, production hides
 * the desk (404) until a durable store + production auth replace the JSON gate.
 * Vercel Deployment Protection is expected to sit in front of these previews.
 */
export function isDeskPreview(): boolean {
  if (!process.env.VERCEL) return false;
  if (process.env.VERCEL_ENV === "preview") return true;
  return process.env.NEXT_PUBLIC_SITE_LIVE !== "true";
}

export function checkPassword(input: string): boolean {
  // JSON-file writes and per-instance lockouts cannot back an admin on Vercel.
  if (process.env.VERCEL || (process.env.NODE_ENV === "production" && !process.env.ADMIN_SESSION_SECRET)) return false;
  const expected = getPassword();
  if (!expected) return false;
  return safeEqual(input, expected);
}

async function hmacHex(data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function createSessionToken(): Promise<string> {
  const expires = Date.now() + SESSION_MAX_AGE_MS;
  const mac = await hmacHex(`rivet-desk-v1|${expires}`);
  return `${mac}.${expires}`;
}

async function isValidSessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const separator = token.lastIndexOf(".");
  if (separator < 1) return false;

  const mac = token.slice(0, separator);
  const expires = Number(token.slice(separator + 1));
  if (!Number.isFinite(expires) || expires < Date.now()) return false;

  const expected = await hmacHex(`rivet-desk-v1|${expires}`);
  return safeEqual(mac, expected);
}

export async function createAdminSession(): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_COOKIE, await createSessionToken(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_MS / 1000,
  });
}

export async function clearAdminSession(): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (process.env.VERCEL || (process.env.NODE_ENV === "production" && !process.env.ADMIN_SESSION_SECRET)) return false;
  const store = await cookies();
  return isValidSessionToken(store.get(ADMIN_COOKIE)?.value);
}
