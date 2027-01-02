# Rivet Studio

A complete, production-minded marketing site for **Rivet Studio** — a fictional digital studio offering website design, software engineering, e-commerce, mobile apps, and AI automation.

The site ships in **two themes** with a visible toggle in the header (plus the mobile menu and footer) — **light by default**, persisted in `localStorage` under `rivet-theme`, applied before first paint (no flash):

- **Vercel/Geist monochrome** (light, default) — white canvas, neutral grays and black ink, hairline borders, Geist Sans display/body type, rounded 6/12px controls, and a single Vercel-blue accent (`#0070F3` pin, `#0064E2` link ink).
- **“Prismatic Obsidian”** (dark) — obsidian canvas, ice-cyan accent, prismatic gradients, pill controls, Archivo display type, and a spectral aperture hero.

No stock photography, no generated images — every visual on the site, including the four product interfaces in the case studies, is drawn in HTML, CSS, and SVG.

> **Sample content notice.** Rivet Studio, its team, clients, metrics, quotes, and prices are sample launch content for this concept. Everything lives in `lib/` so it can be replaced in one place. The privacy note and terms are template documents — have a lawyer review them before relying on them.

## Stack

- **Next.js 16** (App Router, React 19, TypeScript, Turbopack build)
- **Plain CSS** — every stylesheet exists twice under `styles/light/` and `styles/dark/`, scoped to `html[data-theme="light"]` / `html[data-theme="dark"]` and imported side by side at each usage site. No Tailwind, no CSS-in-JS.
- **Self-hosted variable fonts** — Geist Sans (light display/body), Archivo (wdth 62–125, wght 100–900; dark display/body), and Geist Mono, subsets in `app/fonts/`.
- **lucide-react** icons.
- **Playwright + axe-core** for the automated visual, interaction, and accessibility QA suite.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

Checks:

```bash
npm run typecheck  # tsc --noEmit
npm run lint       # eslint .
npm run qa         # builds, starts next on :4317, runs scripts/qa.mjs
node scripts/qa.mjs  # run QA only against an existing build (or QA_BASE_URL)
```

The QA suite writes full-page screenshots (1440 / 390 / 360 px) and `report.json` to `qa-artifacts/` (gitignored). It needs a Chromium binary for Playwright:

```bash
npx playwright install chromium
```

## Deployment (Vercel)

The project is a standard Next.js app and deploys to [Vercel](https://vercel.com) with zero configuration — push the repo, import it, and Vercel detects the framework automatically.

1. **Import the repository** at vercel.com/new (or `vercel` from the CLI). Framework preset: **Next.js**. Build command `next build`, output default — nothing to change.
2. **Preview deployments are non-indexable by default.** Keep `NEXT_PUBLIC_SITE_LIVE` unset until the real business content, delivery, legal pages and primary domain are ready.
3. **Environment variables** — add these under Project → Settings → Environment Variables (Production, Preview, Development as needed):

   | Variable | Required | Notes |
   | --- | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | Live only | Primary domain URL. Preview builds use the Vercel deployment URL if unset. |
   | `NEXT_PUBLIC_SITE_LIVE` | Live only | Set to `true` **only after** content and contact delivery are verified. Enables indexing, sitemap and robots crawling. |
   | `RESEND_API_KEY` | Preview/Prod for contact | Enables real email delivery of project briefs. |
   | `CONTACT_TO_EMAIL` | With Resend | Recipient inbox (comma-separated allowed). Required with `RESEND_API_KEY`. |
   | `CONTACT_FROM_EMAIL` | With Resend | Verified Resend sender. |
   | `CONTACT_WEBHOOK_URL` | Alternative | Alternative to Resend: any endpoint accepting POST JSON. |

   Without a delivery provider, Vercel rejects form submissions with HTTP 503; it never claims an enquiry was saved to ephemeral storage. Local development still supports demo mode.
4. **Filesystem notes** — Vercel mounts the project read-only. `/ulxcodesadmin` renders as a **read-only studio desk preview** on Vercel while `NEXT_PUBLIC_SITE_LIVE` is unset and on all tagged preview deployments: every tab and field is visible, but controls are disabled and every save action is rejected server-side. Once `NEXT_PUBLIC_SITE_LIVE=true`, the production deployment returns 404 for the desk until the JSON store is replaced with a durable database and production-grade authentication. Local/self-host keeps password-gated editing. In-memory rate limits are per-instance (best-effort). Vercel Deployment Protection should stay enabled for preview deployments.
5. **Custom domain** — add it under Project → Settings → Domains only after launch content is verified; set `NEXT_PUBLIC_SITE_URL` to the primary domain and redeploy.
6. **Security headers** are set in `next.config.ts` (`headers()`) and apply on Vercel automatically.

Local production checks before deploying:

```bash
npm run build
npm run start        # or: node node_modules/next/dist/bin/next start
node scripts/qa.mjs  # QA against http://127.0.0.1:4317 or QA_BASE_URL
```

## Environment variables

Copy `.env.example` to `.env.local` and adjust as needed.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin used for canonical URLs, Open Graph, JSON-LD, sitemap, robots. Defaults to the Vercel deployment URL in previews, then `https://rivet.studio`. |
| `NEXT_PUBLIC_SITE_LIVE` | Set to `true` to enable indexing, sitemap entries, and crawling. Unset keeps previews non-indexable. |
| `ADMIN_PASSWORD` / `ADMIN_SESSION_SECRET` | Studio desk login for local/self-host use. On Vercel the desk is a read-only preview; editing and login are disabled. |
| `RESEND_API_KEY` | Optional. Resend API key for real email delivery of project briefs. |
| `CONTACT_TO_EMAIL` | Recipient inbox (comma-separated allowed). Required with `RESEND_API_KEY`. |
| `CONTACT_FROM_EMAIL` | Verified Resend sender, e.g. `Rivet Studio <briefs@rivet.studio>`. |
| `CONTACT_WEBHOOK_URL` | Optional alternative: any endpoint that accepts a POST JSON payload. |

### How the contact form behaves

1. **Validation** is shared between the browser and the server (`lib/contact-schema.ts`).
2. **`POST /api/contact`** (`app/api/contact/route.ts`) validates the payload, silently absorbs honeypot spam, applies a simple in-memory rate limit (6 accepted briefs per 10 minutes per address), and saves local development briefs to `.data/inquiries.json`. Vercel accepts briefs only when an email/webhook provider confirms delivery.
3. **Delivery**:
   - With `RESEND_API_KEY` + `CONTACT_TO_EMAIL`, briefs are emailed via Resend.
   - Otherwise, with `CONTACT_WEBHOOK_URL`, briefs are POSTed as JSON (`event: "contact.inquiry"`, `id`, `receivedAt`, `inquiry`, `text`).
    - On Vercel, if a configured provider fails, the API returns HTTP 503 rather than falsely claiming to have saved the brief.
    - Locally, with neither configured, the form runs in **demo mode**: it says plainly that the brief was saved locally and **not delivered to an inbox**. The sample `hello@rivet.studio` address must be replaced before a business launch.

The in-memory rate limiter and local brief log are intentionally simple. A temp log is not durable on serverless: an unsuccessful delivery on Vercel returns an error instead of claiming the brief was retained. Add a durable store and a transactional email provider before going live.

## Routes

| Route | What it covers |
| --- | --- |
| `/` | Hero, **Build Sheet live estimator**, studio facts, client strip, services accordion, featured work, operating standards (carbon band), process, pricing summary, FAQ, CTA. |
| `/services` | Six services in detail, shared baseline, engagement shapes, FAQ. Supports deep links like `/services#ai-automation`. |
| `/work` | Filterable case-study index (`?focus=web-apps`, `e-commerce`, `ai-automation`). |
| `/industries` | Industry-focused pages linking to relevant services, work, and proof. |
| `/work/[slug]` | Seven case studies with code-native product artifacts, metrics, challenge, approach, scope, stack, quote, next case. |
| `/process` | Four-phase tabbed explorer with fictional artifacts for each phase, operating rules, team, toolkit, FAQ. |
| `/pricing` | Three engagements, 12-row comparison table, price factors, payment terms, FAQ. Deep-linkable `/pricing#sprint`, `#project`, `#partner`. |
| `/contact` | Project brief with client + server validation, focus management, honest success states. `?type=website\|web-app\|ecommerce\|automation\|mobile\|not-sure` preselects the service server-side. |
| `/privacy`, `/terms` | Plain-English sample legal pages with sticky section navigation. |
| `/api/contact` | `POST` only (GET returns 405). |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/og.png` | Generated metadata routes and static brand assets. |
| 404 | Friendly not-found page with HTTP 404 status and wayfinding links. |

## Project layout

```
app/
  layout.tsx           metadata, fonts, theme init, skip link, header/footer, Organization JSON-LD
  page.tsx + styles/   homepage
  services/ work/ industries/ process/ pricing/ contact/ privacy/ terms/
  work/[slug]/         case study template
  api/contact/route.ts contact endpoint
  sitemap.ts robots.ts manifest.ts not-found.tsx icon.svg apple-icon.png
components/
  SiteHeader / SiteFooter / CtaBand / FaqSection / PageIntro / Reveal
  BuildSheet / ServiceAccordion / ProcessExplorer / ContactForm
  ThemeToggle          light/dark switch (localStorage + no-flash init)
  Logo                 dual mark: monochrome/Vercel-blue (light) + Prismatic (dark)
  ProjectRow + artifacts/ (Harbor Health, Ledgerly, Cedar & Stone, Northline Ops)
styles/
  light/               Vercel/Geist monochrome — scoped to html[data-theme="light"]
  dark/                "Prismatic Obsidian" — scoped to html[data-theme="dark"]
lib/
  site.ts build-sheets.ts services.ts projects.ts process.ts
  pricing.ts faqs.ts testimonials.ts artifacts.ts schema.ts contact-schema.ts fonts.ts
scripts/
  qa.mjs               Playwright + axe QA sweep and interaction tests
  generate-assets.mjs  regenerates og.png and app icons
public/
  og.png icon-192.png icon-512.png
DESIGN.md              locked direction, reference notes, tokens, decision ledger
```

## Design system summary

Two themes share one markup tree; every rule is scoped under `html[data-theme="light"]` or `html[data-theme="dark"]`.

**Light — Vercel/Geist monochrome (default):**

- **Surfaces:** white `#FFFFFF` canvas, neutral grays `#FAFAFA` / `#F2F2F2` / `#EBEBEB`, ink `#171717`, carbon `#0A0A0A`, black primary actions, Vercel blue `#0070F3` logo pin and `#0064E2` link ink.
- **Shape:** flat and reductive. 6px control radius, 12px panel radius, hairline borders, no drop shadows, no gradients, no glass. Case-study pages share the neutral palette and vary only by layout motif (cards, ledger rows, arches, console).
- **Type:** Geist Sans display/body at weight 600 for headings; Geist Mono uppercase for labels and annotations; 16–18px body copy capped near 65ch.

**Dark — “Prismatic Obsidian”:**

- **Surfaces:** obsidian `#07080C`, ice-cyan signal `#8CEBFF`, prismatic cyan→violet→magenta gradients, glassy carbon panels.
- **Shape:** 10px control / 20px panel / 28px card radii, pill buttons, soft glows and drop shadows.

**Shared:**

- **Motion:** purposeful, short, state-driven. Scroll reveals are armed only for content below the fold and disabled entirely under `prefers-reduced-motion`. No `transition: all`.
- **Artifacts:** the four product UIs are built from semantic HTML + CSS + inline SVG inside a `role="img"` frame with an accessible label. They use `container-type: inline-size` and `font-size: calc(100cqw / 64)`, so the entire mock scales like an image while staying sharp at any width.

More background, reference synthesis, and the decision ledger are in [`DESIGN.md`](./DESIGN.md).

## Accessibility & QA

- Every page has one `<h1>`, a skip link, labeled landmarks, visible focus rings, and a logical heading order.
- Tabs (Build Sheet, Process explorer) and the service accordion implement the WAI-ARIA patterns with arrow/Home/End keyboard support. The mobile menu uses a native `<dialog>` with Escape, backdrop, focus containment, and scroll lock.
- The contact form uses `noValidate` with custom accessible validation: error summary, `aria-invalid`, `aria-describedby`, inline messages, focus on the first invalid field, a polite success state, and reduced-motion-safe loading.
- `scripts/qa.mjs` sweeps every route at 1440 / 390 / 360 px, checks console errors, HTTP status, H1 count, overflow, artifact scaling, internal links and hash targets, runs axe-core (WCAG 2.0/2.1/2.2 A/AA + best practices) on every route, and exercises the interactive flows end to end including the contact API.

## Regenerating brand images

`og.png`, `icon-192.png`, `icon-512.png`, and `app/apple-icon.png` are rendered from HTML using Playwright in the light monochrome/Vercel-blue theme:

```bash
node scripts/generate-assets.mjs
```

Edit the templates in that script to change the card copy or layout.
