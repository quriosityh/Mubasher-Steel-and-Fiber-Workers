# PRD: Metalwork Business Website, Lahore

Dec 19, 2026 · @hajra mubahser

A fast, simple English website that turns Google searches and Maps views into WhatsApp inquiries, and shows proof of work so customers trust the shop before the site visit.

## Overview

- **Business:** a two-person shop in Lahore making gates, grills, railings, furniture, fiber shades and doing repairs. About 7-12 jobs a month, mostly walk-ins and repeat customers.
- **Most profitable work:** large-quantity orders, such as many gates at once.
- **Problem:** too few inquiries, plus tire-kickers and customers who ghost after a rough estimate. Prices cannot be published because material costs move.
- **Today:** no website, a dead Facebook page, and a Google Business Profile awaiting verification.
- **Why a website:** past customers (homeowners, architects and interior designers, offices, schools, shops) worry about quality, delays and price, and cannot see samples before committing. Real photos, reviews and a clear process answer that.
- **Constraints:** one builder, unpaid family project, about two days, free tools only, easy to maintain.

## Goals and Success Metrics

The goal is more qualified inquiries from people who have already seen the shop's work. Targets marked *proposed* need the owner's agreement.

| Metric | Why it matters | Baseline | Target at 90 days |
| --- | --- | --- | --- |
| Inquiries (WhatsApp clicks, calls, quote forms) | Main business goal | Count last month's WhatsApp inquiries in week 1 | Proposed: double the baseline |
| Google Business Profile views and actions | Shows the shop is found on Search and Maps | Starts once verification completes | Rising month on month |
| Lighthouse mobile scores (Perf, A11y, Best Practices, SEO) | Fast, professional experience | None | Proposed: 90+ on home and gallery |
| Inquiry quality (names item, area, includes photo) | Filters tire-kickers | None | Most inquiries; tracked in a sheet |

**Non-goals:** ranking first on Google within 90 days, online payments, public prices, customer accounts, Urdu/RTL localization.

## Users and Personas

Behaviour marked *assumed* still needs checking in 3-5 short customer conversations.

|  | Homeowners | Architects & interior designers | Offices, schools, shops |
| --- | --- | --- | --- |
| Goal | A safe, good-looking gate, grill, railing or shade that lasts | A reliable fabricator who builds their design on time | A quote and delivery for larger or repeated jobs |
| Pain points | Cannot judge quality or price before committing; fear of delays and bad finish | Quality drift, missed deadlines, no portfolio to inspect | Price and timeline certainty; trusting an unknown shop |
| Behaviour | Search, ask family/neighbours, compare 2-3 shops (assumed); phone-first | Want a portfolio link they can send to clients (assumed) | Ask for quotes and references (assumed) |
| What makes them say yes | Seeing finished work, reviews, and a fair price | Proof of work and trust from earlier jobs | Proof of work, reviews and a clear process |

Across all groups: copy must read easily in plain, simple English, and the main action must work with one tap.

## Research Summary

Lahore competitors found online show some work, but hide proof, contact and process:

- **Defaults:** Phones and WhatsApp are the primary channel; real photos of the owner, workshop and finished work beat stock images ([BrightLocal](https://www.brightlocal.com/research/images-inspire-trust-local-business-website/)); reviews and tap-to-call sit near the action ([Synup](https://www.synup.com/en/how-to/create-high-converting-local-business-website), [Hook Agency](https://hookagency.com/?p=23577)).
- **Keywords to cover:** fiberglass/car parking/porch/PVC tensile shades; steel/stainless steel railings, stairs, balcony grills; iron/CNC/laser-cut gates and window grills.
- **Competitors checked:** [Madina Steel Works](https://madinasteelworks1.odoo.com/) (no phone/WhatsApp/address/reviews), [Ayyan Glass, Aluminium and Steel Centre](https://wwwayyanglass.odoo.com/) (no captioned project photos/reviews/WhatsApp/quote form), [Covers and Shades](https://aiksow.pk/product-category/services/tensile-fabric-shades-structure) (no address/warranty/case studies/timeline), and OLX sellers (no real identity, proof or process).
- **Gaps we fill:** (1) real projects with photo, area, item and year; (2) one-tap WhatsApp, call and short quote form; (3) clear process from estimate to installation; (4) Google Business Profile reviews link.

**20-minute pre-launch check:** in a private browser tab, search "gate design Lahore", "railing Lahore" and "fiber shade Lahore" (note top 5 + Maps results, photos, reviews, WhatsApp, prices) and check Google Trends for Pakistan.

## User Journey

The website owns two steps: **proof (photos & reviews)** and **action (inquiry)**. After that, the owner's existing process runs: estimate, site visit and measurements, final price, advance, fabrication, installation, final payment. Each finished job feeds the gallery and Google reviews.

## Scope

Rule for new requests: anything that adds a page, form field or tool goes to *Later* unless something of equal size is removed.

| Version 1 (2-day build) | Later (post-launch) | Out of scope |
| --- | --- | --- |
| 5 pages: Home, Gallery, Services & Process, About, Contact | Embedded Google reviews | Online payments |
| Filterable gallery fed by the admin panel | Before/after photos | Public prices / calculator |
| Sticky mobile WhatsApp and call buttons | Short work videos | Customer accounts / logins |
| Quote form → prefilled WhatsApp message | FAQ page | Online shop / cart |
| English only (plain, simple copy) | Design-ideas SEO pages | Blog, chatbot, paid ads |
| Local SEO + Google Business Profile link | Revive Facebook page with same photos | Urdu/RTL / multi-language |
| Analytics events + short monthly report |  |  |

## Feature Requirements

Each feature is done when its acceptance criteria pass on a mobile phone.

| ID | Feature | Acceptance criteria |
| --- | --- | --- |
| F1 | Sticky WhatsApp & call buttons | Visible on every page on mobile. WhatsApp opens a chat with the owner's number and a prefilled greeting in plain English. Call dials the owner's number. |
| F2 | Gallery | Filters: Gates, Grills & Windows, Railings & Stairs, Shades, Furniture, Repairs. Each project shows photo, title, area and year. Lazy-loaded; opens larger in a native lightbox on tap. |
| F3 | Quote form to WhatsApp | Fields: item (required), area (required), approximate size, when needed, optional note. Submit opens WhatsApp prefilled with the details plus a reminder to send a photo of the space. No server or database. |
| F5 | Services & process | Short paragraph per service. Real steps from estimate to final payment. What affects price (no prices shown). Typical timelines only if owner confirms them. |
| F6 | About | Owner photo, workshop photo, years in business, quality & warranty promise in the owner's words. |
| F7 | Contact | Address, map, hours, phone and WhatsApp matching Google Business Profile word for word. |
| F8 | Reviews | Link to Google reviews once verified, plus 3-5 written testimonials used with permission. |
| F9 | Admin panel | Owner or Hajra adds a project (title, category, area, date, photos) from phone or desktop; site rebuilds and publishes within minutes without touching code. |
| F10 | Basic SEO | Page titles/descriptions with Lahore + service, image alt text, sitemap, `LocalBusiness` JSON-LD structured data. |
| F11 | Analytics | Events in the table below fire once each, confirmed in GA4 DebugView. |
| F12 | Performance & accessibility | Lighthouse mobile 90+ on Home and Gallery. Images compressed to WebP/AVIF and sized for phones. |

## Content Plan

- **Needed before build:** best 15-20 past job photos sorted by category; real owner & workshop photos; logo (or plain shop name text); phone, WhatsApp, address, hours, areas served (matching Google Business Profile); services list in plain English; confirmed process steps & timelines; quality/warranty statement; 3-5 customer testimonials with permission.
- **Photo habit per new job:** daylight wide shot + close detail shot + 1 fabrication/installation shot; note item & area (no house numbers or faces without permission); upload weekly through the admin panel.
- **Writing rules:** short sentences, plain English, no slogans, never show prices (explain what affects price instead: material, size, design, finish, installation).

## Analytics & Measurement

| Event | Fires when | Why |
| --- | --- | --- |
| `whatsapp_click` | Any WhatsApp button tapped | Main inquiry count |
| `call_click` | Any call button tapped | Inquiry count |
| `quote_submit` | Quote form opens WhatsApp (`item`, `area` params) | Qualified inquiry count |
| `directions_click` | Map or directions link tapped | Walk-in intent |
| `gallery_filter` | A gallery category is selected | Shows which work gets attention |

- **Free tools:** GA4, Google Search Console, Google Business Profile insights, Microsoft Clarity.
- **Monthly summary (~10 lines):** visitors, inquiries by type, top gallery categories, top search terms, GBP views/actions, Lighthouse score, one suggested change.
- **Manual lead sheet:** mark each inquiry as new, estimate sent, site visit, won, lost or ghosted.
- **Privacy:** no form data hits a server; analytics sends events with no names or phone numbers.

## Tech Stack

Locked in [TECHSTACK.md](./TECHSTACK.md) (static Astro 7 site, Tailwind CSS v4, Sanity Free CMS, Cloudflare Workers with Static Assets, plain TypeScript, $0/month). No custom backend or database.

## Risks, Assumptions & Open Questions

**Risks**
- Scope creep → enforce the *Later* column.
- Few/poor photos → launch with best 15-20 and follow the weekly photo habit.
- Slow WhatsApp replies → owner replies within working hours; set away message.
- Tire-kickers/ghosting → form requires item + area + photo reminder; process explains site visit and advance.
- Slow GBP verification → launch site anyway and link GBP once verified.
- Free-tier caps (Sanity/build quotas) → keep stack simple and exportable; rebuild only on publish.
- Owner stops updating gallery → 10-minute weekly habit.
- Domain/hosting lapses → accounts in owner's name; renewal dates in `README.md`.

**Assumptions**
- Most visitors are on mobile phones.
- Customers search using simple English (and possibly Roman Urdu) terms — unverified until checked.
- Owner replies to WhatsApp within a few hours.
- Past customers agree to photos and short testimonials.

**Open questions**
- Business name and logo?
- Custom domain budget, or launch on a free subdomain first?
- Current monthly inquiry baseline (WhatsApp + calls)?
- Timelines and warranty terms the owner will put in writing?
- Areas of Lahore served?
- Who adds new projects weekly (owner or Hajra)?

## Two-Day Build Plan

Four phases with three gates; do not move past a gate until it passes:
1. **Foundation:** scaffold Astro + Tailwind + Sanity schema + base layout + sticky CTAs → *Gate 1: build & types pass.*
2. **Pages & Content:** Home, Gallery + filters + lightbox, Services & Process, About, Contact, Quote form → *Gate 2: all features work on mobile viewport.*
3. **SEO & Analytics:** sitemap, JSON-LD, GA4 events, Clarity, Search Console setup → *Gate 3: events confirmed + Playwright smoke tests + Lighthouse 90+.*
4. **Launch:** Cloudflare deploy + Sanity publish webhook + owner walkthrough & `README.md`.

If time runs short, cut from the *Later* column — never from verification.
