# Architecture

System architecture for the Lahore metalwork website defined in [PRD.md](./PRD.md) using the stack locked in [TECHSTACK.md](./TECHSTACK.md).

**Design principle:** push all work to **build time** and the **edge CDN**. Visitors receive pure static HTML/CSS with minimal vanilla TypeScript; the owner edits content in a hosted CMS; nothing runs on a server that can crash, leak data, or exceed free-tier limits.

---

## 1. System Topology

Two completely decoupled paths: visitors never touch Sanity's API, and Sanity publishes never touch visitor traffic until a verified static build finishes.

```mermaid
flowchart LR
    subgraph Publish["Publish Path (Owner / Hajra)"]
        Owner["Phone or Desktop"] --> Studio["Sanity Studio (hosted)"]
        Studio --> Lake["Sanity Content Lake (public dataset)"]
        Lake -- "Publish webhook" --> CFBuild["Cloudflare Build Hook"]
        CFBuild -- "GROQ fetch (apicdn)" --> Astro["Astro 7 Static Build"]
        Astro --> Assets["Static dist/"]
    end

    subgraph Runtime["Read Path (Visitor)"]
        Assets --> Edge["Cloudflare Workers Static Assets"]
        Edge -- "HTML, CSS, <5KB JS" --> Browser["Mobile Browser"]
        Lake -- "Image CDN (WebP/AVIF)" --> Browser
        Browser -- "wa.me / tel: / Maps" --> External["WhatsApp / Dialer / Maps"]
        Browser -. "Async events (no PII)" .-> Telemetry["GA4 + Clarity"]
    end
```

### Key Boundaries & Why They Exist

- **Build-time CMS reads only:** Astro queries `apicdn.sanity.io` during `astro build` (~3 requests per build). Visitors never call Sanity's GROQ API directly, so traffic spikes can never hit Sanity's API quota or expose latency.
- **Runtime images from Sanity CDN:** Phone uploads (3-6 MB each) are transformed on the fly via Sanity's image URL builder (`auto=format`, `fit=max`, capped widths, `q=75`) into ~40-90 KB WebP/AVIF files. This keeps Git clean and preserves Sanity's 100 GB/mo free bandwidth budget.
- **Zero-secret frontend:** The dataset is public and read-only. No write tokens, no API secrets, and no server functions exist anywhere in `dist/`.
- **Separate `studio/` package:** `studio/` has its own `package.json` and deploys via Sanity CLI (`npx sanity deploy`) to a hosted `*.sanity.studio` URL. This prevents Sanity's React/Vite dependencies from conflicting with Astro 7 / Vite 8 and keeps the site repo light.

---

## 2. Data Model (Sanity Schema)

Keep the schema to **3 document types** so the editing sidebar stays obvious for a non-technical owner:

| Document | Cardinality | Fields & Constraints |
| --- | --- | --- |
| `siteSettings` | Singleton | `businessName`, `tagline`, `phone`, `whatsapp`, `address`, `mapsUrl`, `mapsCoords`, `hours`, `serviceAreas[]`, `yearsInBusiness`, `heroImage`, `ownerPhoto`, `workshopPhoto`, `qualityPromise`, `warrantyNote`, `googleReviewsUrl` (optional until GBP verified), `services[]` (title, slug, summary, categoryKey), `processSteps[]` (title, description, timelineNote?), `pricingFactors[]` |
| `project` | Collection | `title`, `category` (enum: `gates`, `grills-windows`, `railings-stairs`, `shades`, `furniture`, `repairs`), `area` (e.g. `"Johar Town, Lahore"`), `year` (integer, 2000-current), `featured` (bool), `coverImage` (hotspot + required `alt`), `beforeImage` (optional before/in-progress photo for the Compare Slider), `extraImages[]` (max 5, optional), `note` (optional 1-line text) |
| `testimonial` | Collection | `authorLabel` (name or `"Homeowner"`), `area`, `quote`, `projectImage` (optional), `permissionConfirmed` (bool — must be `true` to render) |

**Deliberate simplification:** `services[]`, `processSteps[]`, and `pricingFactors[]` live inside `siteSettings` as ordered arrays instead of separate document collections. They rarely change and keeping them together cuts editing clutter.

### Build-Time Data Contract (`src/lib/sanity.ts`)

Every build validates critical data before emitting HTML so broken content never ships silently:

1. Fetch `siteSettings`, `projects` (ordered by `year desc, _createdAt desc`), and `testimonials` (filtered by `permissionConfirmed == true`).
2. **Fail the build** if required `siteSettings` fields are missing (`businessName`, `phone`, `whatsapp`, `address`, `hours`, `heroImage`).
3. **Normalize `whatsapp` and `phone`** once at build time:
   - `whatsappDigits`: digits-only international format (e.g. local `0300-1234567` → `923001234567`) so `https://wa.me/<digits>` never breaks.
   - `telHref`: clean `tel:+923001234567`.
4. **Sanity image helper (`urlFor`)**: generates `src`, `srcset` (`400w`, `640w`, `960w`, `1280w`), and preserves `width`/`height` from Sanity asset metadata to prevent layout shifts (CLS = 0). Resized Sanity CDN URLs also strip camera EXIF/GPS metadata, protecting customers' home privacy.
5. **Empty-state resilience:** An empty category or zero verified reviews renders a clean fallback (e.g., hidden review link until `googleReviewsUrl` is set), never a broken section.

---

## 3. Routing & Page Architecture

Canonical URL policy: **`trailingSlash: 'never'`** in Astro, matching Cloudflare static asset handling (`html_handling: "drop-trailing-slash"`) and `@astrojs/sitemap` so every page has exactly one URL with zero redirect hops.

| Route | Purpose | Key Data & Modules |
| --- | --- | --- |
| `/` | Convert search/Maps visitors fast | Hero (best work + WhatsApp/Call), 4-6 `featured` projects, services summary, process snapshot, testimonials + GBP link |
| `/gallery` | Proof of work & deep-linkable portfolio | All projects pre-rendered in HTML; filter chips sync `?category=<slug>`; native `<dialog>` lightbox + "Ask about similar work" WhatsApp CTA |
| `/services` | Explain work, process & pricing factors | `services[]` (linking to `/gallery?category=...`), `processSteps[]`, `pricingFactors[]` (no prices) |
| `/about` | Build trust with real people & workshop | Owner photo, workshop photo, years in business, quality & warranty promise, areas served |
| `/contact` | NAP match + quote form + directions | Exact GBP-matching Name/Address/Phone, hours, WhatsApp/Call, **static map card facade** (loads Google Maps iframe only on click), `#quote` form |
| `/404` | Clean recovery | Message + links to Home, Gallery, and WhatsApp |

### Progressive Enhancement Rule

Every core task works **even if JavaScript fails or is blocked**:
- Navigation, `tel:` links, and `wa.me` CTAs are plain `<a>` elements.
- `/gallery` renders all project cards in static HTML; JS only enhances instant category filtering and `<dialog>` zoom (clicking a thumbnail falls back to the image URL if JS doesn't run).
- `#quote` form uses HTML5 `required` attributes and clear labels; JS intercepts submit to compose the prefilled `wa.me` URL.

---

## 4. Client-Side Modules (`< 5 KB` gzipped total)

No React, no state library, no third-party lightbox or form libraries.

### `src/lib/whatsapp.ts` (Pure Functions)
- `buildWhatsAppUrl(digits: string, message: string): string`
- `buildGreetingMessage(businessName: string): string`
- `buildProjectInquiryMessage(title: string, area?: string): string`
- `buildQuoteMessage(input: QuoteInput): string` — formats item, area, approximate size, timeline, optional note, plus the reminder: *"Please attach a photo of the space or a reference design."*

### `src/lib/analytics.ts` (Single Delegated Listener)
- One `document.addEventListener('click', ...)` listener inspecting `data-track` attributes (`whatsapp_click`, `call_click`, `directions_click`, `gallery_filter`).
- `quote_submit` fires explicitly on valid quote form submit with **only** `{ item, area }` (never names, phone numbers, or free-text `note`).
- Every call is guarded (`window.gtag?.(...)`) and non-blocking so adblockers or slow networks never delay opening WhatsApp or the dialer.

### Gallery Controller (shipped on `/gallery` only)
- Filters pre-rendered `<article data-category="...">` nodes in place — zero fetches, instant response.
- Reads `?category=` on load and writes updates via `history.replaceState` so links from `/services` and shared links land pre-filtered.
- Uses native `<dialog>` for the lightbox: built-in focus trap, backdrop, `Escape` handling, and `ArrowLeft`/`ArrowRight` navigation. High-res (`1280w`) image URL is assigned only when a photo is opened.

---

## 5. Performance, SEO & Layout Budgets

Designed to hit **Lighthouse mobile 90+** on Home, Gallery, and Contact on mid/low-end Android phones.

| Resource | Budget | Enforcement |
| --- | --- | --- |
| HTML (compressed) | < 30 KB / page | Static Astro output, minimal DOM |
| CSS (compressed) | < 15 KB | Tailwind v4 purged tokens only |
| Custom JS (gzipped) | < 5 KB | Vanilla TS; gallery script scoped to `/gallery` |
| Fonts | 2 self-hosted Latin families (~50-70 KB total) | `Space Grotesk Variable` + `Space Mono` via Astro Fonts API + Fontsource |
| Page transitions | Built-in `<ClientRouter />` | Smooth navigation + `transition:persist`; scripts bind to `astro:page-load` |
| Hero LCP image | < 100 KB WebP/AVIF | `loading="eager"`, `fetchpriority="high"`, `width`/`height` set, `max 800w` mobile |
| Gallery thumbnails | < 50 KB WebP/AVIF | `loading="lazy"`, `decoding="async"`, `aspect-[4/3]` (CLS = 0), responsive `srcset` |
| Google Maps embed | 0 KB on initial load | Static clickable facade on `/contact`; iframe injected only on user tap |
| Clarity / GA4 | Non-blocking | Deferred script load; initialize Clarity on idle or first interaction if TBT rises |

### Mobile Ergonomics
- Fixed bottom sticky CTA bar (WhatsApp primary, Call secondary), `min-h-12` (48px) tap targets, `pb-[env(safe-area-inset-bottom)]` safe-area handling, matching bottom padding on `<body>` so footer links are never covered.

### SEO & WhatsApp Link Previews
- Single `siteSettings` source feeds visible Contact/Footer NAP **and** `LocalBusiness` JSON-LD so data cannot drift from Google Business Profile.
- Every page sets `<title>`, `<meta name="description">`, and Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`). Indexable production pages also set a canonical URL; 404 and explicitly disabled preview builds are `noindex` and omit the canonical. A crisp `1200x630` `og:image` from Sanity makes shared links in WhatsApp groups look trustworthy (key for Lahore referrals and architects).
- `src/pages/robots.txt.ts` + `@astrojs/sitemap` pointing to the configured canonical domain.
  Production builds require an HTTPS `PUBLIC_SITE_URL`; `PUBLIC_SITE_INDEXING=false` marks temporary
  preview builds `noindex` and omits the sitemap reference. Cloudflare-hosted URLs can be canonical
  production URLs when configured as the primary site.

---

## 6. Hosting, Caching, Security & Privacy

### Cloudflare Configuration (`wrangler.jsonc`)
- Serves `./dist` via **Cloudflare Workers with Static Assets** (free plan, unlimited static bandwidth, 0 Worker CPU invocations for static files).
- `not_found_handling: "404-page"` and `html_handling: "drop-trailing-slash"`.

### HTTP Headers (`public/_headers`)
- `/_astro/*` → `Cache-Control: public, max-age=31536000, immutable`
- `/*.html` and `/` → `Cache-Control: public, max-age=0, must-revalidate` (so Sanity publish updates appear immediately)
- Global security headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.

### Publish Webhook Hygiene
- Sanity webhook fires **only on `publish` actions** (not every draft keystroke), triggering the Cloudflare build hook.
- **Note on batch uploads:** if adding 10 photos in one session, upload them as drafts first or expect a few sequential builds — Cloudflare Pages/Workers handles queued builds cleanly, and the live site stays up until each new build succeeds.

### Privacy & Environment Variables
- `.env.example` committed; real `.env` gitignored.
- Public build/client vars only: `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET`, `PUBLIC_GA_MEASUREMENT_ID`, `PUBLIC_CLARITY_ID`, `PUBLIC_SITE_URL`.
- No user-submitted form data touches a server or analytics payload.
- Sanity content backed up periodically via `npx sanity dataset export`.

---

## 7. Verification Pipeline (Gates)

Every change and launch milestone passes these checks in order:

1. **Static checks (Gate 1):** `npx astro check` + `npx biome check .` + `npm run build` (also validates `siteSettings` contract).
2. **Smoke tests (Gate 2):** Playwright (`tests/smoke.spec.ts`) on mobile viewport (390×844):
   - All 5 pages render with zero console/page errors.
   - Sticky WhatsApp (`wa.me/92...`) and Call (`tel:+92...`) links present on every page.
   - Gallery category filter narrows visible cards and syncs `?category=`.
   - Lightbox opens on card tap, closes on `Escape`.
   - Quote form blocks missing `item`/`area` and builds the expected encoded `wa.me` URL when valid.
3. **Production checks (Gate 3):** Lighthouse mobile ≥ 90 (Perf, A11y, Best Practices, SEO) on Home, Gallery, and Contact; all 5 GA4 events fire **once each** in DebugView; real-phone WhatsApp/dialer test passes.

---

## 8. Deliberate Trade-offs (What We Rejected)

| Temptation | Why we rejected it |
| --- | --- |
| Server-side form endpoint / database | Adds hosting failure modes, spam protection, privacy policy overhead, and maintenance. WhatsApp already gives the owner the lead + photo. |
| Fetching Sanity from the browser | Adds client JS, runtime latency, CORS setup, and risks site downtime if Sanity free API caps are hit. |
| Eager Google Maps `<iframe>` on `/contact` | Adds ~500 KB-1 MB of third-party JS and routinely drops mobile Lighthouse Performance below 80. Static facade solves it. |
| Monorepo workspaces (pnpm/Turborepo) | Overkill for one static site and one tiny Studio config. Separate `studio/package.json` is simpler and cleaner. |
| Separate CMS collections for services/steps | More clicking for a non-technical owner and zero benefit for 5-6 static items. |
| Individual project detail pages (`/gallery/[slug]`) | Adds page bloat and maintenance outside PRD V1 scope. Lightbox + "Ask about similar work" covers the job. |
