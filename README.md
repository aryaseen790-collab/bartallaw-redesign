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
| Phone, email, offices, booking link, nav, services, reviews | `src/data/site.ts` |
| FAQ questions and answers | `src/data/faq.ts` (`featured: true` = also shown on the homepage) |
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

## Deploying (Cloudflare Pages, free)

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick this repo.
2. Framework preset: **Astro**. Build command `npm run build`, output directory `dist`, production branch `main`.
3. Review the `*.pages.dev` preview link.
4. When approved: add the custom domain `bartallaw.com` in Cloudflare and update DNS at GoDaddy.
   **Keep the existing MX/email records** so support@bartallaw.com keeps working.

## Page URLs

Page addresses match the WordPress site (`/about/`, `/probate-services/`, etc.) so search rankings and existing links carry over.

## Status

- [x] Homepage redesign
- [x] FAQ page (`/faq/`)
- [ ] About, Contact, service pages, News & Links, Privacy Policy
- [ ] Contact form (form service to be chosen)
