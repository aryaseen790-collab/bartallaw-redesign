// robots.txt: everything may be crawled, including AI search assistants, so the firm can be
// found and cited there too. The thank-you page carries its own noindex tag; the site editor
// (/admin/) is kept out of search results.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = site!.toString().replace(/\/$/, '');
  return new Response(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin/',
      '',
      `Sitemap: ${base}/sitemap_index.xml`,
      '',
      '# A plain-text guide to this site for AI assistants:',
      `# ${base}/llms.txt`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
