// Frequently asked questions. `featured: true` items also appear on the homepage.
// Each answer is a list of paragraphs; a paragraph that is an array renders as a bullet list.

export type Faq = { q: string; a: (string | string[])[]; featured?: boolean };

export const faqs: Faq[] = [
  {
    q: 'What is estate planning?',
    featured: true,
    a: [
      'Estate planning is the process of getting legal documents in place so that your chosen individuals are appointed to take care of you, your children, your assets, and your finances in the event of your death or incapacity. It also involves naming the people you want to inherit your assets when you are gone. An “estate plan” is the bundle of documents needed to accomplish these objectives.',
      'If you don’t have a will or trust, you may think you don’t have an estate plan… but you do. The state of New York has written one for you. Every state has a default plan for your family and assets. Estate planning is “opting out” of that default plan and putting your own wishes in place.',
    ],
  },
  {
    q: 'Isn’t estate planning just for the wealthy?',
    featured: true,
    a: [
      'No. This is the biggest myth out there. Estate planning has nothing to do with how much money you have, whether you are married, or whether you are a parent. Everyone benefits from an estate plan.',
      'It’s about making sure your assets go to the people you want, the way you want, and making things as easy as possible for your loved ones during a difficult time. It’s also about appointing people to manage your property and make healthcare decisions for you if you can’t, something that matters to all of us regardless of wealth.',
    ],
  },
  {
    q: 'How much does estate planning cost?',
    featured: true,
    a: [
      'It depends. Estate planning is not one-size-fits-all, so it’s hard to quote without knowing more about you. Even if your situation seems simple, there are likely nuances you haven’t considered. We discuss fees and process in depth in the Peace-of-Mind Planning Session, after counseling you on all your options. We do not discuss fees outside that session.',
      'We understand cost matters, and our goal is to be transparent and fair. That’s why we charge flat fees instead of billing by the hour, so you know exactly what your investment will be. And we will only recommend planning with us if what you would save by having an estate plan is greater than our fee.',
    ],
  },
  {
    q: 'How long does the process take?',
    featured: true,
    a: [
      'Our process is designed to have your estate planning documents signed within 4–6 weeks of your Peace-of-Mind Planning Session. It depends in part on your schedule and how long you take to review your draft documents.',
    ],
  },
  {
    q: 'What can I expect from my Peace-of-Mind Planning Session?',
    featured: true,
    a: [
      'An attorney who listens without interrupting and makes sure you fully understand your options before making any decisions. It’s very important to me that you feel heard and have your questions answered. We’ll also review our process, flat fees, and overall client experience so you know exactly what you’re getting and what the investment will be.',
    ],
  },
  {
    q: 'Why do I need a living trust?',
    featured: true,
    a: [
      'You have two options: a will-based plan or a living trust-based plan. A living trust appoints a chosen individual to manage your assets if you become incapacitated and to distribute them to your family at your death. It is almost always preferable to a will because it is designed to avoid the time, expense, and publicity of probate, which a will cannot avoid.',
      'It surprises many people that wills do not avoid probate court… they guarantee it. I’ll go over the difference between a will and a revocable living trust in depth during the Peace-of-Mind Planning Session so you can decide what’s best for you and your loved ones.',
    ],
  },
  {
    q: 'What is our general process?',
    a: [
      'Our streamlined process is designed to allow for counseling and guidance and to have your trust and related estate planning documents created and signed in 6–8 weeks.',
      'The first step is your Peace-of-Mind Planning Session, a 1-hour Zoom consultation where you share your needs and questions and we go over your intake questionnaire, completed through a secure online portal. You’ll learn about your options and our flat fees. If you decide to hire us, the $350 fee paid when scheduling the session is deducted from the flat-rate plan you choose. We’ll then email you an engagement letter and invoice, both of which can be completed online.',
      'Next is your Estate Plan Design Meeting, a 90-plus-minute Zoom meeting where we design your trust and other documents using your Family Legacy Profile. After this session, we draft your plan.',
      'We then hold a review Zoom meeting, or provide a guided review video, to go over any changes. When everything is ready, we coordinate an in-person Signing Ceremony.',
      'At your Signing Ceremony you sign your documents with the proper legal formalities in front of two witnesses and a notary, at your home or in an office. You’ll receive a binder with your plan documents to keep somewhere secure. We provide a complimentary review every 1–3 years and can help with future planning, probate, and trust administration.',
    ],
  },
  {
    q: 'What are the initial steps to get started?',
    a: [
      'When you’re ready to move forward — at your Peace-of-Mind Planning Session, after completing your family intake questionnaire, or later — let us know. We’ll send an engagement letter via DocuSign and an invoice via our secure online payment provider, GravityLegal. Once those are complete, you’ll schedule your Estate Plan Design Meeting.',
    ],
  },
  {
    q: 'What kind of information do you need from me?',
    a: [
      'Let’s start with what we do NOT need: account statements, Social Security numbers, or tax returns. We DO need to know what kinds of assets you own (house, retirement accounts, life insurance, etc.), their approximate value, and how they are titled (jointly, individually, etc.). Beyond that, we need your preferences, including:',
      [
        'Who you would want raising your minor children if something happened to you and your spouse or partner',
        'Who should manage your children’s money until they are old enough to manage it themselves',
        'Who should make medical and financial decisions for you if you become incapacitated',
      ],
      'Don’t worry if you don’t have these answers yet. You’ll have plenty of time to think things over during the process.',
    ],
  },
  {
    q: 'Can I sign my documents with DocuSign?',
    a: [
      'No. Wills, trusts, and other estate planning documents must be signed with very specific formalities to be legally valid. That means signing in person in front of two witnesses, who confirm you are lucid and not under duress. Future changes must be signed with the same formalities.',
    ],
  },
  {
    q: 'What is probate?',
    a: [
      'Probate is the court-supervised process of administering your estate after your death. If you die without a will, your estate goes through probate. If you die with a will, it still goes through probate. One reliable way to avoid probate is a funded revocable living trust.',
      'What’s so bad about probate? Even a simple matter can take a year or more. Settling an estate in New York through probate can cost an average of 5–7%. Even a small, uncontested estate may cost $4,000–$6,000, and complex ones far more. It’s also a public proceeding, so anyone can read your will. A living trust is designed to bypass probate completely.',
    ],
  },
  {
    q: 'Is a simple will enough?',
    a: [
      'Unfortunately, even a simple will is subject to the expense and delays of probate. It isn’t the complexity of the document that causes the time and cost; it’s the probate process itself. That’s why many people choose a living trust instead. Still, a will-based plan is a far better foundation than the state’s default plan.',
    ],
  },
  {
    q: 'What is a power of attorney?',
    a: [
      'A power of attorney lets you appoint someone you trust as your “agent” to manage your property if you become incapacitated. They can pay your bills, file your taxes, and manage your business and finances if you cannot.',
      'We include a power of attorney for both spouses in every estate plan we create.',
    ],
  },
  {
    q: 'What is a healthcare proxy?',
    a: [
      'A healthcare proxy lets you appoint someone you trust to make medical decisions if you are unable to. A living will (not to be confused with a living trust or last will and testament) records certain end-of-life decisions ahead of time.',
      'We include a healthcare proxy and living will for both spouses in every estate plan we create.',
    ],
  },
  {
    q: 'I’m not married. Do I need an estate plan?',
    a: [
      'Yes! In some ways you need one more than married people. Many unmarried people want to leave their assets to close friends or charities rather than relatives. Without a plan in writing, your estate could end up with a distant cousin you’ve met twice. And everyone needs a healthcare proxy and financial power of attorney.',
    ],
  },
  {
    q: 'How can I make sure my kids don’t get a big check on their 18th birthday?',
    a: [
      'Great question. Without a plan, that is exactly what happens at the age children are legally entitled to inherit. With a trust, you can choose a later age, say 25 or 30, and design additional safeguards for your children’s inheritance. We’ll discuss your options in the planning and design sessions.',
    ],
  },
  {
    q: 'How do I nominate legal guardians for my children?',
    a: [
      'You nominate guardians in a will, or in the pour-over will that accompanies a revocable living trust. Without a nomination, a judge decides, family members may fight over custody, and your children could even be placed in protective custody in the interim.',
      'We go the extra mile by helping you name short-term guardians to care for your children while long-term guardians are appointed, which is especially important if family lives far away or abroad. You can also confidentially exclude people you would never want raising your children.',
    ],
  },
  {
    q: 'What if I need to update my estate planning documents?',
    a: [
      'No problem. A living trust can be changed or revoked as long as its creator is alive and has capacity. Guardians for minor children can be changed through an amendment (a “codicil”) to your pour-over will. Other documents, such as a power of attorney or healthcare proxy, are usually recreated because it’s more cost-effective. Your documents can, and probably will, be updated as your life, assets, and the law change.',
    ],
  },
  {
    q: 'Can’t I just do my will online or through LegalZoom?',
    a: [
      'You can, but they are different services. LegalZoom provides form documents that you fill out and sign yourself; it is not a law firm and does not give tailored legal advice. An attorney counsels you based on your circumstances, customizes your documents, makes sure they are signed with the proper formalities, and is there when you have questions. If those things matter to you, work with an attorney.',
    ],
  },
  {
    q: 'What kind of clients do you accept?',
    a: [
      'We take on a limited number of clients each month so we can give every family a high level of service. We work best with people who value our advice and want a long-term relationship. If you’re looking for the cheapest option or don’t want to spend time understanding your options, we’re happy to refer you to an attorney who may be a better fit.',
    ],
  },
  {
    q: 'Can we have a quick call before booking the Peace-of-Mind Planning Session?',
    a: [
      'Yes, I’m happy to have a quick, complimentary call first to answer basic questions. I don’t discuss fees outside the Peace-of-Mind Planning Session, where we can properly understand your needs.',
    ],
  },
  {
    q: 'Do you work with families in all 50 states?',
    a: [
      'Estate planning is state-specific, so you should work with an attorney licensed where you live. I am licensed in New York, California, and D.C. If you live elsewhere, message us and we’ll gladly refer you to an attorney licensed in your state.',
    ],
  },
];
