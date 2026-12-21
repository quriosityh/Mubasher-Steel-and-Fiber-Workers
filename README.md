# Mubasher Steel and Fiber Works - Owner Guide

## 1. Add a new project

1. Open Sanity Studio and sign in.
2. Choose **Projects**, then **Create project**.
3. Add the title, category, Lahore area, year, and a clear completed-work photo.
4. Set `alt` text that describes the photo, mark the project featured if it should appear on the home page, and publish.
5. The Cloudflare build should update the live gallery within a few minutes.

## 2. Change the phone or WhatsApp number

1. Open **Site Settings** in Sanity Studio.
2. Update `phone` and `whatsapp`.
3. Confirm both numbers match the Google Business Profile, then publish.
4. The next rebuild updates call links, WhatsApp links, and contact details across the site.

## 3. Edit a line of text

Use the matching fields in **Site Settings** for the business name, address, hours, photo text, quality promise, warranty, service areas, services, process steps, and price factors. Use **Projects** for project text and **Testimonials** for customer quotes. Publish only after reviewing the change.

## Accounts

Keep these accounts with the owner or an approved family administrator:

- GitHub repository
- Cloudflare account
- Sanity Studio
- Google Analytics 4
- Google Search Console
- Google Business Profile
- Microsoft Clarity
- WhatsApp Business

Production builds require `PUBLIC_SITE_URL` to be the final HTTPS site origin (for example,
`https://your-domain.pk`). The build rejects the example domain. Astro generates `robots.txt` and
the sitemap URL from this value. A Cloudflare `workers.dev` or `pages.dev` URL can be the primary
site URL; set `PUBLIC_SITE_INDEXING=true` so it can be indexed. Set it to `false` only for temporary
preview deployments that should be `noindex` and omit the sitemap reference. After attaching a
custom domain, configure a Cloudflare redirect from the old URL to the custom domain.

## Renewal and review dates

| Item                           | Renewal or review date                         |
| ------------------------------ | ---------------------------------------------- |
| Domain / hosting               | Add the renewal date                           |
| Sanity Free plan               | Review usage monthly                           |
| Cloudflare account             | Review billing or account access yearly        |
| WhatsApp Business number       | Review when the number or away message changes |
| Google Analytics / Clarity IDs | Review before launch                           |

## Weekly habits

- Add daylight photos and close detail photos for finished jobs.
- Keep one fabrication or installation photo.
- Record the item, Lahore area, year, and project details.
- Write the owner's real quality and warranty terms in Sanity, without inventing promises or public prices.
