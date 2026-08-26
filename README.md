# Bartal Law — Homepage (single embeddable file)

`bartallaw-homepage.html` — one file, all CSS and JS inline, no build step, no
external dependencies except the Google Fonts import and the two Google Maps
iframes.

## Three files

| File | Paste into | Carries |
|---|---|---|
| `header.html` | header area, above the body | **all the CSS**, announcement bar, logo, nav + Services dropdown |
| `body.html` | the homepage content | every page section |
| `footer.html` | footer area, below the body | footer, mobile CTA bar, **all the JavaScript** |

Order matters: the CSS lives in the header block because it loads first, and
the JS lives in the footer block because it loads last. `bartallaw-homepage.html`
is the three concatenated, for previewing in a browser.

Each block is its own `.blx-scope` root (`#blx-header`, `#blx-body`,
`#blx-footer`), so no unclosed tags span the blocks and WordPress cannot break
them apart.

## Everything now comes from the live site

Taken from the saved page you supplied:

- **Logos** — real header and footer logo images
- **Nav** — the real five items plus the ten-item Services dropdown, real URLs
- **CTAs** — the real Calendly booking link and the Gravity Legal payment link
- **About photo** — the real `IMG_7511` image with its original alt text
- **Associations** — all eleven real logo images (ARAG, WealthCounsel, Avvo,
  Suffolk County Bar, AARP, NYSBA, ABA, NYC Bar, Estate Planning Council,
  NYC Courts, NAELA)
- **Reviews** — all **six** Google reviews in full, with the real reviewer
  avatars and links to their Google profiles
- **FAQ** — all 24 questions with their **real answers** (previously placeholders)
- **Video** — the real self-hosted `video2.mp4` with its real poster frame
- **Fonts** — Jost and Montserrat, the fonts the live site uses
- **Contact** — `#154FC1` office-link blue, matching the live page

## Layout

Rebuilt around asymmetric two-column sections rather than centred stacks:

| Section | Treatment |
|---|---|
| Hero | Split on dark teal — headline and CTAs left, the three service tiers as tappable shortcuts right, credential strip underneath |
| Intro | Heading and buttons left, the two paragraphs right |
| Services | Tabbed panel (Emergencies / Planning / Legacy) in a white card that overlaps the turquoise band — replaces three uneven cards |
| About | Portrait with an offset yellow block behind it, copy and credential chips right |
| Associations | Continuous scrolling rail, pauses on hover |
| Process | Sticky heading left, vertical numbered timeline with a connecting rail right |
| Commitments | Dark teal band, numbered two-column grid |
| Opt-in | Dark teal panel and form card fused into one rounded unit |
| Reviews | Heading left, horizontal snap-scroll rail right |
| FAQ | Two columns, one open at a time per column |
| Contact | Three cards (call/email, each office) above a full-width map |
| Book | Video card overlapping from the dark band into the turquoise newsletter band |

Recurring devices: a short yellow rule before every section label, a yellow
underline on the active nav item, and yellow numerals on dark teal.

## Typography

Bricolage Grotesque for display, Mulish for body — Mulish is what the current
site already reads in, so the voice carries over while the headings get more
weight and tighter tracking. Both load from Google Fonts with full fallback
stacks, so the page still sets correctly if the import is blocked.

## Colours — sampled from your live homepage

| Token | Value | Where it is used |
|---|---|---|
| `--blx-teal` | `#29D5C5` | announcement bar, band backgrounds, accent on dark grounds, footer strip |
| `--blx-teal-dark` | `#007272` | nav, hero, footer, dark buttons, main half of headings |
| `--blx-yellow` | `#FFDF01` | primary buttons, section rules, timeline numerals |
| `--blx-blue` | `#1D63FF` | links on white, Submit button fill |
| `--blx-grey` | `#F5F5F5` | alternating light band, service rows, form fields |
| `--blx-text` | `#4A4A4A` | body copy |

All six are declared once at the top of the `<style>` block as CSS custom
properties on `#bartallaw-home-v3`. Nothing below hard-codes a colour, so a
palette change is a one-line edit.

### Contrast

Three AA-safe variants were derived from the existing colours — same hues,
darkened only where the original pairing fell short. The brand turquoise, dark
teal and yellow themselves are untouched:

| Token | Value | Replaces | Used for |
|---|---|---|---|
| `--blx-blue-ink` | `#103EAC` | `#1D63FF` | blue text sitting on yellow or turquoise (button labels, the announcement link) |
| `--blx-teal-on-light` | `#0F9690` | `#29D5C5` | the accent half of section headings on white / grey |
| `--blx-green` | `#217F3B` | `#2FA84F` | the `support@bartallaw.com` link |

`#1D63FF` is still the link colour on white (4.9:1) and still fills the Submit
button. Section headings on light grounds also moved to `--blx-teal-ink`
(`#003F40`) so the accent half still reads as a distinct second colour now that
it is compliant, and the small eyebrow labels on turquoise bands are dark ink
rather than white.

Three known failures remain, all inherent to the brand and left for you to
decide on:

- **White heading halves on turquoise** ("Prepared For", "Happy Clients") measure
  1.8:1. White cannot pass on `#29D5C5` — the only fixes are darkening the band
  or dropping white text on it, both visible changes to a brand signature.
- **The active nav item** (yellow on dark teal) measures 4.33:1 against a 4.5
  target — a 4% miss. Using white text and letting the yellow underline mark the
  active item would pass.
- **The logo tagline** gold on dark teal measures 3.59:1; this goes away when the
  real logo image replaces the text version.

## Responsive

| Range | Behaviour |
|---|---|
| > 1080px | full horizontal nav, split hero, 3-up service rows, sticky process heading, 2-column FAQ |
| ≤ 1080px | nav collapses to the burger, hero stacks, 2-up service rows, timeline goes full width, single-column FAQ, opt-in stacks, sticky Call / Book bar appears |
| ≤ 680px | tabs stack vertically, single-column service rows, single-column contact cards |
| ≤ 520px | full-width buttons, single-column form, timeline rail hidden, single-column footer |

Verified with no horizontal overflow and no JS errors at 320, 390, 768, 1024,
1200 and 1440px.

## Before it goes live — replace these

1. **Hero background image.** The hero is currently dark teal with a soft
   turquoise arc. To use the "PLAN AHEAD" photo, add it as the first background
   layer on `<section class="blx-hero">` — the exact snippet is in the comment
   directly above that tag. Keep the dark gradient in front of the `url()` so
   the white headline stays readable.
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
6. **Association logos.** Currently text names, listed twice so the rail scrolls
   seamlessly. Swap the `<li>` contents for `<img>` tags in **both** lists.
7. **Video.** The play-button block links to `/webinar/`. Point it at the real
   video and drop a poster `<img>` inside the `<a class="blx-video">`.
8. **Nav / footer URLs.** Written as `/about/`, `/services/`, `/book-a-session/`
   and so on — adjust to your real permalinks.

## Accessibility

Visible focus rings (including on the CSS-only tabs), `aria-expanded` on the
burger, Escape closes the menu, visible labels on every form field, `aria-label`
on the star ratings, the review rail and the map iframes, and all motion —
reveals and the association marquee — disabled under `prefers-reduced-motion`.
