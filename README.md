# Bartal Law — website (Astro)

The new bartallaw.com, rebuilt from WordPress as a fast static site with [Astro](https://astro.build).

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
```

## Where things live

| What | File |
|---|---|
| Colours, fonts, spacing | `src/styles/global.css` (the `:root` block at the top) |
| **Wording the firm edits itself at /admin** (homepage, About, FAQ, pop-up, business details) | `src/data/cms/*.json` |
| Nav, services menu, **form delivery settings** (wires in `cms/business.json`) | `src/data/site.ts` |
| Enquiry forms (3-step booking request + contact message) | `src/components/LeadForm.astro` |
| Lead-source tracking (UTM, Google Ads click, referrer, button clicked, pages viewed) | `src/scripts/attribution.ts` |
| Google reviews (verbatim, with dates and owner replies) | `src/data/reviews.ts` |
| Blog posts (70, one Markdown file each) | `src/content/posts/` |
| Service pages (9, structured JSON sections) | `src/content/services/` |
| Page templates for posts and services | `src/components/PostPage.astro`, `src/components/ServicePage.astro` |
| Scroll / 3D / parallax / zoom animation engine | `src/scripts/motion.ts` (driven by `data-*` attributes) |
| Old-URL 301 redirects | `public/_redirects` (generated from `scripts/redirects.mjs`) |
| FAQ questions and answers | `src/data/cms/faq.json` (`featured: true` = also shown on the homepage) |
| Homepage | `src/pages/index.astro` |
| Header / footer | `src/components/Header.astro`, `src/components/Footer.astro` |
| Images | `public/images/` |

## Palette

Taken from the live site, with the old dark teal `#007272` replaced by blue-teal.

| Token | Value | Used for |
|---|---|---|
| `--blue-teal` | `#0B6E8A` | nav, hero, footer, headings, dark buttons |
| `--turquoise` | `#29D5C5` | top bar, accents, process band |
| `--yellow` | `#FFDF01` | primary "Book a Session" buttons |
| `--link` | `#1D63FF` | links |
| `--grey` | `#F5F5F5` | alternating sections |

## Images

Logos, Daphne's photo and the association badges are copied from the current WordPress site.
Run the **Fetch site assets** workflow once (GitHub → Actions → Fetch site assets → Run workflow),
or run `npm run fetch-assets` on any computer, then commit `public/images/`.
This must be done **before** the domain is switched away from WordPress.

## Re-importing content from WordPress

> ⚠️ The WordPress site is retired, and articles are now edited at `/admin`. Re-running the import would
> overwrite those edits; don't, unless you mean to start over.

Run in this order (the live site is fetched by the **Fetch site assets** GitHub Action, mode `content`, `images` or `reviews`):

1. `node scripts/fetch-content.mjs` → `content-src/` (WordPress REST + rendered HTML)
2. `node scripts/migrate-wp.mjs` → posts, services, `_redirects`, media manifest
3. `node scripts/fetch-assets.mjs` → downloads any images the manifest lists
4. `node scripts/optimize-images.mjs` → resizes and converts to WebP (always re-run after step 2)

`scripts/fetch-reviews.mjs` scrapes the public Google Maps listing into `content-src/google-reviews.json`;
copy new reviews into `src/data/reviews.ts` by hand (verbatim — never edit review text).

## Enquiries and lead tracking

Every "Book a Session" button goes to `/book-a-session/` (no direct Calendly links). Each enquiry email
lists what the visitor asked for plus where they came from: tracked channel (Google Ads, Google search,
Google Business Profile, Facebook, referral site, direct…), UTM campaign, ad click ID, first and latest
landing page, number of visits, the button they clicked, the pages they viewed, and a lead ID.
After sending, `/thank-you/` offers Calendly with their name/email prefilled and the lead source in
Calendly's UTM fields, so bookings made there are traceable too.

Tip: tag links you share, e.g. the Google Business Profile website link
`https://bartallaw.com/?utm_source=gbp&utm_medium=organic`, newsletters `?utm_source=newsletter&utm_medium=email`.

## Motion system

Add attributes to any element: `data-reveal="up|down|left|right|zoom|tilt|flip|blur|clip|words"`,
`data-stagger="90"` on a parent, `data-split` on headings, `data-count="37"`, `data-parallax="0.15"`,
`data-zoom`, `data-scroll-progress`, `data-tilt="8"`, `data-magnetic`. Everything is disabled for visitors
who ask for reduced motion. Don't combine `data-reveal` with `data-tilt`/`data-parallax` on the same element
(both set `transform`) — wrap one in a `<div>`.

## Deploying (Cloudflare Workers, free)

The site is the Cloudflare Worker `bartallaw-redesign` (static assets from `dist/`, see `wrangler.jsonc`),
connected to this repository: every push to `main` builds and deploys it. Custom domains: `bartallaw.com`
and `www.bartallaw.com` (a Redirect Rule sends www to the root). DNS is on Cloudflare; the Google Workspace
MX/email records must stay as they are. If a build fails, open the Worker → Deployments → the failed build's
log, and use **Retry build**.

## Page URLs

Page addresses match the WordPress site (`/about/`, `/probate-services/`, etc.) so search rankings and existing links carry over.

## Status

- [x] Homepage redesign
- [x] FAQ page (`/faq/`)
- [x] About, Contact, 9 service pages, 70 blog posts, News & Links, Privacy Policy, 404
- [x] Real Google reviews (11 verifiable of 37) on home, about and every service page
- [x] 301 redirects for removed WordPress URLs
- [x] Own enquiry forms (`/book-a-session/`, `/contact-us/`) with lead-source tracking → `/thank-you/`
- [ ] Activate form delivery: send one test request, then click "Activate Form" in the email FormSubmit
      sends to support@bartallaw.com (or switch `site.form.provider` to Web3Forms/Formspree)
- [ ] Install Google Analytics 4 / Tag Manager to report the `generate_lead` and `lead_thank_you` events
- [ ] Remaining 26 Google reviews (export from Google Business Profile)

## Pop-ups

- **Booking pop-up** (`src/components/BookingModal.astro`): any link to `/book-a-session/` opens the booking form in a pop-up instead of leaving the page. `?type=intro|planning|question` and `?topic=<service>` on the link pre-fill it; the service page you are on is pre-ticked. Phone "back" and Esc close it. `/?book` or `#book` opens it from an email or ad. The `/book-a-session/` page remains for direct visits, search and no-JavaScript.
- **Promo pop-up** (`src/components/PromoPopup.astro`): offers the free 15-minute call 6 seconds after the page has fully loaded. Once per visit; 7 days' rest after "No thanks", 90 days after a click, call or enquiry; never on Book, Contact, Thank-you or 404, never over the booking form or while someone is typing. Phones get a bottom card that doesn't block the page (Google penalises full-screen mobile pop-ups). Test with `?promo=1` (show now) or `?promo=0` (hide). Events: `promo_view`, `promo_click`, `promo_dismiss`, `booking_modal_open`.

## Sitemaps, robots.txt and llms.txt

All generated at build time from the content, so they never go stale:

- `/sitemap_index.xml` → `/post-sitemap.xml` (articles, with date and featured image) and `/page-sitemap.xml` (main pages and services). Same addresses as the old WordPress (Yoast) site, so Google Search Console keeps working. Thank-you and 404 are left out. Code: `src/lib/sitemap.ts`.
- `/robots.txt`: allows all crawlers (including AI search) and points to the sitemap index.
- `/llms.txt`: a short guide to the firm, services, key pages and every article for AI assistants ([llmstxt.org](https://llmstxt.org)); `/llms-full.txt` has the full text of the services, FAQ and articles.
- HTML is minified after every build (`scripts/minify-html.mjs`).

## Site editor (/admin)

The firm edits wording, headlines, pictures, articles, FAQ and the pop-up at **https://bartallaw.com/admin/**
with [Sveltia CMS](https://github.com/sveltia/sveltia-cms) (free, open source, no database). Every save is a
commit to `main`; Cloudflare then rebuilds and publishes the site in a few minutes.

- Editor settings, labels and hints: `public/admin/config.yml`. Sveltia is loaded from unpkg at a pinned
  version in `public/admin/index.html`; to update it, change the version number there.
- Sign-in: [Sveltia CMS Additions](https://github.com/sveltia/sveltia-cms-additions), a free Cloudflare Worker
  that gives editors a username and password (or an email link) without a GitHub account. Its address goes in
  `backend.base_url` in `config.yml`, with `auth_type: additions`. It runs as the Worker
  `sveltia-cms-additions` (deployed from its own GitHub copy, kept current by Dependabot). Users are managed
  in the editor under Administration → Users.
- Uploaded pictures are converted to WebP (max 2400px) and saved in `public/images/uploads/`.
- Articles are stored as plain HTML, because the editor's rich-text mode keeps only plain HTML (no classes,
  no `<details>`). `src/lib/editor-html.ts` turns three simple conventions back into the site's design when
  the site is built:
  - a paragraph that is just one link → a button
  - a paragraph that is just one picture → a full-width figure
  - under a "Frequently Asked Questions" H2, each H3 and the paragraph after it → a click-to-open question
  Avoid adding classes or `<details>` to articles by hand; the editor would fall back to its HTML-code view.
