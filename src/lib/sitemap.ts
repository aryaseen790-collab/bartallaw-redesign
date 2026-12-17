// Sitemaps in the same layout as the old WordPress (Yoast) site, which Google Search Console
// already knows: /sitemap_index.xml → /post-sitemap.xml (articles) + /page-sitemap.xml (pages).
import { getCollection } from 'astro:content';

export type Url = { loc: string; lastmod?: string; image?: string };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const day = (d: Date) => d.toISOString().slice(0, 10);

// Pages that are not articles. Thank-you (noindex) and 404 are left out on purpose.
const STATIC_PAGES = ['/', '/about/', '/contact-us/', '/book-a-session/', '/faq/', '/news-links/', '/privacy-policy/'];

export async function postUrls(site: URL): Promise<Url[]> {
  const posts = (await getCollection('posts')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return posts.map((p) => ({ loc: new URL(`/${p.id}/`, site).toString(), lastmod: day(p.data.date), image: new URL(p.data.image, site).toString() }));
}

export async function pageUrls(site: URL): Promise<Url[]> {
  const services = (await getCollection('services')).sort((a, b) => a.data.title.localeCompare(b.data.title));
  const newest = (await getCollection('posts')).reduce((m, p) => (p.data.date > m ? p.data.date : m), new Date(0));
  return [
    ...STATIC_PAGES.map((p) => ({ loc: new URL(p, site).toString(), ...(p === '/' || p === '/news-links/' ? { lastmod: day(newest) } : {}) })),
    ...services.map((s) => ({ loc: new URL(`/${s.data.slug}/`, site).toString() })),
  ];
}

export function urlset(urls: Url[]): Response {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `  <url>
    <loc>${esc(u.loc)}</loc>${u.lastmod ? `
    <lastmod>${u.lastmod}</lastmod>` : ''}${u.image ? `
    <image:image><image:loc>${esc(u.image)}</image:loc></image:image>` : ''}
  </url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

export function sitemapIndex(maps: { loc: string; lastmod?: string }[]): Response {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${maps.map((m) => `  <sitemap>
    <loc>${esc(m.loc)}</loc>${m.lastmod ? `
    <lastmod>${m.lastmod}</lastmod>` : ''}
  </sitemap>`).join('\n')}
</sitemapindex>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
