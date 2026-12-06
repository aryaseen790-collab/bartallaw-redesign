// Old WordPress addresses that no longer exist → their closest page on the new site.
// Used by migrate-wp.mjs (to fix links inside posts) and written to public/_redirects
// (so outside links and bookmarks keep working on Cloudflare).
export const redirects = {
  '/safeguarding-your-familys-future-choosing-alternate-health-care-proxies/': '/healthcare-proxy-estate-planning/',
  '/peace-of-mind-through-advance-directives-ensuring-your-healthcare-wishes-are-honored/': '/healthcare-proxy-estate-planning/',
  '/estate-planning-services/': '/estate-planning-services-in-new-york/',
  '/importance-powers-of-attorney-estate-planning/': '/how-to-get-a-power-of-attorney/',
  '/avoid-these-common-mistakes-why-you-cant-create-an-estate-plan-alone/': '/effective-estate-planning-guide-mistakes-myths/',
  '/a-comprehensive-guide-to-effective-estate-planning/': '/effective-estate-planning-guide-mistakes-myths/',
  '/trusts-the-pros-cons/': '/trusts-explained-types-pros-and-cons/',
  '/5-ways-to-safeguard-your-home-from-soaring-healthcare-expenses-with-medicaid-planning/': '/medicaid-planning-services/',
  '/how-to-set-up-a-trust-in-new-york/': '/how-to-set-up-a-living-trust-in-new-york/',
  '/how-much-does-an-estate-have-to-be-worth-to-go-to-probate/': '/what-is-probate-nyc-costs-timelines-and-requirements/',
  '/newsletter/': '/news-links/',
  '/newsletter-2/': '/news-links/',
  '/blog/': '/news-links/',
  '/home/': '/',
  '/about-2/': '/',
};

// WordPress-wide addresses (archives, feeds, uploaded files). Only written to public/_redirects.
export const patterns = [
  ['/wp-content/uploads/*', '/images/wp/:splat'],
  ['/feed/', '/news-links/'],
  ['/feed', '/news-links/'],
  ['/comments/feed/', '/news-links/'],
  ['/*/feed/', '/:splat/'],
  ['/category/*', '/news-links/'],
  ['/tag/*', '/news-links/'],
  ['/author/*', '/about/'],
  ['/page/*', '/news-links/'],
  // Old or other sitemap names → the sitemap index (post-sitemap.xml and page-sitemap.xml are real files).
  ['/sitemap-index.xml', '/sitemap_index.xml'],
  ['/sitemap.xml', '/sitemap_index.xml'],
  ['/wp-sitemap.xml', '/sitemap_index.xml'],
  ['/category-sitemap.xml', '/sitemap_index.xml'],
  ['/author-sitemap.xml', '/sitemap_index.xml'],
  ['/sitemap-0.xml', '/sitemap_index.xml'],
];
