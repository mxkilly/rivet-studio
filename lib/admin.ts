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
// ==========================================================================

import { cookies } from "next/headers";

export const ADMIN_PATH = "/desk-7k4m9x";
export const ADMIN_COOKIE = "rivet_desk_session";

const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

const encoder = new TextEncoder();

function getSecret(): string {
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

export function checkPassword(input: string): boolean {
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
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_MS / 1000,
  });
}

export async function clearAdminSession(): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return isValidSessionToken(store.get(ADMIN_COOKIE)?.value);
}