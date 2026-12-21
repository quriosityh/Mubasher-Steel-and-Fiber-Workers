# Design System & Visual Plan

Locked visual direction, design tokens, signature craft moments, and execution plan for the Lahore metalwork website defined in [PRD.md](./PRD.md), [TECHSTACK.md](./TECHSTACK.md), and [ARCHITECTURE.md](./ARCHITECTURE.md).

**Design ethos:** *Quiet craft, heavy steel.* A warm daylight Travertine canvas and Soot Iron typography let real Lahore metalwork photography own the screen. Instead of piling on effects, the entire site is built around **one cohesive palette, one font lineage, three signature moments, and one mechanical easing curve.**

---

## 1. The Three Signature Moments (Nothing More)

Every decorative flourish outside these three moments was intentionally cut so the site feels authored, calm, and unmistakable:

1. **The Lahori Jali Threshold (Identity):** One crisp geometric CNC lattice SVG (`JaliFrieze.astro`) used **once** as an architectural frieze band separating the daylight travertine body from the dark Soot Iron closing Contact panel — plus echoed as a tiny geometric emblem inside the shop wordmark. It **never** frames or obscures photography.
2. **The Workshop Compare Slider (Proof of Craft):** One tactile drag/tap/keyboard slider (`CompareSlider.astro`) pulling a `Red-Oxide` hairline handle across **Before / Work-in-Progress → Finished Installation**. No scroll-scrubbing (so touch dragging never fights scrolling). **No owner sketches required:** at launch it uses one clean illustrative gate elevation line drawing on the left vs a real finished gate photo on the right (clearly labeled *"Concept linework → Finished build"*, with zero fake dimensions). Whenever the owner uploads a real `beforeImage` (during fabrication/welding or an old gate before replacement), Sanity automatically replaces the illustration with the real photo.
3. **The Weld-Seam Timeline (Process):** A single continuous vertical hairline seam running down steps `01-07` that fills in with `transform: scaleY(...)` as you scroll, showing how a job moves cleanly from estimate to final payment.

**Everything else** uses disciplined architectural spacing, `1px` hairlines, real photography, and **one easing curve**: `--ease-gate: cubic-bezier(0.22, 1, 0.36, 1)` (the weighted glide of a sliding steel gate on bearings — zero bounce).

---

## 2. Color System (Trimmed & WCAG Audited)

Two structural colors (**Travertine**, **Soot Iron**), one material metal (**Aged Brass**), one engineering mark (**Red-Oxide**), and reserved **WhatsApp green**. `rust` and `verdigris` are removed; Blueprint Ink (`#10253F`) lives *only* inside the illustrative wireframe SVG stroke.

| Token | Hex | Strict Role | Contrast |
| --- | --- | --- | --- |
| `--color-travertine` | `#EAE4DA` | Primary daylight canvas (matches Lahore plaster/stone) | — |
| `--color-surface` | `#F7F5F0` | Cards, inputs, lightbox panel, light text on dark | — |
| `--color-iron` | `#191716` | Primary text, wordmark, dark Contact panel & footer | `14.2:1` on travertine (AAA) |
| `--color-iron-soft` | `#262321` | Dark-band secondary buttons & subtle surfaces | `15.1:1` with surface |
| `--color-iron-muted` | `#4A443E` | Secondary body copy, captions, helper text | `7.5:1` on travertine (AAA) |
| `--color-line` | `#CEC6B8` | `1px` hairline borders (light surfaces) | — |
| `--color-line-dark` | `#3A3532` | `1px` hairline borders (dark panels) | — |
| `--color-brass` | `#9C7638` | **Decorative lines, borders, rules, large marks only** | `3.3:1` on travertine *(never small text)* |
| `--color-brass-ink` | `#7A5A24` | Small brass text & links on light backgrounds | `5.0:1` on travertine (AA) |
| `--color-brass-light` | `#C9A055` | Brass text, labels & hairlines on dark Soot Iron | `7.3:1` on iron (AAA) |
| `--color-oxide` | `#B33A22` | Compare slider handle, weld-seam tip, focus ring (light), active dot | `4.7:1` on travertine (AA) |
| `--color-whatsapp` | `#0E7C3A` | **Reserved exclusively** for WhatsApp CTAs | `5.3:1` with white (AA) |
| `--color-whatsapp-dark` | `#0B632E` | WhatsApp hover/pressed | `7.0:1` with white (AAA) |
| `--color-danger` | `#B91C1C` | Inline form validation errors only | `6.5:1` on surface |

### Hard Contrast Rules
- **On dark Soot Iron (`#191716`):** use **only** `--color-surface` (`#F7F5F0`) or `--color-brass-light` (`#C9A055`) for text. **Never** put `oxide` (`3.0:1`) or `brass` (`4.3:1`) text on dark — graphic marks/lines only.
- **On light Travertine/Surface:** use `--color-brass-ink` for small text, never `--color-brass`.
- **WhatsApp green** appears **only** on WhatsApp action buttons.
- **Focus rings:** crisp `2px` `--color-oxide` on light surfaces, `--color-brass-light` on dark panels, `2px` offset.

---

## 3. Typography (1 Cohesive Foundry Lineage — 2 Families Only)

`Space Grotesk` was drawn directly from `Space Mono`. Pairing them creates unmistakable, unified architectural typography with **zero generic Inter feel** and only **2 font packages** self-hosted via **Astro Fonts API + Fontsource** (Latin subset only — zero Google Fonts DNS calls).

| Role | Font | Package | Size / Weight / Metrics |
| --- | --- | --- | --- |
| Headings, body & UI | **Space Grotesk Variable** | `@fontsource-variable/space-grotesk` | H1 `clamp(2.15rem, 5vw, 3.6rem)` (`700`, `-0.03em`, `1.06`) · H2 `clamp(1.5rem, 3vw, 2.25rem)` (`600`, `-0.02em`, `1.14`) · H3 `1.125rem` (`600`) · Body `1rem` / `16px` min (`400`, `1.58`) |
| Metadata, IDs, steps, specs | **Space Mono** | `@fontsource/space-mono` (`400`, `700`) | `0.75rem` (`12px`), `0.06em` tracking, uppercase, `tabular-nums` — e.g. `P-01`, `JOHAR TOWN · 2026`, `01 — 07` |

**No extra or "deferred" fonts.** Keeping to 2 families protects mobile LCP and keeps the site visually tight.

---

## 4. Layout, Grid & Shape Language

- **Base unit:** `4px`. **Container:** `max-w-[1200px]`, padding `16px` mobile / `24px` tablet / `32px` desktop.
- **Section rhythm:** `56px` mobile / `88px` desktop vertical padding, divided cleanly by `1px border-line` hairlines.
- **Radii:** cut-steel sharpness — `0px-2px` on photos, cards, inputs, dialogs; `3px` on buttons and filter chips. Never rounded-pill SaaS card soup.
- **Elevation:** flat `1px` architectural hairlines. Shadow reserved strictly for the `<dialog>` lightbox.
- **Drafting crosshairs (`+`):** restricted **only** to the Compare Slider frame, Lightbox frame, and the Featured Work section header — **never** stamped on every portfolio card.
- **Photography:** daylight-first real work, strict `aspect-[4/3]` (`CLS = 0`), **zero** overlays, badges, or gradients covering the metalwork. Owner/workshop portraits use `object-cover object-top`.

### Tailwind v4 `@theme` Tokens (`src/styles/global.css`)

```css
@import "tailwindcss";

@theme {
  --color-travertine: #eae4da;
  --color-surface: #f7f5f0;
  --color-iron: #191716;
  --color-iron-soft: #262321;
  --color-iron-muted: #4a443e;
  --color-line: #cec6b8;
  --color-line-dark: #3a3532;
  --color-brass: #9c7638;
  --color-brass-ink: #7a5a24;
  --color-brass-light: #c9a055;
  --color-oxide: #b33a22;
  --color-whatsapp: #0e7c3a;
  --color-whatsapp-dark: #0b632e;
  --color-danger: #b91c1c;

  --font-sans: var(--font-space-grotesk), "Space Grotesk Variable", system-ui, sans-serif;
  --font-mono: var(--font-space-mono), "Space Mono", ui-monospace, monospace;

  --ease-gate: cubic-bezier(0.22, 1, 0.36, 1);
}
```

---

## 5. Icons & Minimal Custom SVGs

- **Icons:** `@lucide/astro` (stroke `1.75px`, `18-24px`, 0 KB client JS) + 1 inline WhatsApp SVG (`20×20`).
- **Custom SVGs (tiny, inline, `< 3 KB` each):**
  - `JaliFrieze.astro` — repeating geometric Lahori lattice band (`1px` strokes) used **once** as the architectural divider before the dark Contact panel + tiny brand mark.
  - `CrosshairMark.astro` — `9×9` `+` drafting tick (Compare Slider, Lightbox, section header only).
  - `GateElevationSvg.astro` — clean Blueprint Ink (`#10253F`) stylized gate linework used *by default* inside `CompareSlider` as the aesthetic "Concept" layer (no fake dimensions); automatically replaced whenever a real `beforeImage` is uploaded in Sanity.

---

## 6. Motion & Transitions (Disciplined & Compositor-First)

**Rules:** one easing curve (`--ease-gate`), GPU-composited properties only (`transform`, `opacity`, `clip-path`), hero always `opacity: 1` on first paint, automatic `@media (prefers-reduced-motion: reduce)` opt-out, zero heavy animation libraries.

| Interaction | Implementation | Duration |
| --- | --- | --- |
| **Page navigation** | Astro built-in `<ClientRouter />` clean crossfade + `transition:persist` on Header & Sticky CTA bar (scripts bind to `astro:page-load`, 1 GA4 pageview per route) | `220ms` |
| **Gallery filtering** | Instant DOM show/hide wrapped in `document.startViewTransition()` | `240ms` |
| **Lightbox open/close** | Native `<dialog>` fade + subtle `scale(0.97 -> 1)` via `@starting-style` | `240ms` |
| **Compare Slider** | Direct pointer/touch/keyboard drag via native `<input type="range">` updating CSS `--pos` (`clip-path: inset(0 calc(100% - var(--pos)) 0 0)`) | `Instant` (user-controlled) |
| **Weld-Seam Timeline** | Continuous vertical seam driven by `transform: scaleY(...)` + `transform-origin: top` using CSS `animation-timeline: view()` (static hairline fallback where unsupported) | `Scrubbed` |
| **Buttons & CTAs** | Clean color shift + subtle `active:scale-[0.985]` press — no sheen sweeps | `150ms` |

*Explicitly dropped for polish & restraint:* double-gate page shutter, staggered card aperture reveals, sliding vernier filter indicator, card-to-lightbox morphs, and button sheen sweeps.

---

## 7. Page Blueprints (Mobile-First, Tight & Trust-First)

### Shared Chrome
- **Header (`56px`, sticky top):** Travertine background + `1px border-b border-line`. Left: geometric Jali brand mark + Soot Iron wordmark. Right: minimal menu button (mobile) or `Gallery`, `Services`, `About`, `Contact` + crisp `Quote` button (desktop).
- **Sticky Mobile Bottom Bar (`< md`, `transition:persist`):** `56px` + `env(safe-area-inset-bottom)`, Soot Iron `#191716` with `border-t border-brass-light/30`: **WhatsApp** (`flex-[1.6]`, `#0E7C3A`, white text) + **Call** (`flex-1`, `#262321`, white text, `border border-line-dark`). `<body>` adds matching bottom padding.
- **Footer (`bg-iron`):** Exact GBP-matching NAP, hours, areas served, quick links. Only `surface` and `brass-light` text.

### 1. `/` — Home (7 Tight Sections — Trust Moved Up)
1. **Hero (Unobstructed):** Clean, full-width daylight photo of the shop's strongest gate/installation (**no frame or overlay covering it**, `loading="eager"`, `fetchpriority="high"`). Directly below on mobile (side-by-side on desktop): bold `Space Grotesk` headline, 1-line Lahore scope statement, primary **WhatsApp for Estimate** + secondary **View Gallery**.
2. **Human Proof Strip (Single Hairline Row):** Small real **owner portrait thumbnail** (`40×40`, `object-top`) beside `Space Mono` facts divided by thin brass ticks: `OWNER-LED SHOP` · `X+ YRS IN LAHORE` · `SITE VISIT FIRST` *(only owner-confirmed numbers)*.
3. **Featured Work + Category Index (No Duplicate Grids):**
   - **One** crisp `4:3` photo grid (4–6 featured projects, 2-col mobile / 3-col desktop, title + `AREA · YEAR` mono meta below each photo).
   - Directly underneath: **6 compact typographic category rows** (`01 Gates`, `02 Grills & Windows`, `03 Railings & Stairs`, `04 Shades`, `05 Furniture`, `06 Repairs` with project count + `→` arrow deep-linking to `/gallery?category=...`) — clean, scannable, zero second photo grid.
4. **Owner & Verified Reviews (Elevated Early):** Compact trust band pairing the **owner + workshop snapshot** (link to `/about`) with 3–5 `permissionConfirmed: true` customer quotes and Google Reviews link once live.
5. **Workshop Build Log / Compare Slider:** Single showstopper interactive section (`CompareSlider.astro`) with drafting crosshairs on the outer corners only: drag/tap to slide between *Concept Linework* (no fake dimensions; upgrades automatically to a real *Before / Fabrication* photo once added) and the *Finished Gate*. One crisp visual moment for aesthetics and trust.
6. **How It Works (Weld-Seam Timeline):** Compact `01-07` process steps with GPU `scaleY` seam filling on scroll + link to `/services`.
7. **Lahori Jali Frieze → Dark Soot Iron Closing Contact Band:** The signature perforated CNC jali horizontal divider introduces the `#191716` Contact block with `brass-light` hairlines, exact address/hours, **Send Quote Details** (`/contact#quote`), and WhatsApp CTA.

### 2. `/gallery` — Filterable Portfolio
- **Accessible filter bar:** `role="group" aria-label="Filter projects by category"`, horizontal scroll on mobile, **`min-h-[44px]`** tap targets, `aria-pressed="true|false"` per chip (active chip flips to `iron` bg + `surface` text), visible `2px` `oxide` focus ring, and `aria-live="polite"` result count announcement (`"Showing 6 Gate projects"`).
- Crisp `4:3` photo grid with `Space Mono` `ID · AREA · YEAR` metadata below each photo.
- Native `<dialog>` lightbox with outer drafting crosshairs, prev/next buttons (for `extraImages[]`), project note, and **"Ask about similar work on WhatsApp"** CTA prefilled with the project title.

### 3. `/services` — Services & Process
- Plain-English service list (one crisp row per service + deep-link to filtered `/gallery`).
- Full `01-07` **Weld-Seam Timeline** (Estimate → Site Visit & Measurements → Final Price → Advance → Fabrication → Installation → Final Payment).
- **"What Affects the Price"** grid (Material gauge, Size, Design complexity, Finish/paint, Site installation) with explicit note that **prices are quoted after seeing size and photo — no public prices**.

### 4. `/about` — Shop, Craft & Warranty
- Full real **owner photo** + short intro in the owner's voice.
- Real **workshop photo** + years in business + build log note (how welds, primer, and paint are checked).
- **Quality & Warranty Promise** panel (`border-l-2 border-oxide` on `surface`).
- **Areas Served in Lahore** (`Space Mono` tag grid).

### 5. `/contact` — NAP, Map & Quote Form
- Dark Soot Iron quick-contact card (`surface` + `brass-light` text only): exact GBP-matching address, hours, `tel:`, `wa.me`, and **"Open in Google Maps"** (`directions_click`).
- **Static Map Facade:** lightweight card loading the Google Maps `<iframe>` only on user tap.
- **Quote Form (`#quote`):** `48px` tall inputs on `surface`, clear persistent labels (`Item*`, `Area in Lahore*`, `Approximate size`, `When needed`, `Note`), reminder line (*"Opens WhatsApp with your details filled in — please attach a photo there"*), and WhatsApp submit button.

### 6. `/404`
- Clean `404` in `Space Mono`, 1-line note, links to Home, Gallery, and WhatsApp.

---

## 8. Core Component Inventory

```text
src/components/
├── Header.astro          # Travertine bar + minimal Jali brand mark + drawer
├── Footer.astro          # Soot Iron NAP footer (surface + brass-light text)
├── StickyCtaBar.astro    # Mobile bottom WhatsApp + Call bar (persisted)
├── JaliFrieze.astro      # Signature geometric divider band (used once per page)
├── CrosshairMark.astro   # + tick (CompareSlider, Lightbox, section header only)
├── CompareSlider.astro   # Native range-backed drag/tap/keyboard before→after
├── ProjectCard.astro     # Clean 4:3 photo + mono metadata underneath
├── GalleryGrid.astro     # Accessible 44px filter bar + view-transition grid
├── Lightbox.astro        # Native <dialog> + prev/next + WhatsApp CTA
├── ProcessTimeline.astro # 01-07 steps + GPU scaleY weld-seam line
├── TestimonialCard.astro # Verified quote + area (+ optional photo)
├── MapFacade.astro       # Click-to-load Maps embed + directions link
└── QuoteForm.astro       # Plain TS validation -> prefilled wa.me link
```

Every interactive component specifies **default, hover, active, focus-visible (`2px`), disabled, and empty state**.

---

## 9. Explicit Anti-Patterns (Cut & Forbidden)

- No full dark-mode site, glowing sparks, neon accents, or floating circular chat bubbles.
- No Jali patterns, badges, or dark gradients covering actual metalwork photos.
- No scroll-scrubbing on interactive drag sliders (touch conflict).
- No invented millimeter/foot dimensions or unconfirmed timelines/years.
- No generic `Inter`, extra font families, rounded-pill SaaS card soup, or heavy JS animation libraries.
- No `oxide` or `brass` small text failing AA contrast; no Urdu/RTL; no public prices.

---

## 10. Design Execution Plan

1. **Optional pattern check (Mobbin):** Pull 2–3 mobile references for filterable photo gallery and short quote forms.
2. **Visual screens (Stitch):** Upload this locked `docs/DESIGN.md` (`design-md`) and generate mobile (`390px`) screens via `explore-designs` for **Home**, **Gallery (+ lightbox)**, **Services (weld-seam)**, and **Contact (#quote)**.
3. **Pre-code audit (Stitch):** Run `design-critique` and refine via `edit-design` before coding.
4. **Build (`design-to-code`):** Astro 7 + Tailwind v4 + `@fontsource-variable/space-grotesk` + `@fontsource/space-mono` + `@lucide/astro`.
5. **Live QA (Chrome DevTools):** Verify contrast, `44px` tap targets, `aria-pressed` / `aria-live`, keyboard compare slider (`a11y-debugging`), LCP/CLS (`debug-optimize-lcp`), and Lighthouse mobile **≥ 90** (aiming for 95+) on Home, Gallery, and Contact.
