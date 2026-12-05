// Single source of truth for firm details, links and repeated content.
// Edit here and every page that uses it updates.

export const site = {
  name: 'Bartal Law Life & Legacy',
  legalName: 'Bartal Law P.C.',
  tagline: 'Life & Legacy',
  phone: '+1 718 475 2115',
  phoneHref: 'tel:+17184752115',
  email: 'support@bartallaw.com',
  bookingUrl: 'https://calendly.com/bartallaw/peace-of-mind-planning-session',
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

export const services = [
  { label: 'Wills & Trusts', href: '/wills-and-trusts-services-in-new-york/' },
  { label: 'Estate Planning', href: '/estate-planning-services-in-new-york/' },
  { label: 'Asset Protection', href: '/nyc-asset-protection-lawyer-services/' },
  { label: 'Healthcare Proxy', href: '/healthcare-proxy/' },
  { label: 'Power of Attorney', href: '/power-of-attorney/' },
  { label: 'Medicaid Planning', href: '/medicaid-planning-services/' },
  { label: 'Business Succession Planning', href: '/business-succession-planning/' },
  { label: 'Probate', href: '/probate-services/' },
  { label: 'Guardianship', href: '/guardianship-services/' },
];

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

export const reviews = [
  { name: 'Sarit K.', text: 'They provided me with both professional and compassionate service, making the entire estate planning process feel personal and stress-free.', url: 'https://www.google.com/maps/contrib/112308465585213152294/reviews' },
  { name: 'Zvi A.', text: 'The attorney from Bartal Law in Queens, NY assisted our family with a probate matter. She was professional, answered all our questions, and the service was efficient and reasonably priced. Thank you very much!', url: 'https://www.google.com/maps/contrib/113396586426949707998/reviews' },
  { name: 'Olivier A.', text: 'Fantastic service. They are nice, honest and the price was better than other law firms I contacted before. If I had to look again for a law firm I would still choose Bartal Law Life & Legacy Planning.', url: 'https://www.google.com/maps/contrib/109709583962404414820/reviews' },
  { name: 'Camille Obadia B.', text: 'One of the best law firms in the business. I like the personal attention that they give. They learn about your needs so they can help you in the best way possible. Nice people and very professional with lots of experience.', url: 'https://www.google.com/maps/contrib/105277121028313117703/reviews' },
  { name: 'Channa G.', text: 'Attorney Bartal is quite knowledgeable in her field! If you need an estate plan to assist your family to get things in order in the event of an emergency, give her a call.', url: 'https://www.google.com/maps/contrib/107010754182719464262/reviews' },
  { name: 'Zvi Wilor T.', text: 'Ty great', url: 'https://www.google.com/maps/contrib/110209971150563706260/reviews' },
];
