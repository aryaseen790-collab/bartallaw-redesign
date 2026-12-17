// Which FAQ questions each service page shows, in order. The old site repeated whole FAQ tabs and
// listed many keyword variations of the same question; general questions about the firm live on
// /faq/. Questions are matched case-insensitively; when a question appears twice, the version with
// the fuller answer is used (answers over 3,000 characters are broken imports and are skipped).
// Pages not listed keep their own questions, de-duplicated, up to MAX.
export const MAX = 8;
export const SERVICE_FAQ = {
  'estate-planning-services-in-new-york': [
    'What is estate planning?',
    'Isn’t estate planning just for the wealthy?',
    'Is a simple Will enough?',
    'I’m not married – do I need an estate plan?',
    'Can’t I just do my will online or through Legal Zoom?',
    'How much does estate planning cost?',
    'How long does the process take?',
    'What if I need to update my estate planning documents?',
  ],
  'wills-and-trusts-services-in-new-york': [
    'What are wills and trusts?',
    'What is the difference between wills and trusts?',
    'Why are trusts better than wills?',
    'Why do people do wills instead of trusts?',
    'Are wills and trusts public records?',
    'How do wills and trusts work together?',
    'How much are wills and trusts?',
    'Who writes wills and trusts?',
  ],
};

// Same wording on two pages reads as repetition; make the question specific to its page.
const RENAME = {
  'business-succession-planning': { 'How long does the process take?': 'How long does business succession planning take?' },
};

const norm = (q) => q.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']+/g, ' ').trim();

export function curateFaq(slug, items) {
  const best = new Map();
  for (const it of items) {
    const k = norm(it.q);
    const len = it.a.length;
    if (len > 3000) continue;
    if (!best.has(k) || len > best.get(k).a.length) best.set(k, it);
  }
  const pick = SERVICE_FAQ[slug];
  const list = pick ? pick.map((q) => best.get(norm(q))).filter(Boolean) : [...best.values()].slice(0, MAX);
  const names = RENAME[slug] || {};
  return list.map((it) => (names[it.q] ? { ...it, q: names[it.q] } : it));
}
