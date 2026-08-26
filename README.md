# Bartal Law — Homepage (single embeddable file)

`bartallaw-homepage.html` — one file, all CSS and JS inline, no build step, no
external dependencies except the Google Fonts import and the two Google Maps
iframes.

## Embedding in WordPress

Open the file and copy everything between the two markers:

```
<!-- ============================ COPY FROM HERE ============================ -->
   ... <style> + markup + <script> ...
<!-- ============================= COPY TO HERE ============================= -->
```

Paste that into a single **Custom HTML** block (Gutenberg) or an **HTML widget**
(Elementor) on the homepage. Nothing else is required.

You can also open the file directly in a browser to preview it standalone.

## Why it will not fight your theme

- Everything is wrapped in `#bartallaw-home-v2`.
- Every class and id is prefixed `blx-` / `#blx-`.
- **Every CSS rule is scoped to `#bartallaw-home-v2`.** There is no `body`,
  `html`, or bare-element selector anywhere, so the block cannot leak styles
  into the rest of the site, and the id gives it enough specificity that the
  theme cannot leak in.
- The JS is an IIFE that only queries inside the root element, and it guards
  against double-initialisation with `data-blx-init`.
- The scroll-reveal animation is progressive enhancement: the hidden state is
  applied only after JS adds `.blx-js`, plus a 6-second failsafe. If JS is
  blocked or errors, the page still renders fully — it never goes blank.

## Colours — sampled from your live homepage

| Token | Value | Where it is used |
|---|---|---|
| `--blx-teal` | `#29D5C5` | announcement bar, band backgrounds, accent half of headings, footer strip |
| `--blx-teal-dark` | `#007272` | nav bar, footer, dark pill buttons, main half of headings |
| `--blx-yellow` | `#FFDF01` | primary pill buttons, step number rings, footer rule |
| `--blx-blue` | `#1D63FF` | button labels on yellow, links, Submit button |
| `--blx-grey` | `#F5F5F5` | alternating light band, review cards |
| `--blx-text` | `#4A4A4A` | body copy |

All six are declared once at the top of the `<style>` block as CSS custom
properties on `#bartallaw-home-v2`. Nothing below hard-codes a colour, so a
palette change is a one-line edit.

## Responsive

| Range | Behaviour |
|---|---|
| > 1080px | full horizontal nav, 3-up cards, 3+2 process steps, 4-up reviews, 2-column FAQ |
| ≤ 1080px | nav collapses to the burger menu, cards stack, 2-up steps and reviews, single-column FAQ, form stacks |
| ≤ 600px | single column throughout, full-width buttons, stacked newsletter form, sticky Call / Book bar pinned to the bottom |

Verified with no horizontal overflow and no JS errors at 320, 390, 768, 1024,
1200 and 1440px.

## Before it goes live — replace these

1. **Hero background image.** The hero currently uses a sky-coloured CSS
   gradient. Put your "PLAN AHEAD" photo back by editing the inline
   `style="background-image: ..."` on `<section class="blx-hero">` — keep the
   dark gradient layer in front of the `url()` so the white headline stays
   readable.
2. **Daphne's photo.** Replace the `.blx-about-ph` placeholder div with the
   commented-out `<img>` immediately above it and point `src` at your media URL.
3. **FAQ answers.** Your homepage keeps every answer collapsed, so the PDF did
   not contain them. All 24 questions are exact. Nine answers are written from
   facts stated elsewhere on the homepage (process, flat fees, boutique client
   load, review cadence). **The other fifteen are marked
   `data-blx-todo="1"`** — search the file for that attribute and paste the
   real answer from your FAQ page into each.
4. **Google reviews.** The four reviews and reviewer names are exactly as shown.
   Three are cut off on the live site (they sit in scroll boxes) and end with
   `…` here — paste the full text when you have it.
5. **Forms.** The "Learn About Your Options" form and the newsletter form both
   post to `#`. Point `action=` at your handler, or replace each `<form>` with
   your Contact Form 7 / Gravity Forms shortcode.
6. **Association logos.** Currently text names. Swap the `<li>` contents for
   `<img>` tags when you have the logo files.
7. **Video.** The play-button block links to `/webinar/`. Point it at the real
   video and drop a poster `<img>` inside the `<a class="blx-video">`.
8. **Nav / footer URLs.** Written as `/about/`, `/services/`, `/book-a-session/`
   and so on — adjust to your real permalinks.

## Accessibility

Visible focus rings, `aria-expanded` on the burger, Escape closes the menu,
labelled form fields (visually hidden labels), `aria-label` on the star ratings
and map iframes, and all motion disabled under `prefers-reduced-motion`.
