// llms-full.txt: the full text of the service pages, FAQ and articles in one plain file,
// for AI assistants that read a whole site at once. Summary version: /llms.txt.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site as firm } from '../data/site';
import { faqs } from '../data/faq';
import { toText } from '../lib/plaintext';

export const GET: APIRoute = async ({ site }) => {
  const base = site!.toString();
  const url = (p: string) => new URL(p, site).toString();
  const services = (await getCollection('services')).sort((a, b) => a.data.title.localeCompare(b.data.title));
  const posts = (await getCollection('posts')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  const serviceText = services.map((s) => {
    const parts = s.data.sections
      .filter((sec) => sec.kind === 'content' || sec.kind === 'faq')
      .map((sec) => {
        const items = (sec.items ?? []).map((it) => it.q ? `### ${it.q}\n\n${toText(it.a ?? '', base)}` : `${it.title ? `### ${it.title}\n\n` : ''}${toText(it.html ?? '', base)}`);
        return [`## ${sec.heading}`, sec.lead ? toText(sec.lead, base) : '', ...items].filter(Boolean).join('\n\n');
      });
    return `# ${s.data.title}\n\nURL: ${url(`/${s.data.slug}/`)}\n\n${s.data.description}\n\n${parts.join('\n\n')}`;
  });

  const faqText = faqs.map((f) => `## ${f.q}\n\n${f.a.map((p) => Array.isArray(p) ? p.map((x) => `- ${toText(x, base)}`).join('\n') : toText(p, base)).join('\n\n')}`);

  const postText = posts.map((p) => `# ${p.data.title}\n\nURL: ${url(`/${p.id}/`)}\nPublished: ${p.data.date.toISOString().slice(0, 10)}\n\n${toText(p.body ?? '', base)}`);

  const body = `# ${firm.legalName} (${firm.name}): full text

Source: ${base}
Contact: ${firm.phone} · ${firm.email} · ${url('/book-a-session/')}
Information on this site is general and is not legal advice. Contacting the firm does not create an attorney-client relationship.

---

${serviceText.join('\n\n---\n\n')}

---

# Frequently asked questions

URL: ${url('/faq/')}

${faqText.join('\n\n')}

---

${postText.join('\n\n---\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
