# Atlas Express Transport — Website (Prototype)

Marketing and lead-generation website for **Atlas Express Transport LLC**, a family-owned specialized trucking company in Macomb, Michigan.

Built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4**. Deploys to **Vercel**.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Pages

| Route | Purpose |
|---|---|
| `/` | Homepage: hero, intro, services, why choose us, fleet, industries, projects, CTA |
| `/about` | Company story, mission, values, experience, owners, fleet overview |
| `/services` | Six services with cargo examples, industries and quote links (`/quote?service=<slug>` pre-selects cargo type) |
| `/fleet` | Gallery with lightbox, truck cards, specification table |
| `/industries` | Automotive, manufacturing, industrial machinery, construction, logistics |
| `/quote` | Quote request form with file attachments |
| `/contact` | Click-to-call / email, hours, service area, map, contact form |
| `/privacy` | Privacy policy template (needs review before launch) |

## Editing content — one file

All business content lives in **`src/content/site.ts`**: phone, email, address, hours, service area, USDOT/MC, services, industries, fleet specs and projects.

- Unconfirmed values are written as `tbd("Phone number")`. On the site they show as an amber **"Confirm: …"** chip, so nothing made-up gets published.
- To publish a real value, replace `tbd("...")` with a string, e.g. `phone: "(586) 555-0100"` and `phoneHref: "+15865550100"`. Click-to-call and click-to-email links, the footer and the structured data update automatically.
- Each service has a `confirmed` flag; only confirmed services are listed in the search-engine data.

## Adding photos

1. Put images in `public/images/` (for example `public/images/fleet/truck-1.jpg`). Landscape JPG/WebP, at least 1600px wide, is ideal.
2. In `src/content/site.ts`, set that slot's `src`, e.g. `photo("Truck 1", "Atlas Express truck 1", "/images/fleet/truck-1.jpg")`.
3. Slots without a `src` show a labelled "Photo needed" placeholder. Setting `images.hero.src` switches the homepage hero to a full-bleed photo.

The logo files in `public/images/logo/` were extracted from the supplied logo PDF (transparent light and dark versions, full logo and truck mark).

## Forms

- Validation: `react-hook-form` + `zod` (`src/lib/schemas.ts`), with the same schemas checked on the server.
- Submission: `POST /api/quote` and `POST /api/contact` validate and return a reference number. **Prototype only: submissions are logged, not emailed.** Phase 2: add email delivery (e.g. Resend) in `src/lib/submit.ts`, plus file upload storage.
- Spam protection: a hidden honeypot field and a minimum time-to-submit check. Consider adding Cloudflare Turnstile at launch.

## SEO

Unique titles and descriptions per page, canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt` and `LocalBusiness` JSON-LD (unconfirmed fields are left out automatically). Set the real domain in `company.siteUrl`.

## Content to confirm with the company

- [x] Phone number and business email
- [x] Street address, ZIP
- [ ] Business hours
- [ ] Service area (do not overstate coverage)
- [x] USDOT and MC numbers
- [x] Founding year (2020)
- [x] Draft sections, owner placeholders, hours and service-area placeholders removed
- [ ] Optional later: owner names/photos, business hours, service area, truck specs
- [x] Flatbed confirmed
- [ ] Oversized / permitted loads: confirm before marking as offered
- [x] Trailer types (53' open flatbed, flatbed Conestoga, step-deck Conestoga)
- [ ] Truck makes/models, load capacity, deck width, max load height, securement equipment
- [ ] Insurance and safety information, certifications
- [ ] Real project examples (the three on the homepage are examples)
- [x] First set of cargo and truck photos
- [ ] More photos: individual trucks, team, loading
- [ ] Testimonials (optional)
- [ ] Privacy policy review
- [ ] Domain (check atlasexpresstransport.com / atlasexpresstransportllc.com)

## Deploy (Vercel)

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project →** import the repository (framework is detected automatically).
3. Add the custom domain under **Settings → Domains**, then submit `https://<domain>/sitemap.xml` to Google Search Console.
