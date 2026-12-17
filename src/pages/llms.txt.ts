// llms.txt (https://llmstxt.org): a short, structured guide to the site for AI assistants.
// Built from the same data as the pages, so it stays current. Full text: /llms-full.txt.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site as firm } from '../data/site';
import { googleProfile } from '../data/reviews';

export const GET: APIRoute = async ({ site }) => {
  const url = (p: string) => new URL(p, site).toString();
  const services = (await getCollection('services')).sort((a, b) => a.data.title.localeCompare(b.data.title));
  const posts = (await getCollection('posts')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  const offices = firm.offices.map((o) => `- ${o.name}: ${o.street}, ${o.city}, ${o.region} ${o.postal}${o.note ? ` (${o.note.toLowerCase()})` : ''}`);

  const body = `# ${firm.legalName} (${firm.name})

> Flat-fee estate planning law firm in New York, led by Daphne Bartal, Esq., Tax LL.M. Wills, trusts, powers of attorney, health care proxies, Medicaid planning, asset protection, guardianship, probate, business succession and cross-border / international planning, for individuals and families. Offices in Queens and Manhattan; meetings on Zoom, by phone or in person.

- Phone: ${firm.phone}
- Email: ${firm.email}
- Google rating: ${googleProfile.rating.toFixed(1)} from ${googleProfile.count} reviews
- Pricing: flat fees, explained in the Peace-of-Mind Planning Session
- First step: a free 15-minute intro call, or a 60-minute Peace-of-Mind Planning Session (${url('/book-a-session/')})
${offices.join('\n')}

Information on this site is general and is not legal advice. Contacting the firm does not create an attorney-client relationship.

## Services

${services.map((s) => `- [${s.data.title}](${url(`/${s.data.slug}/`)}): ${s.data.description}`).join('\n')}

## About the firm

- [About Bartal Law](${url('/about/')}): Daphne Bartal and the team, approach and memberships
- [Frequently asked questions](${url('/faq/')}): costs, timelines, wills versus trusts and more
- [Book a session](${url('/book-a-session/')}): request a free 15-minute call or a Peace-of-Mind Planning Session
- [Contact](${url('/contact-us/')}): phone, email, office addresses and a message form

## Articles

${posts.map((p) => `- [${p.data.title}](${url(`/${p.id}/`)}): ${p.data.description.replace(/\s+/g, ' ').trim()}`).join('\n')}

## Optional

- [Full text of services, FAQ and articles](${url('/llms-full.txt')})
- [News & links](${url('/news-links/')})
- [Privacy policy](${url('/privacy-policy/')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
