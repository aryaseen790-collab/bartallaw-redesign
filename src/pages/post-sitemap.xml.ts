import type { APIRoute } from 'astro';
import { postUrls, urlset } from '../lib/sitemap';
export const GET: APIRoute = async ({ site }) => urlset(await postUrls(site!));
