export type CaseStudySection = {
  heading: string;
  body: string[];
  bullets?: string[];
};

export type CaseStudy = {
  slug: string;
  no: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  thumb: string;
  metrics: { label: string; value: string }[];
  sections: CaseStudySection[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'koda',
    no: '01',
    title: 'KODA',
    subtitle: 'An Android AI agent app that brings coding agents and full phone control together — free to use, built for real phones.',
    category: 'Android / AI Agent',
    year: '2026',
    role: 'Developer',
    timeline: 'Ongoing',
    thumb: '/images/work/work-01.svg',
    metrics: [
      { label: 'Platform', value: 'Android' },
      { label: 'Control', value: 'Voice + touch' },
      { label: 'Price', value: 'Free' },
    ],
    sections: [
      {
        heading: 'The Idea',
        body: [
          'Most AI apps on a phone can only chat. KODA is built to actually do the work: talk to coding agents, connect real services, and control the phone itself — open apps, read the screen, tap, type and finish a whole task from one spoken command.',
          'The rule for every feature is simple: if it is shown in the app, it has to work for real. No demo connectors, no fake connected states.',
        ],
        bullets: [
          'Coding agents inside the app, with real sign-in flows.',
          'Phone control that completes a task end to end, not just opening an app.',
          'Live voice call with the agent, plus read-aloud in every chat.',
        ],
      },
      {
        heading: 'Building It',
        body: [
          'KODA is tested the hard way: on a real mid-range Android phone, on mobile data. Every build has to survive that phone before it counts as done — smooth scrolling, no hangs, and updates that install over the old version without losing data.',
          'Free models power the main chat so anyone can use it without paying, while heavier coding work runs through connected coding agents.',
        ],
      },
      {
        heading: 'Where It Stands',
        body: [
          'Chat and the live voice call are working on device. Phone control is the current focus: one command should take a task from start to sent, across apps like WhatsApp and YouTube, with approval asked only when an action is risky.',
        ],
      },
    ],
  },
  {
    slug: 'clawora-beauty',
    no: '02',
    title: 'Clawora Beauty',
    subtitle: 'My own beauty e-commerce store, live at claworabeauty.store — designed, built and run end to end.',
    category: 'E-commerce / Web',
    year: '2026',
    role: 'Developer & Owner',
    timeline: 'Live since Dec 2026',
    thumb: '/images/work/work-02.svg',
    metrics: [
      { label: 'Status', value: 'Live' },
      { label: 'Products', value: '79' },
      { label: 'Market', value: 'Pakistan' },
    ],
    sections: [
      {
        heading: 'The Store',
        body: [
          'Clawora Beauty is a real online store selling beauty products in Pakistan, with cash on delivery, prices in rupees and ordering built around how customers here actually shop — mostly on phones, mostly on mobile data.',
          'Every product photo, price and page is managed by me, from listing intake to the live product page.',
        ],
        bullets: [
          'Uniform 1:1 product imagery across the whole catalogue.',
          'Fast pages that hold up on mid-range phones and slow connections.',
          'Login, profile and order flow built for repeat customers.',
        ],
      },
      {
        heading: 'Building It',
        body: [
          'The store runs on my own setup rather than a rented template, so the design, checkout and admin all match how the business works. Product videos, banners and sale campaigns are produced in-house as well.',
        ],
      },
      {
        heading: 'Where It Stands',
        body: [
          'The current store went live in December 2026 with 79 products listed. The work now is growth: better product pages, search visibility and campaigns that bring real orders.',
        ],
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const nextCaseStudy = (slug: string) => {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return i >= 0 ? caseStudies[(i + 1) % caseStudies.length] : caseStudies[0];
};
