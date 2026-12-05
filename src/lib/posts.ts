import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

// Topics are inferred from each post's title so the blog can be filtered without
// re-tagging 70 WordPress posts by hand.
export const topics = [
  { id: 'trusts', label: 'Trusts', match: /trust|utma/i },
  { id: 'wills', label: 'Wills', match: /\bwills?\b|intestacy/i },
  { id: 'medicaid', label: 'Medicaid & Elder Care', match: /medicaid|aging|elder|healthcare|health care/i },
  { id: 'probate', label: 'Probate', match: /probate|distribut|executor/i },
  { id: 'poa', label: 'Power of Attorney', match: /power of attorney/i },
  { id: 'family', label: 'Family & Children', match: /child|kid|famil|guardian|spouse|divorce|grandchild|lgbtq|gen z|pet|parent/i },
  { id: 'tax', label: 'Tax & Finance', match: /tax|gift|obbba|money|cost|insurance|llc|business|asset/i },
] as const;

export const topicsFor = (title: string) => topics.filter((t) => t.match.test(title)).map((t) => t.id);

export async function getPosts() {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (d: Date) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** Posts related to a set of keywords (title match), newest first, excluding one slug. */
export function related(posts: Post[], keywords: readonly string[], exclude?: string, n = 3) {
  const kw = keywords.map((k) => k.toLowerCase());
  const scored = posts
    .filter((p) => p.id !== exclude)
    .map((p) => ({ p, s: kw.reduce((acc, k) => acc + (p.data.title.toLowerCase().includes(k) ? 1 : 0), 0) }));
  const hits = scored.filter((x) => x.s > 0).sort((a, b) => b.s - a.s || b.p.data.date.valueOf() - a.p.data.date.valueOf()).map((x) => x.p);
  const rest = posts.filter((p) => p.id !== exclude && !hits.includes(p));
  return [...hits, ...rest].slice(0, n);
}
