// Frequently asked questions, edited at /admin (FAQ). `featured` items also appear on the homepage.
// Each answer is HTML (paragraphs and bullet lists) written by the editor.
import data from './cms/faq.json';

export type Faq = { q: string; a: string; featured?: boolean };

export const faqs: Faq[] = data.items.map((f) => ({ q: f.question, a: f.answer, featured: !!f.featured }));
