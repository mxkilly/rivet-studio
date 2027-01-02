# Rivet Studio by ULX LINK — Design Direction

> Source of truth for visual and interaction decisions. Read this before changing UI.

## 0. Theme system

The site ships **two complete themes** over one markup tree, switched by a visible toggle in the header, mobile menu, and footer (`components/ThemeToggle.tsx`). **Light is the default** for new visitors; the choice persists in `localStorage` under `rivet-theme`, is applied by an inline no-flash script in `app/layout.tsx` before first paint, and keeps `theme-color` / `color-scheme` in sync (`#FFFFFF` light / `#07080C` dark).

| Theme | Direction | Where it lives |
| --- | --- | --- |
| **Light (default)** | **Vercel/Geist monochrome** — white canvas `#FFFFFF`, neutral grays `#FAFAFA` / `#EBEBEB`, ink `#171717`, carbon `#0A0A0A`, hairline rules, Geist Sans display/body, 6px control / 12px panel radii, black primary CTAs, and one Vercel-blue accent (`#0070F3` logo pin, `#0064E2` link ink). Keeps the existing light layout and content, restyled toward `vercel.com`. | `styles/light/*.css`, scoped to `html[data-theme="light"]` |
| **Dark** | “Prismatic Obsidian (refined)” — warm obsidian `#0A0908` (espresso-tinted charcoal, not blue-black), softened cyan `#8FD4E2`, prismatic gradients, pill controls, 10/20/28px radii, Archivo display type, spectral aperture hero. Documented below. | `styles/dark/*.css`, scoped to `html[data-theme="dark"]` |

**Architecture rules:**

- Every stylesheet exists in both `styles/light/` and `styles/dark/`; each rule is prefixed with its theme scope (`:root`, `html`, `body`, and `html:has(...)` are mapped onto `html[data-theme="x"]`).
- Import sites pair the two files at the same location (light first, then dark) to preserve per-theme cascade order and route-level CSS splitting.
- Shared `@keyframes` bodies are identical across themes, so animation names are never theme-suffixed.
- Theme-exclusive markup is hidden by CSS, not conditionally rendered: the hero aperture artwork (`.hero__art`) is `display: none` in light; `Logo` renders both marks and CSS picks one.
- The mobile menu and footer are carbon in **both** themes, so their controls stay carbon-on-dark regardless of the active theme.
- Light-theme case studies share one neutral palette (`styles/light/case-variants.css`); per-project identity comes from shape and layout motif (rounded cards, ledger rows, arches, console density), not hue. Product artifacts inside `.artifact` frames keep their own detailed palettes as contrast artifacts.

Sections 1–2 below describe the **dark** direction; the light theme's tokens are the counterpart set in `styles/light/globals.css` (white/neutral-gray/ink palette, Vercel blue accent, Geist Sans, 6px/12px radii).

### Light theme — Vercel/Geist monochrome

```text
Primary reference/direction: vercel.com — white canvas, black ink, hairline geometry, one blue signal.
Preserve: white #FFFFFF canvas; neutral surfaces #FAFAFA / #F2F2F2 / #EBEBEB; ink #171717;
          muted #666666 / #737373; carbon #0A0A0A; black primary buttons; 6px controls / 12px panels;
          Geist Sans display + body (weight 600 headings, tight tracking); Geist Mono labels;
          one blue accent (#0070F3 logo pin, #0064E2 link ink, #50A8FF on carbon);
          flat surfaces, no shadows or gradients outside product artifacts.
Role rules: blue is reserved for brand pin, links, focus rings, and rare status marks.
            Black carries primary actions, active indices, and key emphasis.
            Case studies stay monochrome; vary shape and layout, never hue.
Reject: vermillion/paper "Build Sheet" palette, wide Archivo display (light only), heavy shadows,
        glass, gradient text, multi-color case accents.
```

## 1. Research

Research date: December 2026. Visual research reviewed award-winning studio and product sites (Active Theory, Vivid+Co, Lusion, Spline, Verse, monopo saigon, Patch, Martin Laxenaire) for dark-canvas craft, abstract light art, and typographic control.

### References reviewed

| Reference | What it contributes | What we deliberately leave behind |
| --- | --- | --- |
| **Active Theory** (primary mood) | Obsidian canvas, luminous abstract 3D-ish light forms, oversized tight display type, mono readouts, cinematic calm. | WebGL scene weight, loader theatrics, scroll-jacking. |
| **Vivid+Co** (primary structure) | Editorial confidence on dark: massive headline blocks, fine hairline grids, restrained single accent, numbered sections. | Warm beige reverse-out, magazine column clutter. |
| **Lusion** (secondary) | Prismatic, spectral light accents inside abstract artwork; deep contrast; motion that feels physical and quiet. | Full-bleed interactive canvases and playful mascots. |
| **Spline / Verse** (secondary) | Soft rounded glass surfaces, pill controls, dimensional cards on dark; generous radii. | Toy-like 3D illustrations, gradient-everything UI. |
| **monopo saigon** (tertiary) | Typographic rhythm, case-study framing, micro-labels as architecture. | Dense experimental layouts and custom cursors. |
| **Patch** (tertiary) | Calm product-led storytelling, roomy spacing around proof. | Playful pastel palette. |
| **Martin Laxenaire** (tertiary) | Precision accent discipline, monogram-like marks, portfolio-grade polish. | Personal-portfolio eccentricity. |

### Reference lock

```text
Primary reference/direction: Prismatic Obsidian — an obsidian studio deck lit by one ice-cyan signal
                             and abstract prismatic aperture artwork.
Preserve: warm obsidian canvas (#0A0908 family, espresso-tinted charcoal); frost-white type (#F5F2EC);
          ONE softened cyan action accent (#8FD4E2) with dark button text; hairline light rules;
          pill buttons; generous radii (10–28px); flat-to-soft glass elevation (no heavy drop shadows);
          code-native product artifacts kept in their own light palette as contrast artifacts.
Borrow only: (1) Active Theory's luminous abstract light art and mono readouts;
             (2) Spline/Verse's pill controls and rounded glass panels;
             (3) Lusion's cyan → blue → violet → magenta spectrum as artwork-only light.
Role rules: ice-cyan is reserved for primary actions, selected/active states, live marks, and rare
            typographic punctuation. The prismatic spectrum (cyan/blue/violet/magenta) appears ONLY
            in abstract artwork: hero aperture, page-intro rings, glows, masthead gradient, and
            gradient-border accents. Never in body text, never as a button fill, never in artifacts.
            Light product artifacts (.artifact) keep #FFFFFF / #11110F internals untouched.
Media strategy: no stock photography, no fake headshots, no generated raster art.
                Abstract visuals are CSS + inline SVG (hero aperture, intro ring fields, aurora glows).
                Product artifacts are detailed, code-native UI mockups with container-query scaling.
                People remain typographic monograms.
Reject: vermillion-orange paper "Build Sheet" look, cream/beige editorial calm, harsh 1px solid white
        borders everywhere, square 4px controls, flat light bands, neon cyberpunk clutter, glassmorphism
        overload, gradient text buttons, emoji icons, drop-shadow slop.
         NOTE: the reject list above governs the dark theme only. The light theme follows the
         Vercel/Geist monochrome direction documented above; the old paper/vermillion
         "Build Sheet" palette is retired for light.
Token commitments: paper #07080C, white band #0E1118, carbon #05060A, ink #F3F5FA, muted #9AA3B8,
                  signal #8CEBFF, signal-hover #CDF7FF, dark-on-signal #05060A,
                  iris cyan #5EE7FF / blue #5B7CFF / violet #9D6BFF / magenta #FF5FD2,
                  radius 10px controls / 20px panels / 28px feature panels / 999px pills.
```

### Decision ledger

| Decision | Source | Source rule / role | Why |
| --- | --- | --- | --- |
| Obsidian canvas with slightly lighter `--white` band and deeper `--carbon` bands | Active Theory + Vivid+Co | One dark world with tonal steps, not alternating light/dark sections | The whole site reads as one continuous instrument; bands are separated by tone and hairline, not by theme flips. |
| Ice-cyan `#8CEBFF` primary actions with `#05060A` label (14.9:1) | Lusion + Martin Laxenaire | Accent scarce and action-only | High contrast without white-on-saturated-text contrast failures. Hover `#CDF7FF` stays legible (17.7:1). Text-safe `#A9F1FF` for small labels on obsidian (≥15:1). |
| Prismatic spectrum confined to abstract artwork and gradient hairlines | Lusion | Spectrum is light, not UI | Keeps data, copy, and controls calm and professional; the artwork carries the "advanced" feeling. |
| Archivo variable (wdth 62–125) + Geist Mono | Vivid+Co + Active Theory readouts | Display sans carries hierarchy; mono carries labels, data, code | Expanded 800-weight grotesk stays the studio's voice; Geist Mono supplies precision instrumentation. |
| Hero = 3-line monumental H1 + abstract orbiting aperture SVG + live Build Sheet estimator | Active Theory hero art + user brief | The visual must feel abstract and advanced while the estimator proves clarity | The aperture is pure SVG/CSS (light, crisp, animate-able, reduced-motion safe). The estimator stays the working centerpiece. |
| Pill buttons, 20–28px panel radii, soft glass panels | Spline + Verse | Rounded, dimensional surfaces on dark | Replaces the old 4–6px square controls and harsh 1px white boxes with a modern, premium touch language. |
| Hairlines via translucent frost (`rgba(232,238,255,0.11 / 0.24)`) | Active Theory | Rules are light, not white lines | `1px solid #F3F5FA` is visually loud on obsidian; translucent frost separates without shouting. |
| Code-native light artifacts inside dark glass bezels | craft media rule | Artifacts are product screenshots in their own palette | White product UI inside a dark frame becomes the strongest contrast moment on the page; `.artifact` internals stay untouched. |
| Alternating obsidian / frosted team tiles | media honesty rule | No fake photography | Dark prismatic tiles and frost tiles with typographic initials read as intentional art direction. |
| Services as accessible expandable rows; pricing as rounded glass plan cards | Outsource row logic + Spline card radii | Every box is an interaction, an artifact, or a plan choice | Rows keep six services scannable; rounded plan cards let the featured plan glow without a heavy shadow. |
| FAQ with native `<details>`; contact with real API route | craft details | Semantic controls, inline errors, URL state, announced async states | Works without JS for FAQs; the brief form validates client + server and supports Resend, webhook, or demo inbox. |
| Brand lockup: `Rivet Studio.` with `by ULX LINK` stacked beneath | user brief | Name preserved, parent credited directly under the wordmark | Applied in header, mobile menu, footer, metadata, schema, and generated brand assets. |

## 2. Design tokens

| Token | Value | Role |
| --- | --- | --- |
| `--paper` | `#07080C` | Default obsidian canvas |
| `--paper-deep` | `#0B0D13` | Slightly lifted inset surface |
| `--white` | `#0E1118` | Alternating band, glass panels, inputs |
| `--ink` | `#F3F5FA` | Frost-white headlines, body, strong text |
| `--ink-soft` | `#CBD2E0` | Lead/body secondary text (13.2:1 on paper) |
| `--muted` | `#9AA3B8` | Secondary text (7.9:1 on paper) |
| `--muted-2` | `#7C8598` | Placeholders / quiet meta (5.4:1 on paper) |
| `--line` | `rgba(232,238,255,0.11)` | Hairline dividers on dark surfaces |
| `--line-strong` | `rgba(232,238,255,0.24)` | Stronger hairline for controls and headers |
| `--carbon` | `#05060A` | Status bar, ticker, quote/footer, deepest band |
| `--carbon-2` | `#0C0F16` | Raised cells inside carbon surfaces |
| `--carbon-3` | `#141925` | Elevated glass cells (tabs, tiles) |
| `--carbon-line` | `rgba(232,238,255,0.12)` | Hairlines on carbon |
| `--carbon-text` | `#F3F5FA` | Primary text on carbon |
| `--carbon-muted` | `#98A1B6` | Secondary text on carbon (7.8:1) |
| `--signal` | `#8CEBFF` | Ice-cyan primary action fill / active state |
| `--signal-hover` | `#CDF7FF` | Primary action hover |
| `--signal-ink` | `#A9F1FF` | Text-safe signal for small labels and numbers (≥15:1) |
| `--signal-bright` | `#A9F1FF` | Live marks and accents on carbon |
| `--signal-soft` | `rgba(140,235,255,0.10)` | Tinted info surfaces |
| `--iris-cyan` / `--iris-blue` / `--iris-violet` / `--iris-magenta` | `#5EE7FF` / `#5B7CFF` / `#9D6BFF` / `#FF5FD2` | Artwork-only prismatic spectrum |
| `--success` / `--success-bright` | `#4ADE80` / `#6FE3A1` | Availability dots and success |
| `--danger` | `#FF9A90` | Error text and borders on dark (9.8:1 on paper) |

**Radius:** `10px` controls/chips, `20px` panels and artifact frames, `28px` feature panels (Build Sheet, plan cards, CTA band, forms), `999px` buttons/status pills/filter tabs.
**Elevation:** glass, not shadow-slop. Panels use tonal lift + `inset 0 1px 0 rgba(255,255,255,0.06)` + at most one wide, low-opacity ice glow (`0 40px 120px -60px rgba(94,231,255,0.35)`). No stacked heavy drop shadows.
**Spacing:** 4px base; section edges `clamp(76px, 8.4vw, 132px)`; content max `1320px`.
**Hairlines:** all dividers use translucent frost tokens. No `1px solid #fff`-style borders except on light artifact internals.

## 3. Typography

- **Display / body:** `Archivo` variable (`--font-archivo`), self-hosted woff2.
  - Hero display: weight 800, `font-variation-settings: 'wdth' 114`, line-height 0.86, tracking −0.045em, fluid `clamp(2.9rem, 7.6vw, 7.15rem)` — three nowrap lines that must never clip.
  - Section H2: weight 800, width 108, line-height 0.92, tracking −0.035em, fluid `clamp(2.35rem, 4.8vw, 4.75rem)`.
  - Card/row H3: weight 700, width 106, line-height 1.04, tracking −0.025em.
  - Body: 16–18px, line-height 1.55–1.65, max 65ch. `text-wrap: pretty` on prose, `balance` on headings.
- **Technical / labels:** `Geist Mono` variable (`--font-geist-mono`), self-hosted woff2.
  - Eyebrows: 11px, weight 500, uppercase, tracking 0.1em, with a glowing cyan orb.
  - Data, tags, timeline, stack: 10–13px, tabular numbers.
  - Never more than 2 families or 3 weights per family in practice (400/600/800).
- All-caps labels always carry letter-spacing of at least 0.06em. Focus on `:focus-visible` only (2px ice-cyan ring, 3px offset).

## 4. Layout, art & motion

- 12-column grid inside `.container`; asymmetric hero (copy 8 cols / aside 4 cols), breakpoints at 1080px and 720px; Build Sheet spans full width below.
- Section index labels are mono: `01 / WHAT WE DO`. Index numbers are 1-based and unique on the home page.
- **Abstract art system (decorative, `aria-hidden`, never text):**
  - Hero aperture: inline SVG orbital rings + tick ring + prismatic core, positioned upper-right, slow 150s rotation on the orbit group only.
  - Page intros: concentric ring field + cyan/violet radial glow via CSS pseudo-elements on `.page-intro`.
  - CTA band and footer: soft aurora glows; footer masthead uses a masked vertical gradient with a prismatic dot.
  - Prismatic top hairline (2px spectrum, low-opacity) at the top of the status bar.
- Motion tokens: `--dur-fast: 140ms`, `--dur: 220ms`, `--dur-slow: 360ms`; `--ease-out: cubic-bezier(0, 0, 0.2, 1)`, `--ease-emph: cubic-bezier(0.2, 0, 0, 1)`.
- Micro-interactions: button background + arrow translate 2px, 1px hover lift, 0.97 press-scale on `:active`; accordion row 0fr→1fr height 280ms; artifact/scene switch fade 5px; artifact frames lift 3px on hover (neutral strong border in light, ice glow in dark); scroll reveals lift 22px + 0.985 scale + fade over 600ms (easeOutExpo `cubic-bezier(0.16,1,0.3,1)`), one-time, with optional `left`/`right`/`scale`/`fade` variants (horizontal travel disabled below 720px), disabled for `prefers-reduced-motion`.
- No `transition: all`, no infinite decorative loops except the capability ticker (pauses on hover/focus) and the slow hero orbit — both become static under reduced motion.

## 5. Content & proof

All names, metrics, team profiles, and contact details are **sample launch content** for the Rivet Studio by ULX LINK concept and are centralized in `lib/` for easy replacement. Before going live, replace them with verified facts and real case studies. Sample data is intentionally specific, plausible, and free of hype adjectives (no "seamless," "cutting-edge," "world-class," "revolutionary").

## 6. Quality gate

- [ ] Dark: canvas is obsidian; no light section backgrounds survive outside `.artifact` internals.
- [ ] Dark: ice-cyan is reserved for actions/active states/live marks; prismatic spectrum appears only in abstract artwork and hairlines.
- [ ] Light: canvas is white/neutral; ink is monochrome; blue appears only as pin, links, focus, and rare status marks; case-study accents stay neutral.
- [ ] Every text/background pair meets WCAG AA (≥4.5:1 body, ≥3:1 large) in both themes; dark text on ice fills (`#05060A`), white text on black light-theme actions.
- [ ] Light controls use 6px/12px radii with hairline borders; dark buttons are pills with 20–28px panels and frost hairlines. No harsh borders.
- [ ] Wordmark shows **Rivet Studio.** with **by ULX LINK** directly underneath in header, mobile menu, footer, metadata, and generated assets.
- [ ] Build Sheet is keyboard-usable, announces updates, and carries scope into `/contact`; artifact aspect stays 0.625.
- [ ] Every page has one H1 in `<main>`, semantic landmarks, skip link, visible focus rings, reduced-motion parity.
- [ ] Mobile 360px, tablet, desktop 1440px screenshots reviewed; title < 75 chars; axe 0 violations across all routes + menu + contact success.
- [ ] `scripts/qa.mjs` passes fully, `tsc --noEmit` and `eslint .` are clean, brand PNGs regenerated.
