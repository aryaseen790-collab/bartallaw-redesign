import type { APIRoute } from 'astro';
import { pageUrls, urlset } from '../lib/sitemap';
export const GET: APIRoute = async ({ site }) => urlset(await pageUrls(site!));
