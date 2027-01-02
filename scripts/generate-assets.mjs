/**
 * Generates static PNG brand assets (Open Graph card, PWA icons, Apple touch icon).
 * Run with: node scripts/generate-assets.mjs
 * Requires Playwright Chromium (`npx playwright install chromium`).
 *
 * Design direction: Vercel/Geist-inspired monochrome light theme (see DESIGN.md).
 * Wordmark keeps "Rivet Studio." with "by ULX LINK" stacked directly underneath.
 */
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const appDir = path.join(root, "app");
mkdirSync(publicDir, { recursive: true });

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
  return undefined;
}

const geistUrl = pathToFileURL(path.join(appDir, "fonts", "GeistSans-Variable.woff2")).href;
const monoUrl = pathToFileURL(path.join(appDir, "fonts", "GeistMono-Variable-latin.woff2")).href;

const fontFaces = `
  @font-face {
    font-family: "Geist";
    src: url("${geistUrl}") format("woff2");
    font-weight: 100 900;
    font-style: normal;
    font-display: block;
  }
  @font-face {
    font-family: "Geist Mono";
    src: url("${monoUrl}") format("woff2");
    font-weight: 100 900;
    font-style: normal;
    font-display: block;
  }
`;

/** Monochrome mark — black plate, white rivets, Vercel-blue pin. */
const markSvg = (size) => `
  <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32" style="display:block">
    <rect x="1" y="1" width="30" height="30" rx="7" fill="#171717"/>
    <circle cx="9.6" cy="9.6" r="2.15" fill="#FFFFFF"/>
    <circle cx="22.4" cy="9.6" r="2.15" fill="#FFFFFF"/>
    <circle cx="9.6" cy="22.4" r="2.15" fill="#FFFFFF"/>
    <circle cx="22.4" cy="22.4" r="2.15" fill="#FFFFFF"/>
    <circle cx="16" cy="16" r="3.6" fill="#0070F3"/>
  </svg>`;

/** PWA / touch icon — full-bleed ink plate with white rivets and a Vercel-blue pin. */
const iconSvg = (size) => `
  <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32" style="display:block">
    <rect width="32" height="32" rx="7" fill="#171717"/>
    <circle cx="10.4" cy="10.4" r="2" fill="#FFFFFF"/>
    <circle cx="21.6" cy="10.4" r="2" fill="#FFFFFF"/>
    <circle cx="10.4" cy="21.6" r="2" fill="#FFFFFF"/>
    <circle cx="21.6" cy="21.6" r="2" fill="#FFFFFF"/>
    <circle cx="16" cy="16" r="3.3" fill="#0070F3"/>
  </svg>`;

const ogHtml = `<!doctype html>
<html><head><meta charset="utf-8"><style>
${fontFaces}
* { margin: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body {
  background: #FFFFFF;
  color: #171717;
  font-family: "Geist", sans-serif;
  font-synthesis: none;
  position: relative;
}
.topbar {
  position: relative; z-index: 2;
  height: 46px; background: #0A0A0A; color: #A1A1A1;
  border-bottom: 1px solid #2E2E2E;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 48px;
  font-family: "Geist Mono", monospace; font-size: 12px; font-weight: 500;
  letter-spacing: 0.1em; text-transform: uppercase;
}
.topbar span { display: inline-flex; align-items: center; gap: 10px; }
.topbar .primary { color: #EDEDED; }
.live { width: 7px; height: 7px; border-radius: 50%; background: #0070F3; }
.main {
  position: relative; z-index: 2;
  padding: 40px 48px 0; display: flex; justify-content: space-between; gap: 36px;
}
.left { width: 748px; }
.eyebrow {
  display: flex; align-items: center; gap: 12px;
  font-family: "Geist Mono", monospace; font-size: 12px; font-weight: 500;
  letter-spacing: 0.1em; text-transform: uppercase; color: #666666;
}
.eyebrow::before {
  content: ""; width: 8px; height: 8px; background: #171717;
}
.lockup { display: flex; align-items: center; gap: 20px; margin-top: 24px; }
.lockup svg { flex: none; }
.locktext { min-width: 0; }
.wordmark {
  font-size: 90px; font-weight: 600;
  line-height: 0.9; letter-spacing: -0.055em; color: #171717; white-space: nowrap;
}
.wordmark i { font-style: normal; color: #0070F3; }
.by {
  margin-top: 13px;
  font-family: "Geist Mono", monospace; font-size: 19px; font-weight: 500;
  letter-spacing: 0.2em; line-height: 1; color: #666666; white-space: nowrap;
}
.rule {
  height: 1px; margin-top: 28px;
  background: #EBEBEB;
}
.tagline {
  margin-top: 24px;
  font-size: 42px; font-weight: 600;
  line-height: 1.05; letter-spacing: -0.045em; color: #171717;
}
.tagline small {
  display: block; margin-top: 15px;
  font-family: "Geist Mono", monospace; font-size: 11.5px; font-weight: 500;
  letter-spacing: 0.09em; text-transform: uppercase; color: #666666;
  line-height: 1.5;
}
.card {
  position: relative; z-index: 2;
  width: 320px; flex: none; align-self: flex-start;
  margin-top: 6px;
  background: #FFFFFF;
  border: 1px solid #EBEBEB;
  border-radius: 12px; overflow: hidden;
}
.card__head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 15px 20px; background: #0A0A0A;
  border-bottom: 1px solid #2E2E2E;
  font-family: "Geist Mono", monospace; font-size: 10px; font-weight: 500;
  letter-spacing: 0.1em; text-transform: uppercase; color: #A1A1A1;
}
.card__head span { display: inline-flex; align-items: center; gap: 9px; }
.card__head span::before {
  content: ""; width: 7px; height: 7px; background: #FFFFFF;
}
.card__head b { color: #50A8FF; font-weight: 600; }
.card__row {
  display: flex; align-items: baseline; justify-content: space-between; gap: 12px;
  padding: 19px 20px; border-bottom: 1px solid #EBEBEB;
}
.card__row span { font-size: 22px; font-weight: 600; letter-spacing: -0.03em; color: #171717; }
.card__row strong { font-family: "Geist Mono", monospace; font-size: 13px; font-weight: 600; color: #171717; letter-spacing: 0.01em; }
.card__row small { display: block; margin-top: 5px; font-size: 11px; color: #666666; letter-spacing: 0; font-weight: 400; }
.card__row--signal strong { color: #0064E2; }
.card__foot {
  padding: 15px 20px;
  font-family: "Geist Mono", monospace; font-size: 9.5px; font-weight: 500;
  letter-spacing: 0.08em; text-transform: uppercase; color: #666666;
  display: flex; justify-content: space-between; gap: 8px;
}
.card__foot span:last-child { color: #171717; }
.foot {
  position: absolute; left: 48px; right: 48px; bottom: 26px; z-index: 2;
  display: flex; justify-content: space-between; align-items: center;
  font-family: "Geist Mono", monospace; font-size: 11px; font-weight: 500;
  letter-spacing: 0.08em; text-transform: uppercase; color: #666666;
}
.foot b { color: #171717; font-weight: 600; }
</style></head>
<body>
  <div class="topbar">
    <span class="primary"><span class="live"></span>Booking Q1 2027 · 2 project slots open</span>
    <span>Fixed quotes · Replies within 1 business day</span>
  </div>
  <div class="main">
    <div class="left">
      <div class="eyebrow">Digital studio · Websites &amp; software</div>
      <div class="lockup">
        ${markSvg(78)}
        <div class="locktext">
          <div class="wordmark">Rivet Studio<i>.</i></div>
          <div class="by">by ULX LINK</div>
        </div>
      </div>
      <div class="rule"></div>
      <div class="tagline">
        Websites &amp; software,<br/>built to hold.
        <small>Strategy · Design · Engineering · One senior team</small>
      </div>
    </div>
    <div class="card">
      <div class="card__head"><span>Build Sheet</span><b>USD</b></div>
      <div class="card__row"><div><span>Sprint</span><small>Two-week push</small></div><strong>$4,800</strong></div>
      <div class="card__row card__row--signal"><div><span>Project</span><small>4–12 weeks, fixed scope</small></div><strong>from $12k</strong></div>
      <div class="card__row"><div><span>Partner</span><small>Embedded senior squad</small></div><strong>$9.5k/mo</strong></div>
      <div class="card__foot"><span>Weekly Friday demos</span><span>30-day cover</span></div>
    </div>
  </div>
  <div class="foot">
    <span><b>hello@rivet.studio</b> · Remote-first · Austin, TX</span>
    <span>rivet.studio</span>
  </div>
</body></html>`;

const iconHtml = (size) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
* { margin: 0; padding: 0; }
html, body { width: ${size}px; height: ${size}px; overflow: hidden; background: #171717; }
svg { display: block; }
</style></head><body>${iconSvg(size)}</body></html>`;

const executablePath = findChromium();
const browser = await chromium.launch(executablePath ? { executablePath } : {});

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(ogHtml, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const layout = await page.evaluate(() => {
    const rect = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), bottom: Math.round(r.bottom) };
    };
    return {
      wordmark: rect(".wordmark"),
      by: rect(".by"),
      card: rect(".card"),
      foot: rect(".foot"),
      tagline: rect(".tagline"),
    };
  });
  console.log("OG layout:", JSON.stringify(layout));
  await page.screenshot({ path: path.join(publicDir, "og.png") });
  console.log("wrote public/og.png (1200×630)");
  await page.close();

  for (const [file, size] of [
    [path.join(publicDir, "icon-192.png"), 192],
    [path.join(publicDir, "icon-512.png"), 512],
    [path.join(appDir, "apple-icon.png"), 180],
  ]) {
    const iconPage = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    await iconPage.setContent(iconHtml(size), { waitUntil: "load" });
    await iconPage.screenshot({ path: file, omitBackground: false });
    await iconPage.close();
    console.log(`wrote ${path.relative(root, file)} (${size}×${size})`);
  }
} finally {
  await browser.close();
}
