import type { APIRoute } from 'astro';
import { postUrls, pageUrls, sitemapIndex } from '../lib/sitemap';
export const GET: APIRoute = async ({ site }) => {
  const latest = (urls: { lastmod?: string }[]) => urls.map((u) => u.lastmod).filter(Boolean).sort().pop();
  const posts = await postUrls(site!);
  const pages = await pageUrls(site!);
  return sitemapIndex([
    { loc: new URL('/post-sitemap.xml', site).toString(), lastmod: latest(posts) },
    { loc: new URL('/page-sitemap.xml', site).toString(), lastmod: latest(pages) },
  ]);
};
