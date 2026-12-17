// Single source of truth for firm details, links and repeated content.
// Wording that the firm edits itself (at /admin) lives in src/data/cms/*.json; this file wires it in.
import business from './cms/business.json';
import home from './cms/home.json';

export const site = {
  name: business.name,
  legalName: business.legalName,
  tagline: business.tagline,
  phone: business.phone,
  phoneHref: 'tel:' + business.phone.replace(/[^\d+]/g, ''),
  email: business.email,
  areaServed: business.areaServed,
  // Calendly is offered only AFTER someone has sent the site's own request form (on /thank-you/),
  // with their details and lead source passed along, so every booking is still traceable.
  bookingUrl: 'https://calendly.com/bartallaw/peace-of-mind-planning-session',
  chatUrl: 'https://calendly.com/bartallaw/15min',
  // Where the enquiry forms deliver. Each enquiry arrives by email with its lead source attached.
  //  - 'formsubmit': works with no sign-up. The FIRST enquiry sends a one-time "Activate form"
  //    email to `email` (support@): click it once, then every enquiry is delivered.
  //  - 'web3forms': get a free access key at web3forms.com and paste it in `web3formsKey`.
  //  - 'formspree': paste your form endpoint (https://formspree.io/f/xxxx) in `formspreeEndpoint`.
  form: {
    // Where enquiries are emailed. TEMPORARY: a test inbox while the form is checked.
    // Set back to '' (empty = the firm's email above) once testing is done.
    to: 'aryaseen790@gmail.com',
    provider: 'formsubmit' as 'formsubmit' | 'web3forms' | 'formspree',
    web3formsKey: '',
    formspreeEndpoint: '',
  },
  social: {
    instagram: business.instagram,
    facebook: business.facebook,
  },
  offices: business.offices.map((o) => ({
    ...o,
    maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${o.street} ${o.city} ${o.region} ${o.postal}`),
  })),
};

// Service pages. Their text lives in src/content/services/<slug>.json (migrated from WordPress).
export const services = [
  { label: 'Wills & Trusts', href: '/wills-and-trusts-services-in-new-york/', image: '/images/wp/2026/04/Living-Trust-Agreement.webp', alt: 'A living trust agreement with a pen, key and sealed envelope', review: 'trusts', blurb: 'Wills, living trusts and revocable trusts that keep your family out of court.', keywords: ['trust', 'will'] },
  { label: 'Estate Planning', href: '/estate-planning-services-in-new-york/', image: '/images/wp/2026/06/Family-Reviewing-a-Trust-Together.webp', alt: 'A family reviewing estate planning documents together at the kitchen table', review: 'estate', blurb: 'A complete, flat-fee plan for your assets, your children and your future care.', keywords: ['estate plan'] },
  { label: 'Asset Protection', href: '/nyc-asset-protection-lawyer-services/', image: '/images/wp/2025/05/Estate-planner-holding-legal-documents-or-an-office-desk.webp', alt: 'An attorney reviewing legal documents at an office desk', review: 'trusts', blurb: 'Shield what you’ve built from creditors, lawsuits and long-term-care costs.', keywords: ['asset', 'creditor', 'irrevocable'] },
  { label: 'Healthcare Proxy', href: '/healthcare-proxy/', image: '/images/wp/2025/01/Healthcare-Proxy-Services.webp', alt: 'Two healthcare professionals reviewing a healthcare proxy document', review: 'medicaid', blurb: 'Name who speaks for you when you can’t speak for yourself.', keywords: ['health', 'proxy'] },
  { label: 'Power of Attorney', href: '/power-of-attorney/', image: '/images/wp/2025/12/How-to-Get-Power-of-Attorney.webp', alt: 'A power of attorney document on a lawyer’s desk', review: 'estate', blurb: 'Durable, financial and medical powers of attorney under New York law.', keywords: ['power of attorney'] },
  { label: 'Medicaid Planning', href: '/medicaid-planning-services/', image: '/images/wp/2025/01/Medicaid-Planning-In-New-York-1024x579.webp', alt: 'Medicaid planning documents and a stethoscope on a desk', review: 'medicaid', blurb: 'Qualify for long-term care while protecting your home and savings.', keywords: ['medicaid', 'aging', 'elder'] },
  { label: 'Business Succession Planning', href: '/business-succession-planning/', image: '/images/wp/2025/01/Business-Succession-Planning-In-New-York-1024x579.webp', alt: 'A handshake in front of the New York skyline at sunset', review: 'estate', blurb: 'Make sure your business outlasts you, on your terms.', keywords: ['business', 'llc'] },
  { label: 'Probate', href: '/probate-services/', image: '/images/wp/2025/06/Probate-petition.webp', alt: 'A probate petition being reviewed on a desk with a gavel', review: 'probate', blurb: 'Guidance for executors and families through New York probate.', keywords: ['probate', 'executor', 'intestacy'] },
  { label: 'Guardianship', href: '/guardianship-services/', image: '/images/wp/2024/03/When-Is-Financial-Guardianship-Needed.webp', alt: 'A family with young children and their dog at home', review: 'estate', blurb: 'Guardianship for minors and adults who need someone in their corner.', keywords: ['guardian'] },
  // No page of its own yet: opens the booking form with this service ticked.
  { label: 'Cross-Border & Int’l Planning', href: '/book-a-session/?topic=cross-border', image: '/images/wp/2024/10/Navigating-Estate-Planning-for-Non-US-Citizen-Spouses.webp', alt: 'A couple reviewing estate planning documents together', review: 'estate', blurb: 'Planning for families with homes, accounts, heirs or citizenship in more than one country.', keywords: ['international', 'cross-border', 'non-us', 'citizen', 'foreign'] },
] as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/estate-planning-services-in-new-york/', children: services },
  { label: 'FAQ', href: '/faq/' },
  { label: 'News & Links', href: '/news-links/' },
  { label: 'Contact Us', href: '/contact-us/' },
];

export const credentials = business.credentials;

export const audiences = home.audiences.cards.map((c) => ({ ...c, href: c.link }));
export const tiers = home.services.tiers;
export const process = home.process.steps;
export const sessionPromises = home.booking.promises.map((p) => ({ lead: p.bold, rest: p.rest }));

export const associations = [
  { name: 'Suffolk County Bar Association', file: 'suffolk-county-bar.webp' },
  { name: 'New York State Bar Association', file: 'nysba.webp' },
  { name: 'American Bar Association', file: 'aba.webp' },
  { name: 'New York City Bar', file: 'nyc-bar.webp' },
  { name: 'NAELA', file: 'naela.webp' },
  { name: 'WealthCounsel', file: 'wealthcounsel.webp' },
  { name: 'Estate Planning Council', file: 'estate-planning-council.webp' },
  { name: 'NYC Courts', file: 'nyc-courts.webp' },
  { name: 'AARP', file: 'aarp.webp' },
  { name: 'Avvo', file: 'avvo.webp' },
  { name: 'ARAG', file: 'arag.webp' },
];

// Google reviews live in src/data/reviews.ts
