// One-off migration: turns the WordPress export in content-src/ (from the "Fetch site assets"
// workflow, mode: content) into clean content for the Astro site:
//   src/content/posts/<slug>.md        blog posts (frontmatter + clean HTML body)
//   src/content/services/<slug>.json   service pages split into typed sections
//   content-src/media-manifest.json    every image those use → downloaded by fetch-assets
// Run with `node scripts/migrate-wp.mjs`. Re-running overwrites the generated files.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { curateFaq } from './service-faq.mjs';
import { parse } from 'node-html-parser';
import { redirects, patterns } from './redirects.mjs';

const SITE = 'https://bartallaw.com';
const UPLOADS = `${SITE}/wp-content/uploads/`;
const media = new Map(); // local path → remote url

const decode = (s) => parse(`<p>${s}</p>`).text.trim();
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Map a WordPress upload URL to a local /images/wp/... path and remember it for download.
function localImage(url) {
  if (!url) return '';
  url = url.replace(/^http:/, 'https:');
  if (!url.startsWith(UPLOADS)) return url;
  const rel = url.slice(UPLOADS.length).replace(/^elementor\/thumbs\//, 'thumbs/');
  const local = `/images/wp/${rel}`;
  media.set(local, url);
  return local;
}

// Rewrite links to the old site as relative links so they stay on the new site.
function localHref(href = '') {
  href = href.trim();
  if (href.startsWith(SITE)) {
    const u = new URL(href);
    if (u.pathname.startsWith('/wp-content/uploads/')) return localImage(href);
    const path = u.pathname.endsWith('/') ? u.pathname : `${u.pathname}/`;
    return (redirects[path] || u.pathname) + u.hash;
  }
  if (href.startsWith('/') && redirects[href]) return redirects[href];
  if (href.startsWith('about:')) return '';
  // Booking links go to the site's own request form, so every enquiry is tracked.
  if (/calendly\.com\/bartallaw\/15min/.test(href)) return '/book-a-session/?type=intro';
  if (/calendly\.com\/bartallaw/.test(href)) return '/book-a-session/';
  return href;
}

const DROP = new Set(['script', 'style', 'svg', 'noscript', 'form', 'input', 'button', 'select', 'textarea', 'nav', 'iframe', 'video', 'source']);
const KEEP = new Set(['h2', 'h3', 'h4', 'h5', 'h6', 'p', 'ul', 'ol', 'li', 'blockquote', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'figure', 'figcaption', 'hr', 'strong', 'em', 'br', 'sup', 'sub', 'details', 'summary']);
const RENAME = { b: 'strong', i: 'em', h1: 'h2' };

// Recursively rebuild an element tree as clean, semantic HTML.
function clean(node) {
  if (node.nodeType === 3) return esc(node.text.replace(/\s+/g, ' '));
  if (node.nodeType !== 1) return '';
  const tag = node.rawTagName?.toLowerCase();
  const cls = node.getAttribute?.('class') || '';
  if (DROP.has(tag)) return '';
  if (/uag-hide-desktop|uagb-toc|wp-block-uagb-table-of-contents|elementor-widget-shortcode|ez-toc/.test(cls)) return '';

  // Accordions: Spectra FAQ and Elementor toggle → <details>
  if (/uagb-faq-child|elementor-toggle-item/.test(cls)) {
    const q = node.querySelector('.uagb-question, .elementor-toggle-title, .elementor-tab-title');
    const a = node.querySelector('.uagb-faq-content, .elementor-tab-content');
    if (q && a) return `<details><summary>${esc(q.text.trim())}</summary>${kids(a)}</details>`;
  }

  // Spectra / Elementor icon lists → real lists
  if (/wp-block-uagb-icon-list(\s|$)/.test(cls) && !/icon-list-child/.test(cls)) return `<ul>${kids(node)}</ul>`;
  if (/wp-block-uagb-icon-list-child/.test(cls)) { const t = kids(node).trim(); return t ? `<li>${t}</li>` : ''; }

  if (tag === 'img') {
    const src = node.getAttribute('src') || node.getAttribute('data-src') || '';
    if (!src || src.startsWith('data:')) return '';
    const alt = esc(node.getAttribute('alt') || '');
    const w = node.getAttribute('width'), h = node.getAttribute('height');
    return `<img src="${localImage(src)}" alt="${alt}"${w ? ` width="${w}"` : ''}${h ? ` height="${h}"` : ''} loading="lazy" decoding="async" />`;
  }
  if (tag === 'a') {
    let inner = kids(node).trim();
    if (!inner) return '';
    const href = localHref(node.getAttribute('href'));
    if (/^\s*https?:\/\/calendly\.com\//.test(inner)) inner = 'Request your Peace-of-Mind Planning Session';
    if (!href || href === '#') return inner;
    const ext = /^https?:/.test(href);
    const isBtn = /wp-block-button__link|uagb-buttons-repeater|elementor-button|kb-button/.test(cls);
    return `<a href="${esc(href)}"${isBtn ? ' class="btn btn--dark"' : ''}${ext ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>`;
  }
  const name = RENAME[tag] || tag;
  if (KEEP.has(name)) {
    const inner = kids(node);
    if (name === 'br' || name === 'hr') return `<${name} />`;
    if (!inner.trim() && !['td', 'th'].includes(name)) return '';
    if (/^h[2-6]$/.test(name)) return `<${name}>${inner.replace(/<\/?(strong|em)>/g, '').trim()}</${name}>`;
    return `<${name}>${inner}</${name}>`;
  }
  return kids(node); // unwrap div/span/section/etc.
}
const kids = (node) => node.childNodes.map(clean).join('');

function tidy(html) {
  return html
    .replace(/<strong>\s*<\/strong>/g, '')
    .replace(/<(h[2-6])>\s*<strong>([\s\S]*?)<\/strong>\s*<\/\1>/g, '<$1>$2</$1>')
    .replace(/<p>(\s|&nbsp;| )*<\/p>/g, '')
    .replace(/ /g, ' ')
    .replace(/\s+<\/(p|li|h[2-6])>/g, '</$1>')
    .replace(/<(p|li|h[2-6])>\s+/g, '<$1>')
    .replace(/(<br \/>\s*)+<\/p>/g, '</p>')
    .replace(/>\s*\n\s*</g, '>\n<')
    .replace(/<\/(p|h[2-6]|ul|ol|figure|blockquote|table|details)>/g, '</$1>\n')
    .trim();
}

// Obvious typos in the WordPress copy, fixed on the way through
const FIXES = [[/Peace of Maind/g, 'Peace of Mind'], [/partiular/g, 'particular'], [/Planing/g, 'Planning'], [/carrying for furry/g, 'caring for furry']];
// Headings the old site repeats by mistake: the second copy gets a title that matches its section.
const DUP_HEADINGS = {
  'Revocable or Irrevocable: Which Family Trust Fits?': 'Pros and Cons of a Family Trust',
  'Peace of Mind Through Advance Directives: Ensuring Your Healthcare Wishes are Honored': 'Choosing Alternate Health Care Proxies',
};
const dedupeHeadings = (html) => {
  const seen = new Set();
  return html.replace(/<h2>([^<]*)<\/h2>/g, (m, t) => {
    if (seen.has(t) && DUP_HEADINGS[t]) return `<h2>${DUP_HEADINGS[t]}</h2>`;
    seen.add(t);
    return m;
  });
};
// Old posts sometimes set whole paragraphs as headings; anything that long becomes a paragraph again.
const demoteLongHeadings = (html) => html.replace(/<(h[2-4])>([\s\S]*?)<\/\1>/g, (m, tag, inner) =>
  (textOf(inner).split(' ').filter(Boolean).length >= 14 ? `<p>${inner}</p>` : m));
const fix = (s) => demoteLongHeadings(dedupeHeadings(FIXES.reduce((acc, [a, b]) => acc.replace(a, b), s)));
const toHtml = (raw) => fix(tidy(clean(parse(`<div>${raw}</div>`))));
const textOf = (html) => parse(html).text.replace(/\s+/g, ' ').trim();
const summarize = (text, n = 158) => (text.length <= n ? text : text.slice(0, text.lastIndexOf(' ', n - 1)).replace(/[,;:.\s]+$/, '') + '…');

// ---------- Blog posts ----------
const posts = JSON.parse(await readFile('content-src/wp-posts.json', 'utf8'));
const mediaRows = JSON.parse(await readFile('content-src/wp-media.json', 'utf8'));
const mediaById = new Map(mediaRows.map((m) => [m.id, m]));

await rm('src/content/posts', { recursive: true, force: true });
await mkdir('src/content/posts', { recursive: true });
for (const p of posts) {
  const root = parse(`<div>${p.content.rendered}</div>`);
  // The posts open with a duplicated hero (title + image); the page template renders those.
  const firstFig = root.querySelector('figure');
  const heroImg = firstFig?.querySelector('img');
  let image = '', imageAlt = '';
  const fm = mediaById.get(p.featured_media);
  if (fm) { image = localImage(fm.source_url); imageAlt = fm.alt_text || ''; }
  else if (heroImg) {
    image = localImage((heroImg.getAttribute('src') || '').replace(/-\d+x\d+(\.\w+)$/, '$1'));
    imageAlt = heroImg.getAttribute('alt') || '';
  }
  if (heroImg) firstFig.remove();
  root.querySelectorAll('h1').forEach((h) => h.remove());
  let body = fix(tidy(clean(root)));
  if (!image) {
    // No featured image: promote the first image in the post body to be the cover
    const m = body.match(/<figure>(<img src="([^"]+)" alt="([^"]*)"[^>]*\/>)<\/figure>\n?|<img src="([^"]+)" alt="([^"]*)"[^>]*\/>/);
    if (m) { image = m[2] || m[4]; imageAlt = decode(m[3] || m[5] || ''); body = body.replace(m[0], ''); }
  }
  const title = decode(p.title.rendered);
  // Drop a leading paragraph that only repeats the title
  body = body.replace(/^<p>(<strong>)?([^<]*)(<\/strong>)?<\/p>\n?/, (m, a, t) => (decode(t) === title ? '' : m));
  const text = textOf(body);
  const firstPara = textOf(body.match(/<p>([\s\S]*?)<\/p>/)?.[1] || '');
  const description = summarize(firstPara.length > 60 ? firstPara : text);
  const words = text.split(' ').length;
  const fmYaml = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `date: ${p.date.slice(0, 10)}`,
    `image: ${JSON.stringify(image)}`,
    `imageAlt: ${JSON.stringify(imageAlt || title)}`,
    `readingMinutes: ${Math.max(1, Math.round(words / 230))}`,
    '---',
  ].join('\n');
  await writeFile(`src/content/posts/${p.slug}.md`, `${fmYaml}\n\n${body}\n`);
}
console.log(`✓ ${posts.length} posts`);

// ---------- Service pages ----------
const SERVICE_SLUGS = [
  'wills-and-trusts-services-in-new-york', 'estate-planning-services-in-new-york', 'nyc-asset-protection-lawyer-services',
  'healthcare-proxy', 'power-of-attorney', 'medicaid-planning-services', 'business-succession-planning',
  'probate-services', 'guardianship-services',
];
const pages = JSON.parse(await readFile('content-src/wp-pages.json', 'utf8'));
await rm('src/content/services', { recursive: true, force: true });
await mkdir('src/content/services', { recursive: true });

function sectionKind(heading) {
  if (/frequently asked/i.test(heading)) return 'faq';
  if (/what clients are saying|happy clients/i.test(heading)) return 'reviews';
  if (/our location/i.test(heading)) return 'location';
  if (/insights/i.test(heading)) return 'insights';
  return 'content';
}

for (const slug of SERVICE_SLUGS) {
  const page = pages.find((p) => p.slug === slug);
  const html = await readFile(`content-src/html/${slug}.html`, 'utf8');
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '');
  const body = toHtml(page.content.rendered);
  const doc = parse(`<div>${body}</div>`).firstChild;

  // Split on h2 into sections; the text before the first h2 (if any) joins the first section.
  const sections = [];
  let cur = { heading: '', nodes: [] };
  for (const n of doc.childNodes) {
    if (n.nodeType === 1 && n.rawTagName === 'h2') { if (cur.heading || cur.nodes.length) sections.push(cur); cur = { heading: n.text.trim(), nodes: [] }; }
    else if (n.nodeType === 3) { const t = n.text.trim(); if (t && !/^(Learn More|Read More|Click Here)$/i.test(t)) cur.nodes.push(parse(`<p>${esc(t)}</p>`).firstChild); }
    else cur.nodes.push(n);
  }
  sections.push(cur);

  const out = [];
  for (const s of sections) {
    const kind = sectionKind(s.heading);
    const htmlPart = s.nodes.map((n) => n.toString()).join('').trim();
    if (kind === 'faq') {
      const d = parse(htmlPart);
      let items = d.querySelectorAll('details').map((x) => ({ q: x.querySelector('summary').text.trim(), a: x.innerHTML.replace(/<summary>[\s\S]*?<\/summary>/, '').trim() }));
      if (!items.length) {
        // h3 question + following paragraphs
        let q = null;
        for (const n of d.childNodes) {
          if (n.nodeType !== 1) continue;
          if (n.rawTagName === 'h3') { q = { q: n.text.trim(), a: '' }; items.push(q); }
          else if (q) q.a += n.toString();
        }
      }
      items = curateFaq(slug, items.filter((i) => i.q && textOf(i.a)));
      out.push({ kind, heading: s.heading, items });
      continue;
    }
    if (kind !== 'content') { out.push({ kind, heading: s.heading }); continue; }

    // Content: lead html (before first h3) + h3 items
    const lead = []; const items = []; let item = null; const images = [];
    for (const n of s.nodes) {
      if (n.nodeType !== 1) continue;
      const imgs = n.querySelectorAll ? n.querySelectorAll('img') : [];
      if (n.rawTagName === 'img' || (n.rawTagName === 'p' && imgs.length && !n.text.trim())) {
        const img = n.rawTagName === 'img' ? n : imgs[0];
        images.push({ src: img.getAttribute('src'), alt: img.getAttribute('alt') || '' });
        continue;
      }
      if (n.rawTagName === 'h3') { item = { title: n.text.trim(), html: '' }; items.push(item); continue; }
      if (item && n.rawTagName === 'p' && /^<p><strong>[^<]*<\/strong><\/p>$/.test(n.toString()) && /\?$/.test(n.text.trim())) continue; // orphan sub-heading
      (item ? (item.html += n.toString()) : lead.push(n.toString()));
    }
    const links = [];
    const leadHtml = lead.join('').replace(/<p>\s*<a href="([^"]+)"[^>]*class="btn[^"]*"[^>]*>([\s\S]*?)<\/a>\s*<\/p>/g, (m, href, label) => { links.push({ href, label: textOf(label) }); return ''; })
      .replace(/<a href="([^"]+)" class="btn[^"]*"[^>]*>([\s\S]*?)<\/a>/g, (m, href, label) => { links.push({ href, label: textOf(label) }); return ''; });
    out.push({ kind, heading: s.heading, lead: leadHtml.trim(), items: items.filter((i) => i.title), images, links: links.filter((l) => l.href !== '#' && l.label) });
  }
  await writeFile(`src/content/services/${slug}.json`, JSON.stringify({ slug, title: decode(page.title.rendered), description, sections: out }, null, 2));
  console.log(`✓ service ${slug}: ${out.map((s) => s.kind[0]).join('')}`);
}

// ---------- Extra images used by hand-built pages ----------
for (const u of [
  '2024/12/Daphne-Bartal-Professional-Image.webp',
  'elementor/thumbs/Greg-Herman-Giddens-qwa70yb26954lxicnz64ysx3mj906nmxstgmoc3dsk.webp',
  'elementor/thumbs/Daphne-Bartal-scaled-qwbxr0zaba9xijj43jieehi1onhmib19x8xple0w44.webp',
  '2023/07/hands.webp', '2023/08/plan-ahead-1.webp', '2023/07/meet.webp', '2023/07/plan-ahead.webp',
  '2025/05/Estate-planner-holding-legal-documents-or-an-office-desk.webp',
]) localImage(UPLOADS + u);

await writeFile('public/_redirects', '# Old WordPress addresses → new pages (generated by scripts/migrate-wp.mjs from scripts/redirects.mjs)\n' + [...Object.entries(redirects), ...patterns].map(([a, b]) => `${a} ${b} 301`).join('\n') + '\n');
await writeFile('content-src/media-manifest.json', JSON.stringify(Object.fromEntries([...media].sort()), null, 1));
console.log(`✓ ${media.size} images in content-src/media-manifest.json`);
