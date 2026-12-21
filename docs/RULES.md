# Project Rules

Binding rules for every change in this repository. Read before writing code or content.

## 1. Sources of Truth

If anything conflicts, follow this order:
1. [docs/PRD.md](./docs/PRD.md) — scope, features (F1–F12), acceptance criteria, metrics
2. [docs/TECHSTACK.md](./docs/TECHSTACK.md) — locked stack and repo layout
3. [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — data model, contracts, budgets, hosting, QA gates
4. [docs/DESIGN.md](./docs/DESIGN.md) — colors, typography, layout, motion, accessibility

## 2. Scope & Content

- **Version 1 only:** 5 pages (`/`, `/gallery`, `/services`, `/about`, `/contact`) plus `/404`. Any new page, form field, or tool goes on the *Later* list unless something of equal size is removed.
- **Plain, simple English only.** No Urdu, no RTL layout, no language switcher.
- **Never publish prices** or build a price calculator. Explain what affects price instead (material, size, design, finish, installation).
- **Never invent business facts:** no fake millimeter/foot dimensions, years in business, warranties, timelines, testimonials, addresses, or phone numbers. Use clear placeholders until confirmed by the owner.
- **Testimonials** render only when `permissionConfirmed === true`.
- **NAP consistency:** business name, address, phone, WhatsApp, and hours must come from `siteSettings` in Sanity and match Google Business Profile word for word.
- **Real photos only** in production — no stock blacksmiths, sparks, or AI-generated gates. Leave out house numbers and faces without permission.

## 3. Stack & Dependencies

- **Locked stack:** Astro 7 (`output: 'static'`) + TypeScript, Tailwind CSS v4, Sanity Free (isolated inside `studio/`), Cloudflare Workers with Static Assets, Biome, Playwright.
- **Allowed UI/asset packages:** `@fontsource-variable/space-grotesk`, `@fontsource/space-mono`, `@lucide/astro`, `@astrojs/sitemap`, Sanity client/image-url packages.
- **No new dependencies without explicit approval.** Versions pinned.
- **Forbidden:** React/Vue/Svelte runtimes on the site, UI component libraries (shadcn React, MUI, Chakra), animation libraries (GSAP, Framer Motion, Three.js, Lottie), custom backends, databases, form-submission APIs, auth/accounts, or online payments.
- **Separate `studio/` package:** do not mix Sanity Studio React/Vite deps into root `package.json`.

## 4. Architecture & Code

- **Canonical URLs:** `trailingSlash: 'never'` in Astro, aligned with Cloudflare (`html_handling: "drop-trailing-slash"`) and sitemap.
- **Build-time CMS reads only:** fetch Sanity (`apicdn.sanity.io`) inside `src/lib/sanity.ts` during `astro build`. Never call Sanity's GROQ API from the browser.
- **Fail fast on broken config:** `astro build` must fail if required `siteSettings` fields (`businessName`, `phone`, `whatsapp`, `address`, `hours`, `heroImage`) are missing.
- **Normalize phone/WhatsApp once** at build time (`92...` digits for `wa.me/`, `+92...` for `tel:`).
- **Progressive enhancement:** navigation, `tel:`, `wa.me`, and gallery image links must work without JavaScript.
- **Client JS budget:** keep custom JS `< 5 KB` gzipped. No third-party lightbox or form libraries.
- **ClientRouter discipline:** bind page scripts to `astro:page-load` (not `DOMContentLoaded`), persist `Header` and `StickyCtaBar` with `transition:persist`, attach delegated listeners once, and send exactly one GA4 pageview per route change.
- **Privacy & analytics:** zero form data sent to any server. GA4 `data-track` events (`whatsapp_click`, `call_click`, `quote_submit`, `directions_click`, `gallery_filter`) carry **no** names, phone numbers, or free-text notes.
- **Maps performance:** never embed an eager Google Maps `<iframe>` on initial load. Use the click-to-load `MapFacade` on `/contact`.
- **Secrets:** never commit `.env`, API keys, or write tokens. Public build/client vars only (documented in `.env.example`).
- **Headers & caching:** immutable cache for `/_astro/*`, `max-age=0, must-revalidate` for HTML, security headers in `public/_headers`.

## 5. Design, Motion & Accessibility

- **Colors:** use only the tokens defined in [docs/DESIGN.md](./docs/DESIGN.md).
  - Reserve `--color-whatsapp` (`#0E7C3A`) **exclusively** for WhatsApp CTAs.
  - On dark Soot Iron (`#191716`), use **only** `--color-surface` (`#F7F5F0`) or `--color-brass-light` (`#C9A055`) for text — **never** `oxide` or `brass` text.
  - On light Travertine/Surface, use `--color-brass-ink` (`#7A5A24`) for small text — **never** `--color-brass` (`#9C7638`).
- **Typography:** `Space Grotesk Variable` + `Space Mono` only (Latin subset). Body text minimum `16px`. Do not add extra fonts.
- **Unobstructed photos:** strict `aspect-[4/3]` (`CLS = 0`), daylight-first, no dark overlays, badges, or Jali frames covering metalwork photos.
- **3 signature moments only:**
  1. `JaliFrieze` divider band once before the dark Contact panel (+ tiny brand mark)
  2. `CompareSlider` using native `<input type="range">` (drag/tap/keyboard — **no scroll-scrubbing**)
  3. `ProcessTimeline` weld-seam using compositor-only `transform: scaleY(...)`
- **No decorative bloat:** no button sheen sweeps, no double-gate page shutters, no staggered aperture reveals, no sliding vernier indicators, no card-to-lightbox morphs, no crosshairs on every card, no floating chat bubbles, no glowing sparks.
- **Motion safety:** one easing curve (`--ease-gate`), GPU-composited properties only (`transform`, `opacity`, `clip-path`), hero always `opacity: 1` on first paint, honor `prefers-reduced-motion`.
- **A11y minimums:** `48px` sticky mobile CTA targets, `min-h-[44px]` filter chips with `role="group"`, `aria-pressed`, `aria-live="polite"` result count, and visible `2px` focus rings (`oxide` on light, `brass-light` on dark).

## 6. Verification Gates (Required Before Deploy)

Never skip verification, even under time pressure:
1. **Static:** `npx astro check`, `npx biome check .`, and `npm run build` pass with zero errors.
2. **Smoke (Playwright, `390×844`):** all 5 pages render with zero console/page errors; sticky `wa.me/92...` and `tel:+92...` present on every page; gallery filter updates cards and `?category=`; lightbox opens and closes on `Escape`; quote form enforces required `item`/`area` and emits the expected `wa.me` URL.
3. **Production:** Lighthouse mobile **≥ 90** (Performance, Accessibility, Best Practices, SEO) on `/`, `/gallery`, and `/contact`; all 5 GA4 events fire **once each** in DebugView; real-phone WhatsApp/dialer test passes.
