// Single source of truth for firm details, links and repeated content.
// Edit here and every page that uses it updates.

export const site = {
  name: 'Bartal Law Life & Legacy',
  legalName: 'Bartal Law P.C.',
  tagline: 'Life & Legacy',
  phone: '+1 718 475 2115',
  phoneHref: 'tel:+17184752115',
  email: 'support@bartallaw.com',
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
    instagram: 'https://www.instagram.com/bartal_law/',
    facebook: 'https://www.facebook.com/profile.php?id=100095697904985',
  },
  offices: [
    {
      name: 'Queens / Long Island Office',
      street: '61-43 186th St., Suite 465',
      city: 'Fresh Meadows',
      region: 'NY',
      postal: '11365',
      note: '',
      maps: 'https://www.google.com/maps/search/?api=1&query=61-43+186th+St+Suite+465+Fresh+Meadows+NY+11365',
    },
    {
      name: 'Manhattan / NYC Office',
      street: '43 West 43rd St., Suite 437',
      city: 'New York',
      region: 'NY',
      postal: '10036',
      note: 'By appointment',
      maps: 'https://www.google.com/maps/search/?api=1&query=43+West+43rd+St+Suite+437+New+York+NY+10036',
    },
  ],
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
] as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/estate-planning-services-in-new-york/', children: services },
  { label: 'FAQ', href: '/faq/' },
  { label: 'News & Links', href: '/news-links/' },
  { label: 'Contact Us', href: '/contact-us/' },
];

export const credentials = [
  '15+ years of practice',
  'Tax LL.M.',
  'Flat fees, no surprises',
  'Admitted in NY, CA & D.C.',
];

export const audiences = [
  { title: 'New parents and growing families', text: 'Name guardians and protect your children’s inheritance.', href: '/wills-and-trusts-services-in-new-york/', icon: 'family' },
  { title: 'Blended families', text: 'Make sure everyone you love is provided for, the way you intend.', href: '/estate-planning-services-in-new-york/', icon: 'heart' },
  { title: 'Business owners', text: 'Plan succession so your business outlasts you.', href: '/business-succession-planning/', icon: 'briefcase' },
  { title: 'Special-needs families', text: 'Provide support without risking government benefits.', href: '/estate-planning-services-in-new-york/', icon: 'hand' },
  { title: 'Caring for aging parents', text: 'Medicaid planning, powers of attorney and healthcare proxies.', href: '/medicaid-planning-services/', icon: 'home' },
  { title: 'Facing an emergency', text: 'Urgent directives and guardianship when time matters.', href: '/guardianship-services/', icon: 'alert' },
];

export const tiers = [
  {
    name: 'Emergencies',
    blurb: 'The documents that protect you and your family if something happens tomorrow.',
    items: ['Powers of Attorney', 'Advance Healthcare Directives', 'HIPAA Authorization', 'Temporary Guardianship Designations', 'Household Emergency Binder'],
  },
  {
    name: 'Planning',
    blurb: 'A complete plan for your assets, your children and your future care.',
    items: ['Wills', 'Trusts', 'Guardianship Designations', 'Children Protection Planning', 'Pet Trust', 'Special Needs Planning', 'Medicaid Planning', 'Asset Transfers', 'Business Succession Planning', 'Digital Asset Management', 'Probate / Administration'],
  },
  {
    name: 'Legacy',
    blurb: 'Pass on more than money: your values, your stories and your generosity.',
    items: ['Sharing Values and Dreams', 'Charitable Gift Giving', 'Irrevocable Trusts', 'Building Generational Wealth and Legacy', 'Video, Audio, or Written Messages', 'And more…'],
  },
];

export const process = [
  { title: 'Peace-of-Mind Planning Session', text: 'We meet via Zoom or phone to hear your needs, explain your options and discuss our flat fees, so you can make informed decisions.' },
  { title: 'Design Meeting', text: 'We dive into your family and asset details in a virtual working session and design a tailored, comprehensive estate plan.' },
  { title: 'Review Meeting', text: 'Before anything is finalized, we review the plan together for any last revisions.' },
  { title: 'Signing Ceremony', text: 'You sign with a notary and witnesses, then receive your official documents in a binder to keep somewhere safe.' },
  { title: 'Ongoing Maintenance & Advice', text: 'A complimentary review every 1–3 years, plus guidance and support through every stage of life.' },
];

export const sessionPromises = [
  { lead: 'I will answer all of your questions', rest: 'and listen as you share your goals, concerns and objectives.' },
  { lead: 'I’ll map out your options,', rest: 'including a will versus a trust, so you can decide what’s best for your family.' },
  { lead: 'I’ll review our process and flat-fee pricing', rest: 'so you know exactly what your investment will be and how long it will take.' },
  { lead: 'If we’re a good fit,', rest: 'we’ll discuss next steps. And if not, that’s fine too!' },
  { lead: 'Either way, you’ll leave clearer than ever', rest: 'about what you really need (and really don’t need) to protect your family.' },
];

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
