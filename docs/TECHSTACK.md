# Tech Stack

Clean, minimal, $0/month stack for the Lahore metalwork website defined in [PRD.md](./PRD.md). Static site, hosted admin panel, edge hosting — no custom server, no database, no bloat.

## Stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Framework | **Astro 7** (`output: 'static'`) + **TypeScript** | Near-zero client JS by default; fast builds; built-in sitemap and SEO support. |
| Styling | **Tailwind CSS v4** | Minimal design tokens locked in [DESIGN.md](./DESIGN.md); no UI component library. |
| Fonts & Icons | **Astro Fonts API + Fontsource** (`Space Grotesk Variable`, `Space Mono`) + **`@lucide/astro`** | 2 self-hosted Latin families (same foundry lineage) + zero-JS inline SVGs; see [DESIGN.md](./DESIGN.md). |
| Admin / CMS (F9) | **Sanity (Free tier)** | Hosted web UI (no GitHub login for owner), auto WebP/AVIF image CDN, rebuild webhook. Free limits: 20 seats (Admin/Viewer), 10k docs, 100 GB assets, 1M CDN req/mo. |
| Hosting & CI | **Cloudflare Workers with Static Assets** (Free tier) | Unlimited static bandwidth, free HTTPS, no traffic shutdown. (Avoid Netlify Free: 300-credit cap pauses sites after ~20 deploys/month.) |
| Interactivity | **Plain TypeScript** | Prefilled `wa.me` quote builder, native `<dialog>` gallery lightbox, single `data-track` GA4 listener. |
| SEO & Analytics | `@astrojs/sitemap`, `LocalBusiness` JSON-LD, GA4, Search Console, Microsoft Clarity | No cookies or backend needed for forms. |
| QA | **Biome**, `astro check`, **Playwright** (4-5 smoke tests), **Lighthouse mobile** | Verified before every deploy. |

## Minimal Repo Layout

```text
papashop/
├── docs/
│   ├── PRD.md           # Product requirements (source of truth)
│   ├── TECHSTACK.md     # This file (locked stack & layout)
│   ├── ARCHITECTURE.md  # System design, data model, contracts & budgets
│   └── DESIGN.md        # Visual tokens, motion, page blueprints & design plan
├── README.md            # 1-page owner guide (add project, change phone, edit text)
├── src/
│   ├── layouts/         # Base layout (SEO, header/footer, sticky WhatsApp & call bar)
│   ├── components/      # GalleryGrid, Lightbox, QuoteForm, Header, Footer
│   ├── pages/           # index, gallery, services, about, contact
│   ├── lib/             # sanity.ts, whatsapp.ts, analytics.ts
│   └── styles/          # global.css (Tailwind v4 theme)
├── studio/              # Minimal Sanity schema (Project, Testimonial, SiteSettings)
├── tests/               # Playwright smoke tests
└── astro.config.mjs
```

## Rules & Maintenance

- **Free accounts (owner as owner/admin):** GitHub, Cloudflare, Sanity, Google (Analytics, Search Console, Business Profile), Microsoft Clarity, WhatsApp Business app (quick replies + away message).
- **Minimal dependencies:** keep versions pinned; do not add a new dependency without approval.
- **Single source for contact details:** store `SiteSettings` (phone, WhatsApp, address, hours, service areas, warranty text) in Sanity so they stay aligned with Google Business Profile.
- **Monthly 15-minute check:** site loads, buttons work, phone/hours match GBP, renewal dates logged in `README.md`.
- **Backups:** code in GitHub; Sanity content exportable.
