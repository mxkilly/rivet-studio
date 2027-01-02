/**
 * Rivet Studio — visual + interaction + accessibility QA.
 *
 * Usage:
 *   npm run build
 *   node scripts/qa.mjs            (starts `next start` on port 4317 automatically)
 *   QA_BASE_URL=http://localhost:3000 node scripts/qa.mjs   (test an already-running server)
 *   QA_ROUTES=home,case-campaign,not-found QA_VIEWPORTS=desktop node scripts/qa.mjs
 *   QA_SWEEP_ONLY=1 QA_ROUTES=home QA_VIEWPORTS=desktop node scripts/qa.mjs
 *
 * Outputs screenshots and report.json to qa-artifacts/ (gitignored).
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "qa-artifacts");
const shotsDir = path.join(outDir, "screens");
const PORT = Number(process.env.QA_PORT ?? 4317);
const externalBase = process.env.QA_BASE_URL;
const baseURL = (externalBase ?? `http://127.0.0.1:${PORT}`).replace(/\/$/, "");

mkdirSync(shotsDir, { recursive: true });

const failures = [];
const warnings = [];
const passes = [];
let checks = 0;

function fail(scope, message, detail) {
  checks += 1;
  failures.push({ scope, message, ...(detail ? { detail } : {}) });
  console.log(`  ✗ [${scope}] ${message}${detail ? ` — ${detail}` : ""}`);
}
function warn(scope, message, detail) {
  warnings.push({ scope, message, ...(detail ? { detail } : {}) });
  console.log(`  ! [${scope}] ${message}${detail ? ` — ${detail}` : ""}`);
}
function pass(scope, message) {
  checks += 1;
  passes.push({ scope, message });
  console.log(`  ✓ [${scope}] ${message}`);
}
function assert(condition, scope, message, detail) {
  if (condition) pass(scope, message);
  else fail(scope, message, detail);
}

function findChromium() {
  const defaultPath = chromium.executablePath();
  if (defaultPath && existsSync(defaultPath)) return undefined;
  const cache = path.join(os.homedir(), "AppData", "Local", "ms-playwright");
  if (!existsSync(cache)) return undefined;
  const dirs = readdirSync(cache)
    .filter((name) => /^chromium-\d+$/.test(name))
    .sort()
    .reverse();
  for (const dir of dirs) {
    const candidate = path.join(cache, dir, "chrome-win64", "chrome.exe");
    if (existsSync(candidate)) return candidate;
  }
  const macCache = path.join(os.homedir(), "Library", "Caches", "ms-playwright");
  if (existsSync(macCache)) {
    for (const dir of readdirSync(macCache).filter((n) => /^chromium-\d+$/.test(n)).sort().reverse()) {
      for (const sub of ["chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing", "chrome-mac/Chromium.app/Contents/MacOS/Chromium"]) {
        const candidate = path.join(macCache, dir, sub);
        if (existsSync(candidate)) return candidate;
      }
    }
  }
  return undefined;
}

async function waitForServer(url, timeoutMs = 90_000) {
  const started = Date.now();
  let lastError = "no response";
  while (Date.now() - started < timeoutMs) {
    try {
      const response = await fetch(url, { redirect: "manual" });
      if (response.status < 500) return;
      lastError = `HTTP ${response.status}`;
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
    await new Promise((resolve) => setTimeout(resolve, 700));
  }
  throw new Error(`Server at ${url} did not become ready: ${lastError}`);
}

function serverEnv(extra = {}) {
  return {
    ...process.env,
    NODE_ENV: "production",
    // Force honest demo mode for QA so no real email is ever sent.
    RESEND_API_KEY: "",
    CONTACT_TO_EMAIL: "",
    CONTACT_FROM_EMAIL: "",
    CONTACT_WEBHOOK_URL: "",
    // Deterministic local credentials so the studio desk can be exercised.
    ADMIN_PASSWORD: "qa-desk-password",
    ADMIN_SESSION_SECRET: "qa-desk-session-secret-not-for-production-use",
    ...extra,
  };
}

async function startNextServer(port, extraEnv = {}) {
  if (!existsSync(path.join(root, ".next", "BUILD_ID"))) {
    throw new Error("No production build found. Run `npm run build` before `node scripts/qa.mjs`.");
  }
  const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");
  const proc = spawn(process.execPath, [nextBin, "start", "-p", String(port), "-H", "127.0.0.1"], {
    cwd: root,
    stdio: ["ignore", "pipe", "pipe"],
    env: serverEnv(extraEnv),
  });
  let logs = "";
  proc.stdout.on("data", (chunk) => (logs += chunk.toString()));
  proc.stderr.on("data", (chunk) => (logs += chunk.toString()));
  try {
    await waitForServer(`http://127.0.0.1:${port}/`);
  } catch (error) {
    console.error(logs);
    proc.kill();
    throw error;
  }
  return proc;
}

let serverProcess = null;
async function ensureServer() {
  if (externalBase) {
    await waitForServer(`${baseURL}/`);
    return;
  }
  serverProcess = await startNextServer(PORT);
}

const routes = [
  { name: "home", path: "/", status: 200 },
  { name: "services", path: "/services", status: 200 },
  { name: "work", path: "/work", status: 200 },
  { name: "industries", path: "/industries", status: 200 },
  { name: "industry-healthcare", path: "/industries/healthcare", status: 200 },
  { name: "industry-fintech", path: "/industries/fintech", status: 200 },
  { name: "industry-ecommerce", path: "/industries/ecommerce", status: 200 },
  { name: "industry-field-ops", path: "/industries/field-ops", status: 200 },
  { name: "process", path: "/process", status: 200 },
  { name: "pricing", path: "/pricing", status: 200 },
  { name: "contact", path: "/contact", status: 200 },
  { name: "privacy", path: "/privacy", status: 200 },
  { name: "terms", path: "/terms", status: 200 },
  { name: "case-harbor", path: "/work/harbor-health", status: 200 },
  { name: "case-ledgerly", path: "/work/ledgerly", status: 200 },
  { name: "case-cedar", path: "/work/cedar-and-stone", status: 200 },
  { name: "case-northline", path: "/work/northline-ops", status: 200 },
  { name: "case-campaign", path: "/work/campaign-portfolio", status: 200 },
  { name: "case-fresh", path: "/work/fresh-market", status: 200 },
  { name: "case-district", path: "/work/district-hub", status: 200 },
  { name: "not-found", path: "/this-page-does-not-exist", status: 404 },
];

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
  { name: "narrow", width: 360, height: 800 },
];
const selectedRoutes = process.env.QA_ROUTES?.split(",").map((name) => name.trim()).filter(Boolean);
const selectedViewports = process.env.QA_VIEWPORTS?.split(",").map((name) => name.trim()).filter(Boolean);
if (selectedRoutes) {
  const unknown = selectedRoutes.filter((name) => !routes.some((route) => route.name === name));
  if (unknown.length) throw new Error(`Unknown QA route(s): ${unknown.join(", ")}`);
  routes.splice(0, routes.length, ...routes.filter((route) => selectedRoutes.includes(route.name)));
}
if (selectedViewports) {
  const unknown = selectedViewports.filter((name) => !viewports.some((viewport) => viewport.name === name));
  if (unknown.length) throw new Error(`Unknown QA viewport(s): ${unknown.join(", ")}`);
  viewports.splice(0, viewports.length, ...viewports.filter((viewport) => selectedViewports.includes(viewport.name)));
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const step = Math.max(240, Math.round(window.innerHeight * 0.72));
    for (let i = 0; i < 80; i += 1) {
      const next = (i + 1) * step;
      window.scrollTo(0, next);
      await sleep(55);
      if (next >= document.documentElement.scrollHeight) break;
    }
    await sleep(140);
    window.scrollTo(0, 0);
    await sleep(160);
  });
  await page.waitForTimeout(620);
}

async function overflowReport(page) {
  return page.evaluate(() => {
    const vw = window.innerWidth;
    const offenders = [];
    const selectorFor = (el) => {
      const tag = el.tagName.toLowerCase();
      const cls = typeof el.className === "string" && el.className.trim()
        ? "." + el.className.trim().split(/\s+/).slice(0, 3).join(".")
        : "";
      return `${tag}${cls}`;
    };
    const clippedByAncestor = (el) => {
      let parent = el.parentElement;
      while (parent && parent !== document.documentElement) {
        const cs = getComputedStyle(parent);
        const rect = parent.getBoundingClientRect();
        const clipsX = ["hidden", "clip", "auto", "scroll"].includes(cs.overflowX);
        if (clipsX && rect.left >= -1 && rect.right <= vw + 1) return true;
        parent = parent.parentElement;
      }
      return false;
    };
    for (const el of document.querySelectorAll("body *")) {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0") continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) continue;
      if (rect.right <= vw + 1 && rect.left >= -1) continue;
      if (el.closest(".skip-link, .sr-only, .contact-form__hp, dialog, .cap-ticker")) continue;
      if (clippedByAncestor(el)) continue;
      // Ignore inline runs that wrap inside a block (rects from line boxes can be wide).
      if (el.tagName === "SPAN" || el.tagName === "A" || el.tagName === "STRONG" || el.tagName === "EM") {
        const block = el.closest("p, li, h1, h2, h3, h4, div, figcaption, dd, dt, td, th, blockquote");
        if (block) {
          const br = block.getBoundingClientRect();
          if (br.right <= vw + 1 && br.left >= -1) continue;
        }
      }
      offenders.push(`${selectorFor(el)} [${Math.round(rect.left)}..${Math.round(rect.right)} of ${vw}]`);
    }
    return {
      docOverflow: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - vw,
      offenders: offenders.slice(0, 8),
    };
  });
}

async function artifactReport(page) {
  return page.evaluate(() => {
    const results = [];
    for (const canvas of document.querySelectorAll(".artifact-canvas")) {
      const artifact = canvas.querySelector(".artifact");
      if (!artifact) {
        results.push({ ok: false, reason: "missing .artifact" });
        continue;
      }
      const canvasRect = canvas.getBoundingClientRect();
      const artRect = artifact.getBoundingClientRect();
      const ratio = artRect.height / Math.max(1, artRect.width);
      const mock = artifact.querySelector(".mock");
      const issues = [];
      if (Math.abs(ratio - 0.625) > 0.02) issues.push(`aspect ratio ${ratio.toFixed(3)} (want 0.625)`);
      if (Math.abs(artRect.width - canvasRect.width) > 2) issues.push(`width mismatch canvas ${canvasRect.width.toFixed(0)} vs artifact ${artRect.width.toFixed(0)}`);
      if (artRect.height < 80) issues.push(`artifact too small: ${artRect.height.toFixed(0)}px`);
      if (mock) {
        if (mock.scrollWidth > mock.clientWidth + 2) issues.push(`mock scrollWidth ${mock.scrollWidth} > clientWidth ${mock.clientWidth}`);
        if (mock.scrollHeight > mock.clientHeight + 2) issues.push(`mock scrollHeight ${mock.scrollHeight} > clientHeight ${mock.clientHeight}`);
      }
      const chrome = artifact.querySelector(".artifact__chrome");
      const body = artifact.querySelector(".artifact__body");
      if (chrome && body) {
        const bodyRect = body.getBoundingClientRect();
        if (bodyRect.height < 20) issues.push("artifact body collapsed");
      }
      results.push({
        ok: issues.length === 0,
        ...(issues.length ? { reason: issues.join("; ") } : {}),
      });
    }
    return results;
  });
}

async function runAxe(page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze();
  return results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    help: violation.help,
    nodes: violation.nodes.map((node) => ({
      target: node.target.join(" "),
      html: node.html.slice(0, 180),
      summary: (node.failureSummary ?? "").replace(/\s+/g, " ").slice(0, 240),
    })),
    nodeCount: violation.nodes.length,
  }));
}

async function sweep(browser) {
  console.log("\n== Page sweep: screenshots, console, headings, overflow, artifacts, axe ==");
  const axeTargets = new Set(routes.map((route) => route.name));

  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
      reducedMotion: "no-preference",
    });
    const page = await context.newPage();

    for (const route of routes) {
      const scope = `${route.name}@${viewport.width}`;
      const consoleErrors = [];
      const pageErrors = [];
      const failedRequests = [];
      const onConsole = (msg) => {
        if (msg.type() !== "error") return;
        const text = msg.text();
        // A 404 route legitimately logs its own document response failure.
        if (route.status === 404 && /Failed to load resource.*404/.test(text)) return;
        consoleErrors.push(text);
      };
      const onPageError = (error) => pageErrors.push(error.message);
      const onRequestFailed = (request) => {
        const failure = request.failure();
        const errorText = failure?.errorText ?? "failed";
        // Aborted Next.js Link prefetches (_rsc) are normal browser noise.
        if (errorText === "net::ERR_ABORTED" && request.url().includes("_rsc=")) return;
        if (request.resourceType() === "document" && route.status === 404) return;
        failedRequests.push(`${request.method()} ${request.url()} — ${errorText}`);
      };
      page.on("console", onConsole);
      page.on("pageerror", onPageError);
      page.on("requestfailed", onRequestFailed);

      let response;
      try {
        response = await page.goto(`${baseURL}${route.path}`, { waitUntil: "networkidle", timeout: 45_000 });
      } catch (error) {
        fail(scope, "navigation failed", error instanceof Error ? error.message : String(error));
        page.off("console", onConsole);
        page.off("pageerror", onPageError);
        page.off("requestfailed", onRequestFailed);
        continue;
      }

      const status = response?.status() ?? 0;
      assert(status === route.status, scope, `HTTP ${route.status}`, `got ${status}`);

      await page.evaluate(() => document.fonts.ready);
      await autoScroll(page);

      // Screenshot (artifact only — a capture timeout must never abort the assertion suite)
      const shotPath = path.join(shotsDir, `${route.name}-${viewport.width}.png`);
      try {
        await page.screenshot({ path: shotPath, fullPage: true, animations: "disabled", timeout: 60_000 });
      } catch {
        console.log(`  · [${scope}] screenshot skipped (capture timeout) — artifact only`);
      }

      // Console / runtime errors
      assert(consoleErrors.length === 0, scope, "no console errors", consoleErrors.slice(0, 2).join(" | "));
      assert(pageErrors.length === 0, scope, "no uncaught page errors", pageErrors.slice(0, 2).join(" | "));
      assert(failedRequests.length === 0, scope, "no failed network requests", failedRequests.slice(0, 2).join(" | "));

      // Headings
      const h1Count = await page.locator("h1").count();
      assert(h1Count === 1, scope, "exactly one h1", `found ${h1Count}`);

      const mainH1 = await page.locator("main h1").count();
      assert(mainH1 === 1, scope, "h1 lives inside <main>", `found ${mainH1}`);

      // Title + description
      const meta = await page.evaluate(() => ({
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
      }));
      assert(meta.title.length > 6 && meta.title.length < 75, scope, "document title present and reasonable length", `${meta.title.length} chars: ${meta.title}`);
      assert(meta.description.length >= 50, scope, "meta description present", `${meta.description.length} chars`);

      // Overflow
      const overflow = await overflowReport(page);
      assert(overflow.offenders.length === 0, scope, "no unclipped horizontal overflow", overflow.offenders.join(" ; "));
      if (overflow.docOverflow > 1) {
        // Body has overflow-x: clip, so document scrollWidth alone can exceed the viewport without a scrollbar.
        warn(scope, `document scrollWidth exceeds viewport by ${overflow.docOverflow}px (clipped by body)`);
      }

      // Home hero: nowrap display lines must fit their column at every width
      if (route.name === "home") {
        const heroLines = await page.evaluate(() =>
          [...document.querySelectorAll(".hero__title span")].map((span) => ({
            text: span.textContent?.trim() ?? "",
            overflow: span.scrollWidth - span.clientWidth,
          })),
        );
        const clippedLines = heroLines.filter((line) => line.overflow > 1);
        assert(clippedLines.length === 0, scope, "hero headline lines fit without clipping", clippedLines.map((l) => `${l.text} +${l.overflow}px`).join(", "));
      }

      // Artifacts
      const artifacts = await artifactReport(page);
      if (artifacts.length > 0) {
        const bad = artifacts.filter((a) => !a.ok);
        assert(bad.length === 0, scope, `${artifacts.length} product artifact(s) scale cleanly`, bad.map((b) => b.reason).join(" | "));
      }

      // Axe — desktop + mobile (narrow shares mobile CSS, skip to keep the run brisk)
      if (viewport.width !== 360 && axeTargets.has(route.name)) {
        const violations = await runAxe(page);
        if (violations.length === 0) {
          pass(scope, "axe: 0 violations");
        } else {
          for (const violation of violations) {
            fail(
              scope,
              `axe ${violation.id} (${violation.impact ?? "n/a"}) ×${violation.nodeCount}: ${violation.help}`,
              violation.nodes.slice(0, 4).map((n) => `${n.target} → ${n.summary}`).join(" || "),
            );
          }
        }
      }

      page.off("console", onConsole);
      page.off("pageerror", onPageError);
      page.off("requestfailed", onRequestFailed);
    }

    await context.close();
  }
}

async function testBuildSheet(page) {
  console.log("\n== Interaction: Build Sheet estimator ==");
  await page.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  const sheet = page.locator("#build-sheet");
  assert((await sheet.count()) === 1, "build-sheet", "estimator present with #build-sheet id");

  const tabs = sheet.locator('[role="tab"]');
  assert((await tabs.count()) === 4, "build-sheet", "four build tabs");

  await page.locator("#build-tab-web-app").click();
  await page.waitForTimeout(120);
  const webAppState = await sheet.evaluate((el) => ({
    price: el.querySelector(".build-sheet__price")?.textContent?.trim(),
    title: el.querySelector(".build-sheet__title")?.textContent?.trim(),
    ctaHref: el.querySelector(".build-sheet__cta")?.getAttribute("href"),
    selected: el.querySelector('[role="tab"][aria-selected="true"]')?.id,
    panelLabel: el.querySelector('[role="tabpanel"]')?.getAttribute("aria-labelledby"),
    live: el.querySelector('[aria-live]')?.textContent?.trim(),
  }));
  assert(webAppState.title === "Web app", "build-sheet", "clicking Web app updates panel title", JSON.stringify(webAppState));
  assert(webAppState.price === "$18k–$60k", "build-sheet", "Web app price updates to $18k–$60k", webAppState.price);
  assert(webAppState.ctaHref === "/contact?type=web-app", "build-sheet", "CTA href carries ?type=web-app", String(webAppState.ctaHref));
  assert(webAppState.selected === "build-tab-web-app" && webAppState.panelLabel === "build-tab-web-app", "build-sheet", "ARIA tab/panel wiring follows selection");
  assert(Boolean(webAppState.live?.includes("$18k–$60k")), "build-sheet", "live region announces the new estimate", webAppState.live);

  // Keyboard: arrow through tabs
  await page.locator("#build-tab-web-app").focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(80);
  let focused = await page.evaluate(() => document.activeElement?.id);
  let selected = await page.locator('[role="tab"][aria-selected="true"]').getAttribute("id");
  assert(focused === "build-tab-ecommerce" && selected === "build-tab-ecommerce", "build-sheet", "ArrowRight moves focus and selection to E-commerce", `${focused}/${selected}`);

  await page.keyboard.press("End");
  await page.waitForTimeout(80);
  focused = await page.evaluate(() => document.activeElement?.id);
  const price = await page.locator(".build-sheet__price").textContent();
  assert(focused === "build-tab-automation" && price?.trim() === "$7k–$28k", "build-sheet", "End jumps to AI & automation with its price", `${focused}/${price}`);

  await page.keyboard.press("Home");
  await page.waitForTimeout(80);
  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(80);
  focused = await page.evaluate(() => document.activeElement?.id);
  assert(focused === "build-tab-automation", "build-sheet", "ArrowLeft wraps from first tab to last", String(focused));

  // CTA actually preselects on contact page
  await page.locator("#build-tab-web-app").click();
  await page.locator(".build-sheet__cta").click();
  await page.waitForURL("**/contact?type=web-app");
  await page.waitForLoadState("networkidle");
  const serviceValue = await page.locator("#service").inputValue();
  assert(serviceValue === "web-app", "build-sheet", "estimator CTA lands on /contact with service preselected via server searchParams", serviceValue);
}

async function testServices(page) {
  console.log("\n== Interaction: Service accordion + deep links ==");
  await page.goto(`${baseURL}/services`, { waitUntil: "networkidle" });
  const firstTrigger = page.locator("#service-trigger-websites");
  assert((await firstTrigger.getAttribute("aria-expanded")) === "true", "services", "first service open by default");
  await firstTrigger.click();
  await page.waitForTimeout(350);
  const closed = await page.locator("#service-trigger-websites").getAttribute("aria-expanded");
  const inert = await page.locator("#service-panel-websites").evaluate((el) => el.hasAttribute("inert"));
  assert(closed === "false" && inert === true, "services", "clicking a trigger collapses it and makes panel inert", `${closed}/${inert}`);
  await page.locator("#service-trigger-web-apps").click();
  await page.waitForTimeout(350);
  assert((await page.locator("#service-trigger-web-apps").getAttribute("aria-expanded")) === "true", "services", "second service expands on click");

  // Deep link
  await page.goto(`${baseURL}/services#ai-automation`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  const aiExpanded = await page.locator("#service-trigger-ai-automation").getAttribute("aria-expanded");
  assert(aiExpanded === "true", "services", "#ai-automation deep link opens that row after hydration", String(aiExpanded));
  const aiInView = await page.locator("#ai-automation").evaluate((el) => {
    const r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  });
  assert(aiInView, "services", "deep-linked row is scrolled into view");

  // Home default accordion + CTA href
  await page.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  const homeCta = await page.locator("#service-panel-web-apps a.btn").getAttribute("href");
  assert(Boolean(homeCta?.startsWith("/contact?type=web-app")), "services", "service panel CTA carries contact type", String(homeCta));
}

async function testWorkFilter(page) {
  console.log("\n== Interaction: Work filters ==");
  await page.goto(`${baseURL}/work`, { waitUntil: "networkidle" });
  const allCount = await page.locator(".project-row").count();
  assert(allCount === 7, "work", "unfiltered index shows 7 case rows", String(allCount));
  const ecomLink = page.locator('.work-filter__tab[href="/work?focus=e-commerce"]');
  const ecomCount = Number((await ecomLink.locator("span").innerText()).trim());
  await ecomLink.click();
  await page.waitForURL("**/work?focus=e-commerce");
  await page.waitForFunction(
    (expected) => document.querySelectorAll(".project-row").length === expected,
    ecomCount,
    { timeout: 5_000 },
  );
  const filteredCountAfter = await page.locator(".project-row").count();
  const current = await ecomLink.getAttribute("aria-current");
  assert(filteredCountAfter === ecomCount && current === "true", "work", "E-commerce filter updates list and aria-current", `rows=${filteredCountAfter}, expected=${ecomCount}, aria-current=${current}`);
  const status = await page.locator(".work-filter__status").innerText();
  assert(status.includes(String(filteredCountAfter).padStart(2, "0")), "work", "live status reflects filtered count", status);
  await page.locator('.work-filter__tab[href="/work"]').click();
  await page.waitForURL((url) => url.pathname === "/work" && !url.searchParams.has("focus"));
  await page.waitForFunction(() => document.querySelectorAll(".project-row").length === 7, undefined, { timeout: 5_000 });
  assert((await page.locator(".project-row").count()) === 7, "work", "All filter restores all rows");
}

async function testProcessExplorer(page) {
  console.log("\n== Interaction: Process explorer tabs ==");
  await page.goto(`${baseURL}/process`, { waitUntil: "networkidle" });
  const tabs = page.locator('.explorer [role="tab"]');
  assert((await tabs.count()) === 4, "process", "four phase tabs");
  assert((await page.locator('[role="tabpanel"]:visible').count()) === 1, "process", "one visible panel at a time");
  await page.locator("#phase-tab-03").click();
  await page.waitForTimeout(400);
  const activePanel = await page.locator('[role="tabpanel"]:visible').getAttribute("id");
  const panelTitle = await page.locator('[role="tabpanel"]:visible .explorer__title').innerText();
  assert(activePanel === "phase-panel-03" && panelTitle.includes("Working software"), "process", "clicking Build shows the Build panel", `${activePanel} / ${panelTitle}`);
  await page.locator("#phase-tab-03").focus();
  await page.keyboard.press("ArrowDown");
  await page.waitForTimeout(350);
  const focused = await page.evaluate(() => document.activeElement?.id);
  const nextPanel = await page.locator('[role="tabpanel"]:visible').getAttribute("id");
  assert(focused === "phase-tab-04" && nextPanel === "phase-panel-04", "process", "ArrowDown moves to Launch & care", `${focused} / ${nextPanel}`);
  await page.keyboard.press("Home");
  await page.waitForTimeout(300);
  assert((await page.locator('[role="tabpanel"]:visible').getAttribute("id")) === "phase-panel-01", "process", "Home returns to Discover");
}

async function testAdminDesk(browser) {
  console.log("\n== Studio desk (admin) ==");
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${baseURL}/ulxcodesadmin`, { waitUntil: "networkidle" });
  const loginCard = page.locator(".desk-login__card");
  assert(await loginCard.isVisible(), "admin", "login card renders at /ulxcodesadmin");
  const cardRadius = await loginCard.evaluate((el) => getComputedStyle(el).borderRadius);
  assert(cardRadius !== "0px", "admin", "admin stylesheet is loaded (login card styled)", cardRadius);
  const loginAxe = await runAxe(page);
  assert(loginAxe.length === 0, "admin", "axe: 0 violations on desk login", loginAxe.map((v) => `${v.id}×${v.nodeCount}`).join(", "));

  await page.fill('input[name="password"]', "wrong-password");
  await page.click('.desk-login__form button[type="submit"]');
  await page.waitForURL(/error=1/, { timeout: 15_000 });
  assert(await page.locator(".desk__banner--error").isVisible(), "admin", "wrong password shows an error banner");

  await page.fill('input[name="password"]', "qa-desk-password");
  await page.click('.desk-login__form button[type="submit"]');
  await page.waitForSelector(".desk-tabs", { timeout: 15_000 });
  const tabCount = await page.locator(".desk-tabs__tab").count();
  assert(tabCount === 11, "admin", "dashboard renders all 11 tabs", String(tabCount));
  const dashAxe = await runAxe(page);
  assert(dashAxe.length === 0, "admin", "axe: 0 violations on dashboard", dashAxe.map((v) => `${v.id}×${v.nodeCount}`).join(", "));

  await page.locator(".desk-tabs__tab", { hasText: "Works" }).first().click();
  await page.waitForTimeout(200);
  assert(await page.locator('.desk__section[aria-labelledby="tab-works"]').isVisible(), "admin", "Works tab opens its panel");
  const editLabel = await page.locator(".desk__table--right button").first().getAttribute("aria-label");
  assert(Boolean(editLabel?.startsWith("Edit ")), "admin", "icon-only Works actions carry accessible names", String(editLabel));
  const worksAxe = await runAxe(page);
  assert(worksAxe.length === 0, "admin", "axe: 0 violations on Works tab", worksAxe.map((v) => `${v.id}×${v.nodeCount}`).join(", "));
  await page.screenshot({ path: path.join(shotsDir, "admin-desk-1280.png") });

  await page.evaluate(() => localStorage.setItem("rivet-theme", "dark"));
  await page.reload({ waitUntil: "networkidle" });
  assert((await page.evaluate(() => document.documentElement.dataset.theme)) === "dark", "admin", "desk renders in dark theme");
  const darkAxe = await runAxe(page);
  assert(darkAxe.length === 0, "admin", "axe: 0 violations on desk in dark theme", darkAxe.map((v) => `${v.id}×${v.nodeCount}`).join(", "));
  await context.close();

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mpage = await mobile.newPage();
  await mpage.goto(`${baseURL}/ulxcodesadmin`, { waitUntil: "networkidle" });
  const mobileOverflow = await mpage.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth);
  assert(mobileOverflow <= 1, "admin", "desk login has no horizontal overflow at 390px", String(mobileOverflow));
  await mobile.close();
}

async function testAdminPreview(browser) {
  console.log("\n== Studio desk (Vercel read-only preview) ==");
  const previewPort = PORT + 1;
  const previewBase = `http://127.0.0.1:${previewPort}`;
  const proc = await startNextServer(previewPort, { VERCEL: "1", VERCEL_ENV: "preview" });
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    const res = await page.goto(`${previewBase}/ulxcodesadmin`, { waitUntil: "networkidle", timeout: 45_000 });
    assert(res?.status() === 200, "admin-preview", "Vercel preview serves /ulxcodesadmin", String(res?.status()));
    assert((await page.locator(".desk-login__card").count()) === 0, "admin-preview", "preview bypasses login (Vercel SSO gates the deployment)");
    assert(await page.locator(".desk-tabs").isVisible(), "admin-preview", "preview renders the studio desk dashboard");
    assert(await page.locator(".desk__banner--preview").isVisible(), "admin-preview", "read-only preview banner is visible");
    assert((await page.locator(".desk-tabs__tab").count()) === 11, "admin-preview", "preview renders all 11 tabs");
    assert((await page.locator('button:has-text("Sign out")').count()) === 0, "admin-preview", "preview hides Sign out");

    const saveBtn = page.locator('button:has-text("Save brand & overview")');
    assert(await saveBtn.isDisabled(), "admin-preview", "save buttons are disabled in preview");
    const brandInput = page.locator('input[name="brand-founder-name"]');
    assert(await brandInput.isDisabled(), "admin-preview", "fields are disabled in preview");
    assert((await brandInput.inputValue()).length > 0, "admin-preview", "preview still shows current content values");

    await page.locator(".desk-tabs__tab", { hasText: "Works" }).first().click();
    await page.waitForTimeout(200);
    assert(await page.locator('.desk__section[aria-labelledby="tab-works"]').isVisible(), "admin-preview", "preview tabs remain switchable");
    assert(await page.locator('button:has-text("Add work")').isDisabled(), "admin-preview", "Works admin actions are disabled in preview");

    const axe = await runAxe(page);
    assert(axe.length === 0, "admin-preview", "axe: 0 violations on read-only preview", axe.map((v) => `${v.id}×${v.nodeCount}`).join(", "));
    await page.screenshot({ path: path.join(shotsDir, "admin-preview-1280.png") });

    await page.evaluate(() => localStorage.setItem("rivet-theme", "dark"));
    await page.reload({ waitUntil: "networkidle" });
    assert((await page.evaluate(() => document.documentElement.dataset.theme)) === "dark", "admin-preview", "preview renders in dark theme");
    const darkAxe = await runAxe(page);
    assert(darkAxe.length === 0, "admin-preview", "axe: 0 violations on read-only preview in dark theme", darkAxe.map((v) => `${v.id}×${v.nodeCount}`).join(", "));
    await context.close();

    const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mpage = await mobile.newPage();
    await mpage.goto(`${previewBase}/ulxcodesadmin`, { waitUntil: "networkidle", timeout: 45_000 });
    const overflow = await mpage.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth);
    assert(overflow <= 1, "admin-preview", "preview has no horizontal overflow at 390px", String(overflow));
    await mobile.close();
  } finally {
    if (!proc.killed) proc.kill();
  }
}

async function testThemeToggle(browser) {
  console.log("\n== Interaction: Theme toggle, persistence, dark-theme contrast ==");
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  const readTheme = () =>
    page.evaluate(() => ({
      theme: document.documentElement.dataset.theme,
      stored: localStorage.getItem("rivet-theme"),
      meta: document.querySelector('meta[name="theme-color"]')?.getAttribute("content"),
      scheme: document.documentElement.style.colorScheme,
    }));
  const initial = await readTheme();
  assert(initial.theme === "light" && initial.stored === null, "theme", "new visitors default to the light theme", JSON.stringify(initial));
  assert(initial.meta?.toUpperCase() === "#FFFFFF", "theme", "light theme-color is #FFFFFF", String(initial.meta));

  const headerToggle = page.locator(".site-header__actions .theme-toggle");
  assert(await headerToggle.isVisible(), "theme", "header theme toggle is visible on desktop");
  await headerToggle.click();
  await page.waitForTimeout(150);
  const dark = await readTheme();
  assert(dark.theme === "dark" && dark.stored === "dark", "theme", "header toggle switches to dark and persists under rivet-theme", JSON.stringify(dark));
  assert(dark.meta?.toUpperCase() === "#07080C", "theme", "dark theme-color is #07080C", String(dark.meta));

  await page.reload({ waitUntil: "networkidle" });
  const reloaded = await readTheme();
  assert(reloaded.theme === "dark", "theme", "dark choice survives a reload before paint", JSON.stringify(reloaded));

  const darkAxe = await runAxe(page);
  assert(darkAxe.length === 0, "theme", "axe: 0 violations on home in dark theme", darkAxe.map((v) => `${v.id}×${v.nodeCount}`).join(", "));

  await page.locator(".site-header__actions .theme-toggle").click();
  await page.waitForTimeout(150);
  const light = await readTheme();
  assert(light.theme === "light" && light.stored === "light", "theme", "second toggle returns to light and persists", JSON.stringify(light));

  await page.evaluate(() => localStorage.removeItem("rivet-theme"));
  await page.reload({ waitUntil: "networkidle" });
  assert((await readTheme()).theme === "light", "theme", "clearing storage restores the light default");
  await context.close();

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mpage = await mobile.newPage();
  await mpage.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  assert(await mpage.locator(".site-header__actions .theme-toggle").isVisible(), "theme", "header theme toggle is visible at 390px");
  await mpage.locator(".menu-toggle").click();
  await mpage.waitForTimeout(200);
  const menuToggle = mpage.locator("dialog.mobile-menu .theme-toggle");
  assert(await menuToggle.isVisible(), "theme", "theme toggle is available inside the mobile menu");
  await menuToggle.click();
  await mpage.waitForTimeout(150);
  const mobileTheme = await mpage.evaluate(() => document.documentElement.dataset.theme);
  assert(mobileTheme === "dark", "theme", "mobile menu toggle switches theme", String(mobileTheme));
  await mobile.close();
}

async function testMobileMenu(browser) {
  console.log("\n== Interaction: Mobile dialog menu ==");
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  const toggle = page.locator(".menu-toggle");
  assert(await toggle.isVisible(), "mobile-menu", "menu toggle visible at 390px");
  await toggle.click();
  await page.waitForTimeout(200);
  const dialog = page.locator("dialog.mobile-menu");
  assert(await dialog.evaluate((el) => el.open), "mobile-menu", "dialog opens via showModal");
  const lock = await page.evaluate(() => getComputedStyle(document.documentElement).overflow);
  assert(lock === "hidden", "mobile-menu", "page scroll locked while menu is open", lock);
  const focusInside = await page.evaluate(() => Boolean(document.activeElement?.closest("dialog")));
  assert(focusInside, "mobile-menu", "focus moves inside the open dialog");
  const menuShot = path.join(shotsDir, "mobile-menu-open-390.png");
  await page.screenshot({ path: menuShot });

  // Axe with dialog open
  const menuViolations = await runAxe(page);
  assert(menuViolations.length === 0, "mobile-menu", "axe: 0 violations with menu open", menuViolations.map((v) => `${v.id}×${v.nodeCount} ${v.nodes[0]?.summary ?? ""}`).join(" | "));

  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);
  assert(!(await dialog.evaluate((el) => el.open)), "mobile-menu", "Escape closes the dialog");
  const unlock = await page.evaluate(() => getComputedStyle(document.documentElement).overflow);
  assert(unlock !== "hidden", "mobile-menu", "scroll lock released on close", unlock);

  await toggle.click();
  await page.waitForTimeout(150);
  await page.locator(".mobile-menu__close").click();
  await page.waitForTimeout(200);
  assert(!(await dialog.evaluate((el) => el.open)), "mobile-menu", "Close button closes the dialog");

  await toggle.click();
  await page.waitForTimeout(150);
  await page.locator('.mobile-menu__nav a[href="/work"]').click();
  await page.waitForURL("**/work");
  await page.waitForTimeout(250);
  assert(!(await dialog.evaluate((el) => el.open)), "mobile-menu", "navigating from the menu closes it");

  await context.close();
}

async function testContact(browser) {
  console.log("\n== Interaction: Contact form, API, demo-mode honesty ==");
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${baseURL}/contact?type=automation`, { waitUntil: "networkidle" });
  assert((await page.locator("#service").inputValue()) === "automation", "contact", "server preselects service from ?type=automation");
  await page.goto(`${baseURL}/contact?type=bogus`, { waitUntil: "networkidle" });
  assert((await page.locator("#service").inputValue()) === "", "contact", "invalid ?type is ignored safely");

  // Submit empty
  await page.locator(".contact-form__submit").click();
  await page.waitForTimeout(200);
  const summary = page.locator(".contact-form__summary");
  assert(await summary.isVisible(), "contact", "empty submit shows error summary");
  const focusAfterEmpty = await page.evaluate(() => document.activeElement?.id);
  assert(focusAfterEmpty === "name", "contact", "focus jumps to first invalid field (#name)", String(focusAfterEmpty));
  const nameInvalid = await page.locator("#name").getAttribute("aria-invalid");
  const nameDescribedBy = await page.locator("#name").getAttribute("aria-describedby");
  assert(nameInvalid === "true" && Boolean(nameDescribedBy?.includes("name-error")), "contact", "name gets aria-invalid + aria-describedby", `${nameInvalid}/${nameDescribedBy}`);
  const errorCount = await page.locator(".field__error").count();
  assert(errorCount >= 6, "contact", "required fields each show inline errors", String(errorCount));

  // Fill with one invalid optional field
  await page.fill("#name", "Quinn Tester");
  await page.fill("#email", "quinn@example.com");
  await page.fill("#company", "Test & Co");
  await page.fill("#currentSite", "not a website");
  await page.selectOption("#service", "web-app");
  await page.selectOption("#budget", "15k-30k");
  await page.locator('input[name="timeline"][value="2-3-months"]').check();
  await page.fill("#details", "We need a booking portal for our clinic with reminders and a simple admin view.");
  await page.locator(".contact-form__submit").click();
  await page.waitForTimeout(200);
  const focusAfterSite = await page.evaluate(() => document.activeElement?.id);
  const siteError = await page.locator("#currentSite-error").innerText().catch(() => "");
  assert(focusAfterSite === "currentSite" && siteError.length > 0, "contact", "invalid optional URL blocks submit and focuses the field", `${focusAfterSite} / ${siteError}`);

  // Fix and submit
  await page.fill("#currentSite", "example.com");
  const inquiriesFile = path.join(root, ".data", "inquiries.json");
  const beforeIds = existsSync(inquiriesFile) ? (JSON.parse(readFileSync(inquiriesFile, "utf8")) ?? []).map((row) => row.id) : [];
  await page.locator(".contact-form__submit").click();
  await page.locator(".contact-success").waitFor({ state: "visible", timeout: 15_000 });
  const successText = (await page.locator(".contact-success").innerText()).replace(/\s+/g, " ");
  const refMatch = successText.match(/RV-\d{6}-[A-F0-9]{4}/);
  assert(Boolean(refMatch), "contact", "success panel shows a reference ID", refMatch?.[0] ?? successText.slice(0, 120));
  assert(/Demo mode/i.test(successText) && /not delivered to an inbox/i.test(successText), "contact", "demo mode is disclosed honestly in the success panel");
  assert(/hello@rivet\.studio/.test(successText), "contact", "demo panel gives a real fallback email");
  const focusedSuccess = await page.evaluate(() => document.activeElement?.className ?? "");
  assert(focusedSuccess.includes("contact-success__title"), "contact", "focus moves to the success heading", focusedSuccess);
  const successShot = path.join(shotsDir, "contact-success-1440.png");
  await page.screenshot({ path: successShot, fullPage: false });

  const successAxe = await runAxe(page);
  assert(successAxe.length === 0, "contact", "axe: 0 violations on success panel", successAxe.map((v) => `${v.id}×${v.nodeCount}`).join(", "));

  // Persistence
  await page.waitForTimeout(350);
  assert(existsSync(inquiriesFile), "contact", "demo inquiry log .data/inquiries.json exists");
  if (existsSync(inquiriesFile) && refMatch) {
    const rows = JSON.parse(readFileSync(inquiriesFile, "utf8"));
    const saved = rows.find((row) => row.id === refMatch[0]);
    const isNew = !beforeIds.includes(refMatch[0]);
    assert(Boolean(saved) && isNew && saved.inquiry.email === "quinn@example.com" && saved.delivery === "demo" && !("website" in saved.inquiry), "contact", "brief persisted locally with demo mode and without honeypot value", JSON.stringify(saved?.delivery));
  }

  // Send another
  await page.locator(".contact-success__actions button").click();
  await page.waitForTimeout(250);
  assert(await page.locator(".contact-form__form").isVisible(), "contact", "Send another brief restores the form");
  const focusReset = await page.evaluate(() => document.activeElement?.id);
  assert(focusReset === "name", "contact", "reset form focuses name", String(focusReset));

  // Focused visual check of error state (for design QA)
  await page.locator(".contact-form__submit").click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(shotsDir, "contact-errors-1440.png"), fullPage: false });

  // Honeypot API test
  const hpBefore = existsSync(inquiriesFile) ? JSON.parse(readFileSync(inquiriesFile, "utf8")).length : 0;
  const hpResponse = await context.request.post(`${baseURL}/api/contact`, {
    data: {
      name: "Spam Bot",
      email: "bot@example.com",
      service: "website",
      budget: "under-8k",
      timeline: "asap",
      details: "This is a honeypot submission that should never be stored anywhere.",
      website: "https://spam.example",
    },
    headers: { "x-forwarded-for": "203.0.113.99" },
  });
  const hpJson = await hpResponse.json();
  const hpAfter = existsSync(inquiriesFile) ? JSON.parse(readFileSync(inquiriesFile, "utf8")).length : 0;
  assert(hpResponse.status() === 200 && hpJson.ok === true && hpBefore === hpAfter, "contact-api", "honeypot submissions get a quiet success and are not stored", `status=${hpResponse.status()} before=${hpBefore} after=${hpAfter}`);

  // Invalid API payload
  const invalidResponse = await context.request.post(`${baseURL}/api/contact`, {
    data: { name: "A", email: "bad", service: "nope", budget: "nope", timeline: "nope", details: "short" },
    headers: { "x-forwarded-for": "203.0.113.100" },
  });
  const invalidJson = await invalidResponse.json();
  assert(invalidResponse.status() === 422 && invalidJson.ok === false && invalidJson.errors?.email && invalidJson.errors?.details, "contact-api", "invalid payload returns 422 with field errors", `status=${invalidResponse.status()}`);

  // Rate limit (6 accepted briefs / 10 min per IP; the 7th is rejected)
  let rateLimited = false;
  let attempts = 0;
  for (let i = 0; i < 9; i += 1) {
    attempts += 1;
    const res = await context.request.post(`${baseURL}/api/contact`, {
      data: {
        name: "Rate Limit Tester",
        email: "ratelimit@example.com",
        company: "",
        currentSite: "",
        service: "website",
        budget: "8k-15k",
        timeline: "exploring",
        details: "Automated QA probe for the contact endpoint rate limiter. Safe to delete.",
        website: "",
      },
      headers: { "x-forwarded-for": "203.0.113.200" },
    });
    if (res.status() === 429) {
      rateLimited = true;
      break;
    }
  }
  assert(rateLimited, "contact-api", "rate limit kicks in for repeated briefs from one address", `attempts=${attempts}`);

  // Wrong method / content type
  const getRes = await context.request.get(`${baseURL}/api/contact`);
  assert(getRes.status() === 405, "contact-api", "GET /api/contact returns 405", String(getRes.status()));

  await context.close();
}

async function testReducedMotion(browser) {
  console.log("\n== Reduced motion ==");
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  const hiddenReveals = await page.evaluate(() =>
    [...document.querySelectorAll(".reveal")].filter((el) => Number(getComputedStyle(el).opacity) < 0.99).length,
  );
  assert(hiddenReveals === 0, "reduced-motion", "all reveal blocks are fully opaque without scrolling", `${hiddenReveals} hidden`);
  const armed = await page.locator(".reveal.is-armed").count();
  assert(armed === 0, "reduced-motion", "reveal animations are not armed", String(armed));
  const css = await page.evaluate(() => {
    const item = document.querySelector(".btn");
    return item ? getComputedStyle(item).transitionDuration : "n/a";
  });
  assert(css === "0.01ms" || css === "0s" || css === "1e-05s", "reduced-motion", "transition durations collapse under prefers-reduced-motion", css);
  await context.close();
}

async function testLinks(browser) {
  console.log("\n== Internal link integrity ==");
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const internal = new Map(); // url -> Set(source)
  const hashTargets = [];
  for (const route of [...routes.filter((r) => r.status === 200), { name: "work-filtered", path: "/work?focus=ai-automation", status: 200 }]) {
    await page.goto(`${baseURL}${route.path}`, { waitUntil: "networkidle" });
    const links = await page.evaluate(() =>
      [...document.querySelectorAll("a[href]")].map((a) => ({ href: a.getAttribute("href"), raw: a.outerHTML.slice(0, 120) })),
    );
    for (const { href } of links) {
      if (!href) continue;
      if (href.startsWith("mailto:") || href.startsWith("tel:")) continue;
      if (href.startsWith("#")) {
        const hash = href.slice(1);
        if (hash) hashTargets.push({ target: route.path, hash });
        continue;
      }
      if (!href.startsWith("/")) continue;
      const [pathname, hash] = href.split("#");
      const normalized = pathname || "/";
      if (!internal.has(normalized)) internal.set(normalized, new Set());
      internal.get(normalized).add(route.path);
      if (hash) hashTargets.push({ target: normalized, hash });
    }
  }
  assert(internal.size > 0, "links", `collected ${internal.size} unique internal URLs`);

  for (const [url, sources] of internal) {
    const res = await context.request.get(`${baseURL}${url}`);
    assert(res.status() === 200, "links", `link target ${url} returns 200`, `from ${[...sources].join(", ")} → HTTP ${res.status()}`);
  }

  // Same-page / cross-page hashes: verify on the target page in a browser (client-rendered elements included)
  const hashPages = new Map();
  for (const { target, hash } of hashTargets) {
    if (!hashPages.has(target)) hashPages.set(target, new Set());
    hashPages.get(target).add(hash);
  }
  for (const [pagePath, hashes] of hashPages) {
    await page.goto(`${baseURL}${pagePath}`, { waitUntil: "networkidle", timeout: 45_000 });
    for (const hash of hashes) {
      const exists = await page.evaluate((id) => Boolean(document.getElementById(id)), hash);
      assert(exists, "links", `#${hash} target exists on ${pagePath}`);
    }
  }
  await context.close();
}

async function testNotFound(browser) {
  console.log("\n== 404 page ==");
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const res = await page.goto(`${baseURL}/definitely-not-a-real-page`, { waitUntil: "networkidle", timeout: 45_000 });
  assert(res?.status() === 404, "404", "unknown routes return HTTP 404", String(res?.status()));
  const h1 = await page.locator("h1").innerText();
  assert(/Nothing\s+riveted here/i.test(h1.replace(/\s+/g, " ")), "404", "404 headline renders", h1.replace(/\s+/g, " "));
  const linkCount = await page.locator(".not-found__link").count();
  assert(linkCount === 4, "404", "404 offers four wayfinding links", String(linkCount));
  await context.close();
}

async function main() {
  const startedAt = Date.now();
  console.log(`Rivet Studio QA → ${baseURL}`);
  await ensureServer();
  const executablePath = findChromium();
  const browser = await chromium.launch(executablePath ? { executablePath } : {});

  try {
    await sweep(browser);

    if (process.env.QA_SWEEP_ONLY !== "1") {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      await testBuildSheet(page);
      await testServices(page);
      await testWorkFilter(page);
      await testProcessExplorer(page);
      await context.close();

      if (!externalBase) await testAdminDesk(browser);
      if (!externalBase) await testAdminPreview(browser);
      await testThemeToggle(browser);
      await testMobileMenu(browser);
      await testContact(browser);
      await testReducedMotion(browser);
      await testLinks(browser);
      await testNotFound(browser);
    }
  } finally {
    await browser.close();
    if (serverProcess && !serverProcess.killed) {
      serverProcess.kill();
    }
  }

  const report = {
    baseURL,
    ranAt: new Date().toISOString(),
    durationSeconds: Math.round((Date.now() - startedAt) / 1000),
    checks,
    passed: passes.length,
    failed: failures.length,
    warned: warnings.length,
    failures,
    warnings,
    shotsDir: path.relative(root, shotsDir),
  };
  writeFileSync(path.join(outDir, "report.json"), JSON.stringify(report, null, 2));
  console.log(`\n== Summary ==`);
  console.log(`${passes.length}/${checks} checks passed · ${failures.length} failed · ${warnings.length} warnings · ${report.durationSeconds}s`);
  console.log(`Report: ${path.join("qa-artifacts", "report.json")}`);
  if (failures.length > 0) {
    console.log("\nFailures:");
    for (const f of failures) console.log(`  - [${f.scope}] ${f.message}${f.detail ? ` — ${f.detail}` : ""}`);
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error("\nQA runner crashed:", error);
  if (serverProcess && !serverProcess.killed) serverProcess.kill();
  process.exitCode = 1;
});
