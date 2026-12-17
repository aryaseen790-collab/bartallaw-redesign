// Turns article HTML as the site editor (/admin) saves it into the site's article markup.
// The editor's rich-text mode only keeps plain HTML (no classes, no <details>), so a few simple
// writing conventions carry the design instead:
//
//   • A paragraph that is just one link      → a button            (e.g. "Book a session" on its own line)
//   • A paragraph that is just one picture   → a full-width figure (optionally linked)
//   • Under a "Frequently Asked Questions" heading (H2), each small heading (H3) and the paragraph
//     or list right after it               → a click-to-open question
//
// Older articles written before the editor already use the final markup; it passes through unchanged.

const LINK_ONLY = /<p>\s*(<a\b(?:(?!<\/a>)[^])*?<\/a>)\s*<\/p>/g;
const IMAGE_ONLY = /<p>\s*((?:<a\b[^>]*>\s*)?<img\b[^>]*>(?:\s*<\/a>)?)\s*<\/p>/g;
const FAQ_HEADING = /frequently asked questions|\bfaqs?\b/i;

const withAttrs = (tag: string, add: Record<string, string>) =>
  Object.entries(add).reduce((t, [k, v]) => (new RegExp(`\\s${k}=`).test(t) ? t : t.replace(/\s*\/?>$/, ` ${k}="${v}">`)), tag);

const toButton = (anchor: string) => {
  if (/<img\b/i.test(anchor)) return null; // a linked picture, handled by IMAGE_ONLY
  const open = anchor.match(/^<a\b[^>]*>/)![0];
  const cls = open.match(/\sclass="([^"]*)"/)?.[1] ?? '';
  const next = cls.includes('btn')
    ? open
    : open.includes(' class="') ? open.replace(' class="', ' class="btn btn--dark ') : open.replace(/^<a\b/, '<a class="btn btn--dark"');
  return `<p class="post-btn">${next}${anchor.slice(open.length)}</p>`;
};

function faqToAccordions(html: string) {
  // Split at each H2 so a FAQ section only runs until the next H2.
  return html.split(/(?=<h2[\s>])/).map((section) => {
    const h2 = section.match(/^<h2[^>]*>([\s\S]*?)<\/h2>/);
    if (!h2 || !FAQ_HEADING.test(h2[1].replace(/<[^>]+>/g, ''))) return section;
    return section.replace(
      /<h3\b[^>]*>([\s\S]*?)<\/h3>\s*(<(p|ul|ol)\b[\s\S]*?<\/\3>)/g,
      (_m, q: string, answer: string) => `<details><summary>${q.trim()}</summary>${answer}</details>`,
    );
  }).join('');
}

export function editorHtmlToSite(html: string): string {
  return faqToAccordions(
    html
      .replace(IMAGE_ONLY, (_m, inner: string) => `<figure>${inner.replace(/<img\b[^>]*>/, (img) => withAttrs(img, { loading: 'lazy', decoding: 'async' }))}</figure>`)
      .replace(LINK_ONLY, (m, anchor: string) => toButton(anchor) ?? m),
  );
}
