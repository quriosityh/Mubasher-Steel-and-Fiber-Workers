# Build Task Plan

Execution checklist for the Lahore metalwork website, ordered by the 4 phases and 3 verification gates in [docs/PRD.md](./docs/PRD.md). Every task traces back to [RULES.md](./RULES.md), [docs/TECHSTACK.md](./docs/TECHSTACK.md), [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md), and [docs/DESIGN.md](./docs/DESIGN.md).

**Rule:** Do not advance past a Gate until every item in it passes. If time runs short, cut from *Post-Launch / Later* — never from verification.

---

## Pre-Build: Accounts & Owner Content (Can Run in Parallel)

Use clearly marked placeholders in Sanity during build; swap real values in before launch. Never invent business facts.

- [ ] **Owner inputs:** business name, logo (or confirm plain wordmark), phone, WhatsApp number, exact address, hours, areas served (must match Google Business Profile word for word)
- [ ] **Copy & proof:** plain-English services summary, confirmed process steps (timelines only if owner stands behind them), quality & warranty statement in owner's words, 3–5 testimonials with written permission (`permissionConfirmed: true`)
- [ ] **Photos:** best 15–20 finished job photos sorted by the 6 categories, real owner photo, real workshop photo (no house numbers or faces without permission)
- [ ] **Free accounts (owner as owner/admin):** GitHub, Cloudflare, Sanity, Google (GA4, Search Console, Business Profile), Microsoft Clarity, WhatsApp Business app (quick replies + away message)
- [ ] **Baseline count:** record last month's WhatsApp/call inquiry count + run the 20-minute search & Google Trends check (Pakistan) from [docs/PRD.md](./docs/PRD.md)

---

## Phase 1 — Foundation *(Day 1 Morning)*

- [ ] Initialize Git repo and commit `.gitignore` + `.env.example` (`PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET`, `PUBLIC_GA_MEASUREMENT_ID`, `PUBLIC_CLARITY_ID`, `PUBLIC_SITE_URL`)
- [ ] Scaffold **Astro 7** (`output: 'static'`, `trailingSlash: 'never'`, strict TypeScript) with `@astrojs/sitemap`, Tailwind CSS v4 Vite plugin, Biome, and Playwright
- [ ] Install allowed UI/asset packages only (pinned versions): `@fontsource-variable/space-grotesk`, `@fontsource/space-mono`, `@lucide/astro`, `@sanity/client`, `@sanity/image-url`
- [ ] Configure `src/styles/global.css` with the exact Tailwind v4 `@theme` tokens, `--ease-gate`, reduced-motion rules, and `2px` focus rings (`oxide` on light, `brass-light` on dark)
- [ ] Configure `public/_headers` (immutable `/_astro/*`, revalidate HTML, security headers), `public/robots.txt`, and `wrangler.jsonc` (`assets.directory: "./dist"`, `html_handling: "drop-trailing-slash"`, `not_found_handling: "404-page"`)
- [ ] Set up isolated **`studio/`** package (`studio/package.json` — separate from root deps) with Sanity Free project and the 3 schemas:
  - [ ] `siteSettings` singleton (contact/NAP, hours, service areas, years, hero/owner/workshop photos, quality/warranty, optional `googleReviewsUrl`, `services[]`, `processSteps[]`, `pricingFactors[]`)
  - [ ] `project` collection (`title`, 6-value `category` enum, `area`, `year`, `featured`, `coverImage` with hotspot + required `alt`, optional `beforeImage`, `extraImages[]` max 5, optional `note`)
  - [ ] `testimonial` collection (`authorLabel`, `area`, `quote`, optional `projectImage`, `permissionConfirmed`)
- [ ] Seed placeholder/initial data in Sanity (or confirm real data) and deploy Studio via `npx sanity deploy`
- [ ] Build `src/lib/sanity.ts` (build-time `apicdn.sanity.io` GROQ fetch, fail-fast validation for required `siteSettings` fields, `whatsappDigits`/`telHref` normalization, `urlFor` WebP/AVIF `srcset` helper preserving `width`/`height`)
- [ ] Build `src/lib/whatsapp.ts` (`buildWhatsAppUrl`, greeting, project inquiry, and quote message builders)
- [ ] Build `src/lib/analytics.ts` (single delegated `data-track` click listener + explicit `quote_submit` helper sending `{ item, area }` only, zero PII, safe `window.gtag?.` guard, 1 pageview per `ClientRouter` route change)
- [ ] Build `src/layouts/BaseLayout.astro`: `<head>` SEO/OG/canonical/JSON-LD (`LocalBusiness` from `siteSettings`), Astro `<ClientRouter />`, deferred GA4 + Clarity tags, `Header.astro`, `Footer.astro`, and `StickyCtaBar.astro` (`transition:persist`, `48px+` targets, `safe-area-inset-bottom`, matching body padding) — **F1, F10, F11**

### Gate 1 — Foundation Ready
- [ ] `npx astro check` passes with 0 errors
- [ ] `npx biome check .` passes with 0 errors
- [ ] `npm run build` succeeds and fails cleanly when a required `siteSettings` env/field is missing
- [ ] Base layout renders with sticky WhatsApp (`wa.me/92...`) and Call (`tel:+92...`) bar at `390×844`

---

## Phase 2 — Pages, Signature Moments & Features *(Day 1 Afternoon – Day 2 Morning)*

- [ ] Build small inline SVG primitives (`< 3 KB` each): `JaliFrieze.astro`, `CrosshairMark.astro`, `GateElevationSvg.astro` (clearly stylized, zero fake dimensions)
- [ ] Build reusable components: `ProjectCard.astro` (strict `aspect-[4/3]`, unobstructed photo, mono meta underneath), `TestimonialCard.astro` (`permissionConfirmed === true` only), `ProcessTimeline.astro` (`01–07`, GPU `transform: scaleY(...)` weld-seam), `CompareSlider.astro` (native `<input type="range">` drag/tap/keyboard, **no scroll-scrub**; defaults to `GateElevationSvg`, upgrades automatically if `beforeImage` is set)
- [ ] **`/` Home (7 sections, trust-first):**
  - [ ] Unobstructed daylight hero (`loading="eager"`, `fetchpriority="high"`, `opacity: 1`) + WhatsApp & View Gallery CTAs
  - [ ] Human proof strip with real owner avatar thumbnail + `Space Mono` facts
  - [ ] Single Featured Work grid (4–6 cards) + 6 compact typographic category index rows linking to `/gallery?category=...` (no duplicate photo grid)
  - [ ] Owner & verified reviews band (with GBP reviews link hidden cleanly if `googleReviewsUrl` is empty)
  - [ ] `CompareSlider` showcase (`Concept linework → Finished build` or real `beforeImage`)
  - [ ] Compact `ProcessTimeline` summary + link to `/services`
  - [ ] `JaliFrieze` divider → dark Soot Iron closing Contact band (`surface` + `brass-light` text only)
- [ ] **`/gallery` — F2:** `GalleryGrid.astro` (accessible `role="group"`, `min-h-[44px]` chips, `aria-pressed`, `aria-live="polite"` result count, `?category=` URL sync via `history.replaceState`, `document.startViewTransition()`), plus `Lightbox.astro` (native `<dialog>`, `@starting-style`, prev/next for `extraImages[]`, `"Ask about similar work on WhatsApp"` CTA, non-JS image URL fallback)
- [ ] **`/services` — F5:** plain-English service list linking to filtered `/gallery`, full `01–07` `ProcessTimeline`, and "What Affects the Price" section (explicitly zero public prices)
- [ ] **`/about` — F6, F8:** owner photo (`object-top`), workshop photo, years in business, build/check standards, quality & warranty promise panel, areas served in Lahore (`Space Mono` tags)
- [ ] **`/contact` — F3, F7:** dark Soot Iron NAP card (`surface` + `brass-light` text only) + `directions_click` link, click-to-load `MapFacade.astro` (zero eager `<iframe>`), and `QuoteForm.astro` (`item*`, `area*`, `size`, `when`, `note`, photo reminder line, HTML5 validation → prefilled `wa.me` URL + `quote_submit`)
- [ ] **`/404`:** clean `Space Mono` recovery page with Home, Gallery, and WhatsApp links

### Gate 2 — Feature Complete on Mobile
- [ ] All 5 pages + `/404` match [docs/DESIGN.md](./docs/DESIGN.md) and pass zero-JS link/dialer/WhatsApp fallback check
- [ ] Write & pass `tests/smoke.spec.ts` (Playwright at `390×844`):
  - [ ] All 5 pages render with zero console/page errors
  - [ ] Sticky `wa.me/92...` and `tel:+92...` links present on every page
  - [ ] Gallery filter narrows cards, sets `aria-pressed`, announces count, and syncs `?category=`
  - [ ] Lightbox opens on card tap and closes on `Escape`
  - [ ] Quote form blocks missing `item`/`area` and generates valid encoded `wa.me` URL when filled
  - [ ] `CompareSlider` responds to keyboard arrows and touch drag without page-scroll conflict

---

## Phase 3 — SEO, Analytics & Performance Verification *(Day 2 Afternoon)*

- [ ] Confirm unique Lahore + service `<title>`, `<meta name="description">`, canonical URL, `1200×630` `og:image`, and `alt` text on every image — **F10**
- [ ] Verify `@astrojs/sitemap` output, `public/robots.txt`, and `LocalBusiness` JSON-LD matches visible NAP word for word — **F10**
- [ ] Verify all 5 GA4 events (`whatsapp_click`, `call_click`, `quote_submit`, `directions_click`, `gallery_filter`) fire **once each** in GA4 DebugView (including after `<ClientRouter />` navigations) with zero PII — **F11**
- [ ] Confirm Microsoft Clarity loads non-blocking and Google Search Console sitemap is ready to submit
- [ ] Audit contrast (`surface`/`brass-light` only on dark, `brass-ink` on light), focus rings, tap targets (`44px`/`48px`), `prefers-reduced-motion`, and LCP/CLS in Chrome DevTools — **F12**
- [ ] Test custom JS bundle size (`< 5 KB` gzipped) and hero/thumbnail image weights (hero `< 100 KB`, thumbs `< 50 KB`)

### Gate 3 — Ready to Ship
- [ ] `npx astro check`, `npx biome check .`, `npm run build`, and Playwright smoke tests all green
- [ ] Lighthouse mobile **≥ 90** on Performance, Accessibility, Best Practices, and SEO for `/`, `/gallery`, and `/contact` — **F12**
- [ ] Real-phone test (low/mid-end Android if available): scrolling, filter chips, `CompareSlider`, WhatsApp handoff, dialer, and map facade

---

## Phase 4 — Launch & Handover *(Day 2 End)*

- [ ] Connect Git repo to **Cloudflare Workers with Static Assets** (`wrangler.jsonc`), set production env vars, run first live deploy
- [ ] Configure **Sanity publish-only webhook** → Cloudflare build hook; verify adding a test project publishes live within minutes without touching code — **F9**
- [ ] Connect custom domain (or confirm initial free subdomain) + verify HTTPS and `www`/non-`www` canonical redirect
- [ ] Submit sitemap in Google Search Console; add live site URL (and later `googleReviewsUrl`) to Google Business Profile
- [ ] Write 1-page **`README.md`** for the owner: 3 tasks (add a project, change phone number, edit a line of text), account list, and renewal dates
- [ ] Do a quick walkthrough with the owner/Hajra + set up the manual lead-tracking sheet (`new`, `estimate sent`, `site visit`, `won`, `lost`, `ghosted`) and weekly photo habit
- [ ] Remove any temporary placeholders or test project from Sanity and re-run a quick live check

---

## Post-Launch / Later *(Out of Scope for V1)*

- [ ] Add `googleReviewsUrl` in Sanity once Google Business Profile finishes verification (and embed reviews widget later)
- [ ] Replace `GateElevationSvg` with a real `beforeImage` (old gate or mid-fabrication weld photo) on a featured project
- [ ] Before/after gallery expansion, short work videos, FAQ page, design-ideas SEO pages
- [ ] Revive Facebook page with the same weekly job photos
- [ ] Monthly 15-minute maintenance check + 10-line summary report + periodic `npx sanity dataset export` backup
