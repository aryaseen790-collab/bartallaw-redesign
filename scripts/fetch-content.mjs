// Copies the text content of the current WordPress site (pages, posts, media list and
// rendered HTML of key pages) into content-src/, so the Astro pages can be written
// from the real copy. Run via the "Fetch site assets" GitHub Action (mode: content).
import { mkdir, writeFile } from 'node:fs/promises';

const SITE = 'https://bartallaw.com';
const UA = { 'User-Agent': 'Mozilla/5.0 (content migration)' };
await mkdir('content-src/html', { recursive: true });

async function getJson(path) {
  const all = [];
  for (let page = 1; page < 20; page++) {
    const res = await fetch(`${SITE}${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`, { headers: UA });
    if (!res.ok) { console.log(`${path} page ${page}: HTTP ${res.status}`); break; }
    const rows = await res.json();
    all.push(...rows);
    if (rows.length < 100) break;
  }
  return all;
}

for (const [name, path] of Object.entries({
  pages: '/wp-json/wp/v2/pages?_fields=id,slug,link,title,content,excerpt,parent,menu_order,yoast_head_json',
  posts: '/wp-json/wp/v2/posts?_fields=id,slug,link,date,title,content,excerpt,categories,featured_media,yoast_head_json',
  media: '/wp-json/wp/v2/media?_fields=id,slug,source_url,alt_text,media_details',
})) {
  const rows = await getJson(path);
  await writeFile(`content-src/wp-${name}.json`, JSON.stringify(rows, null, 1));
  console.log(`✓ ${name}: ${rows.length}`);
}

const urls = [
  '/', '/about/', '/contact-us/', '/news-links/', '/privacy-policy/', '/faq/',
  '/wills-and-trusts-services-in-new-york/', '/estate-planning-services-in-new-york/',
  '/nyc-asset-protection-lawyer-services/', '/healthcare-proxy/', '/power-of-attorney/',
  '/medicaid-planning-services/', '/business-succession-planning/', '/probate-services/',
  '/guardianship-services/',
];
for (const u of urls) {
  const res = await fetch(SITE + u, { headers: UA });
  const name = u === '/' ? 'home' : u.replace(/^\/|\/$/g, '');
  await writeFile(`content-src/html/${name}.html`, await res.text());
  console.log(`${res.ok ? '✓' : '✗'} ${u} → ${res.status}`);
}
