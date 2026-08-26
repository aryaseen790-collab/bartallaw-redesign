# Bartal Law — Homepage Redesign

A static, dependency-free rebuild of the bartallaw.com homepage: modern and bold,
but deliberately simple to navigate. Open `index.html` in a browser — there is no
build step.

```
index.html
assets/css/styles.css
assets/js/main.js
assets/img/daphne-bartal.svg   ← placeholder
robots.txt
sitemap.xml
```

## Section order

1. Utility bar (phone, email, service area)
2. Sticky header + nav with Services dropdown and a persistent **Book a Session** button
3. Hero — one headline, one primary CTA, one secondary link, plus an at-a-glance credentials card
4. Trust bar — 15+ years · Tax LL.M. · flat fee · NY/CA/D.C. · ★★★★★
5. Associations strip
6. Who we help — six audience entry points
7. What we do — Emergencies / Planning / Legacy
8. Meet Daphne
9. Our Process — the five-step journey
10. "Start your estate plan today" CTA band
11. Client reviews
12. FAQ (accordion)
13. Locations, contact and map
14. Footer + mobile sticky CTA bar

## Colors are locked to one token block

The live bartallaw.com stylesheet was **not reachable from the build environment**
(the domain is blocked by the network egress proxy), so the palette in
`assets/css/styles.css` is a placeholder matched to the existing roles — teal
accent, white page, light-tint alternating band, dark footer.

Nothing below the token block hard-codes a color. To adopt the exact live palette,
replace the values in `:root` only:

| Token | Role on the page |
|---|---|
| `--c-accent` | Signature teal — buttons, links, icons, step numbers |
| `--c-accent-deep` | Hover / pressed state |
| `--c-accent-soft` | Tinted fills behind accents |
| `--c-bg` | Page background |
| `--c-bg-alt` | Alternating section band |
| `--c-bg-deep` | Footer, trust bar, CTA band |
| `--c-heading` | Headings |
| `--c-body` / `--c-body-muted` | Body text |
| `--c-line` / `--c-line-strong` | Borders and rules |

## Before launch — replace this placeholder content

- **Client reviews** (`#reviews`) — the six quotes are placeholders. Paste the
  verbatim Google reviews from the live site. Do not publish invented testimonials.
- **Daphne's photo** — swap `assets/img/daphne-bartal.svg` for a real
  `daphne-bartal.jpg` and update the `<img src>`.
- **Manhattan office address** — currently "Midtown Manhattan, by appointment".
- **Service lists** under the three tiers — confirm against the live service pages.
- **`og:image`** — add `assets/img/og-bartal-law.jpg` (1200×630).
- **Nav/footer URLs** — the service and page paths are best guesses; point them at
  the real permalinks.

## SEO

- Semantic landmarks, one `<h1>`, descriptive `alt` text, `<address>` markup
- Title, meta description, canonical, Open Graph and Twitter cards
- JSON-LD `LegalService` + `WebSite` + `FAQPage` (keep the FAQ JSON-LD in sync
  with the visible accordion — mismatched markup is a manual-action risk)
- `robots.txt` and `sitemap.xml`
- No hero carousel and no slider library, so the largest contentful paint is text

## Accessibility

Skip link, visible focus rings, `aria-expanded` on both toggles, Escape closes the
menus, keyboard-navigable dropdown via `:focus-within`, and all motion disabled
under `prefers-reduced-motion`.
