// Real Google Business Profile reviews for Bartal Law Life & Legacy Planning.
// Sources: the public Google Maps listing (read 5 Dec 2026, see scripts/fetch-reviews.mjs)
// and the Google-reviews widget on the WordPress homepage. Texts are verbatim.
// Logged-out Google only shows 5 reviews; to add the rest, copy them in from the
// Business Profile dashboard (or a Google Takeout export) in the same format.

export const googleProfile = {
  name: 'Bartal Law Life & Legacy Planning',
  rating: 5.0,
  count: 37,
  url: 'https://www.google.com/maps?cid=17023522618990515819',
  // Opens Google's "write a review" box for the listing
  writeUrl: 'https://www.google.com/maps?cid=17023522618990515819&action=writereview',
  checked: '2026-12-05',
};

export type Review = {
  name: string;
  date: string; // YYYY-MM (Google shows relative dates; month is approximate)
  rating: number;
  text: string;
  reply?: string; // owner response
  service?: 'estate' | 'trusts' | 'medicaid' | 'probate';
  featured?: boolean;
};

export const reviews: Review[] = [
  {
    name: 'GlamourBabe',
    date: '2026-11',
    rating: 5,
    service: 'medicaid',
    featured: true,
    text: 'Daphne and her team are extremely responsive, communicative, and knowledgeable. They were able to address all of my father’s needs in drafting his will and establishing his Medicaid Trust. Daphne is the focal point of an ecosystem of professionals who can address all of your legal and financial planning needs. I highly recommend her!',
  },
  {
    name: 'Eli H.',
    date: '2026-08',
    rating: 5,
    featured: true,
    text: 'Daphne is a professional and caring person, who strives to perform her best for her clients. she always had our best interests to take care of, before anything else.',
    reply: 'Thank you so much Eli and family, was a pleasure assisting you!',
  },
  {
    name: 'Judith P.',
    date: '2026-06',
    rating: 5,
    service: 'estate',
    featured: true,
    text: 'The consultation with Daphne helped us greatly in understanding the options regarding estate planning. Daphne was attentive and professional. She explained several points we weren’t familiar with, asked guiding questions, and clearly presented the options and the process for implementing them. The preparation questionnaire before the meeting was also very helpful. It is thorough and detailed, and completing it beforehand allowed us to clarify our goals and come to the meeting as prepared as possible.',
    reply: 'So glad the process was helpful to your family! Thank you!',
  },
  {
    name: 'Janis R.',
    date: '2026-05',
    rating: 5,
    service: 'trusts',
    featured: true,
    text: 'We highly recommend Bartal Law for all your trust and estate planning needs. Not only is Daphne extremely knowledgeable, but she is also a nice caring individual who has her client’s best interests at heart.',
    reply: 'Thank you so much Janis for your much appreciated feedback!',
  },
  {
    name: 'Ronnie S.',
    date: '2026-04',
    rating: 5,
    service: 'estate',
    featured: true,
    text: 'Attorney Daphne And Bartal Law is absolutely outstanding! She handled my estate planning with incredible care and patience. She took the time to get everything perfect, and I couldn’t be happier with the results. I wholeheartedly recommend her to anyone in need of estate planning!!!!',
  },
  {
    name: 'Channa G.',
    date: '2024-11',
    rating: 5,
    service: 'estate',
    featured: true,
    text: 'Attorney Bartal is quite knowledgeable In her field! If you need an estate plan to assist your family to get things in order in the event of an emergency, give her a call.',
  },
  {
    name: 'Sarit K.',
    date: '2024-09',
    rating: 5,
    service: 'estate',
    featured: true,
    text: 'They provided me with both professional and compassionate service, making the entire estate planning process feel personal and stress-free',
  },
  {
    name: 'Zvi A.',
    date: '2024-08',
    rating: 5,
    service: 'probate',
    featured: true,
    text: 'The Attorney from Bartal Law in Queens, NY assisted our family with a Probate matter. She was professional, answered all our questions, and the service was efficient and reasonably priced. Thank you very much!',
  },
  {
    name: 'Olivier A.',
    date: '2024-06',
    rating: 5,
    featured: true,
    text: 'Fantastic service. They are nice, honest and the price was better then other law firms I contacted before. If I had to look again for a law firm I would still choose Bartal Law Life & Legacy Planning. I also give them 5 stars.',
  },
  {
    name: 'Camille Obadia B.',
    date: '2024-04',
    rating: 5,
    featured: true,
    text: 'One of the best law firm in the business. We are highly happy with their professional service. Their client is very important to them. I like the personal attention that they give. They learn about your needs so they can help you in the best way possible. We couldn’t be happier. Nice people and very professional with lots of experience. We give them 5 Stars 🌟🌟🌟🌟🌟',
  },
  { name: 'Zvi Wilor T.', date: '2024-09', rating: 5, text: 'Ty great' },
];

export const featuredReviews = reviews.filter((r) => r.featured && r.text);

/** Reviews most relevant to a service page first, then the rest. */
export function reviewsFor(service?: Review['service']) {
  if (!service) return featuredReviews;
  return [...featuredReviews].sort((a, b) => Number(b.service === service) - Number(a.service === service));
}

export const formatReviewDate = (d: string) =>
  new Date(`${d}-15T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
