/**
 * Renders the ULX Codes brand SVGs to PNG exports and builds the concepts overview sheet.
 * Run with: node scripts/render-ulx-codes-logo.mjs
 * Requires Playwright Chromium (`npx playwright install chromium`).
 */
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const brandDir = path.join(root, "public", "brand");
const conceptsDir = path.join(brandDir, "concepts");
const appDir = path.join(root, "app");
mkdirSync(brandDir, { recursive: true });
mkdirSync(conceptsDir, { recursive: true });

function findChromium() {
  const cache = path.join(os.homedir(), "AppData", "Local", "ms-playwright");
  if (existsSync(cache)) {
    const dirs = readdirSync(cache)
      .filter((name) => /^chromium-\d+$/.test(name))
      .sort()
      .reverse();
    for (const dir of dirs) {
      const candidate = path.join(cache, dir, "chrome-win64", "chrome.exe");
      if (existsSync(candidate)) return candidate;
    }
  }
  return undefined;
}

const readSvg = (dir, name) => readFileSync(path.join(dir, name), "utf8");

const targets = [
  { svg: readSvg(brandDir, "ulx-codes-logo.svg"), out: path.join(brandDir, "ulx-codes-logo.png"), size: 1024, transparent: false },
  { svg: readSvg(brandDir, "ulx-codes-badge.svg"), out: path.join(brandDir, "ulx-codes-badge.png"), size: 1024, transparent: true },
];

const conceptFiles = [
  { file: "concept-a-tag.svg", label: "A · TAG LOCKUP", note: "Self-closing <ULX/> tag framing heavy display letters" },
  { file: "concept-b-prompt.svg", label: "B · PRISM WORDMARK", note: "Monumental ULX, gradient X, terminal prompt “> CODES”" },
  { file: "concept-c-terminal.svg", label: "C · TERMINAL WINDOW", note: "App-style terminal plate, “> ULX” prompt with cyan cursor" },
  { file: "concept-d-hex.svg", label: "D · HEX BADGE", note: "Light “Build Sheet” edition: ink hexagon, vermillion offset" },
];

for (const c of conceptFiles) {
  c.svg = readSvg(conceptsDir, c.file);
  targets.push({
    svg: c.svg,
    out: path.join(conceptsDir, c.file.replace(/\.svg$/, ".png")),
    size: 1024,
    transparent: false,
  });
}

const executablePath = findChromium();
const browser = await chromium.launch(executablePath ? { executablePath } : {});

try {
  for (const target of targets) {
    const size = target.size;
    const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
* { margin: 0; padding: 0; }
html, body { width: ${size}px; height: ${size}px; overflow: hidden; background: transparent; }
svg { display: block; width: ${size}px; height: ${size}px; }
</style></head><body>${target.svg}</body></html>`;
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: "load" });
    await page.screenshot({ path: target.out, omitBackground: target.transparent });
    await page.close();
    console.log(`wrote ${path.relative(root, target.out)} (${size}x${size})`);
  }

  // ---- Concepts overview contact sheet ----
  const archivoUrl = pathToFileURL(path.join(appDir, "fonts", "Archivo-Variable-latin.woff2")).href;
  const monoUrl = pathToFileURL(path.join(appDir, "fonts", "GeistMono-Variable-latin.woff2")).href;

  const cards = conceptFiles
    .map((c) => {
      return `<figure class="card">
        <div class="shot">${c.svg}</div>
        <figcaption><b>${c.label}</b><span>${c.note.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</span></figcaption>
      </figure>`;
    })
    .join("");

  const overviewHtml = `<!doctype html>
<html><head><meta charset="utf-8"><style>
@font-face { font-family: "Archivo"; src: url("${archivoUrl}") format("woff2"); font-weight: 100 900; font-stretch: 62% 125%; font-display: block; }
@font-face { font-family: "Geist Mono"; src: url("${monoUrl}") format("woff2"); font-weight: 100 900; font-display: block; }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1600px; height: 1780px; overflow: hidden; }
body { background: #05060A; color: #F3F5FA; font-family: "Archivo", sans-serif; padding: 30px 32px 32px; }
header { display: flex; align-items: baseline; justify-content: space-between; padding: 6px 4px 22px; }
header h1 { font-size: 24px; font-weight: 800; font-variation-settings: "wdth" 112; letter-spacing: -0.02em; }
header h1 i { font-style: normal; color: #8CEBFF; }
header p { font-family: "Geist Mono", monospace; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: #9AA3B8; }
.grid { display: grid; grid-template-columns: 760px 760px; gap: 26px 24px; }
.card { width: 760px; }
.shot { width: 760px; height: 760px; border-radius: 20px; overflow: hidden; border: 1px solid rgba(232,238,255,0.14); }
.shot svg { display: block; width: 760px; height: 760px; }
.card figcaption { display: flex; align-items: baseline; gap: 14px; padding: 12px 6px 0; }
.card b { font-family: "Geist Mono", monospace; font-size: 12.5px; font-weight: 600; letter-spacing: 0.1em; color: #A9F1FF; white-space: nowrap; }
.card span { font-size: 15px; color: #9AA3B8; }
</style></head>
<body>
  <header>
    <h1>ULX Codes <i>—</i> Logo Concepts</h1>
    <p>Four directions · ULX-led</p>
  </header>
  <div class="grid">${cards}</div>
</body></html>`;

  const overviewPage = await browser.newPage({ viewport: { width: 1600, height: 1780 }, deviceScaleFactor: 1 });
  await overviewPage.setContent(overviewHtml, { waitUntil: "load" });
  await overviewPage.evaluate(() => document.fonts.ready);
  const overviewOut = path.join(conceptsDir, "overview.png");
  await overviewPage.screenshot({ path: overviewOut });
  await overviewPage.close();
  console.log(`wrote ${path.relative(root, overviewOut)} (1600x1780)`);
} finally {
  await browser.close();
}
