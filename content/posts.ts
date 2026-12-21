export type PostCategory = 'AI Agents' | 'Apps' | 'Stores' | 'Build Log';

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: PostCategory;
  tags: string[];
  cover: string;
  paragraphs: string[];
  featured?: 'latest' | 'most-read';
};

export const postCategories: PostCategory[] = ['AI Agents', 'Apps', 'Stores', 'Build Log'];

export const posts: Post[] = [
  {
    slug: 'forking-joyride-to-run-on-gemini',
    title: 'Forking Joyride to Run on Gemini.',
    excerpt: 'Joyride is an open-source phone-control agent. I forked it, removed the paid dependency and wired it to a free Gemini key instead.',
    date: '2026-12-19',
    category: 'AI Agents',
    tags: ['Phone Control', 'Gemini'],
    cover: '/images/blog/cover-01.svg',
    featured: 'latest',
    paragraphs: [
      'Joyride showed what a phone-control agent should feel like: it watches the screen, plans, taps and types until the task is done. The catch was that it depended on a paid subscription I do not have.',
      'So I forked it. The goal was to keep the control loop exactly as strong, but run the brain on a free Gemini key that anyone in Pakistan can get. Two modes came out of it: a silent Fast Mode that just executes and shows status on screen, and a Talk Mode that replies in Hindi/Urdu voice.',
      'The first phone test was honest feedback: the cursor stuck, the wrong chat opened, typing stopped halfway. That is the real work of phone control — element targeting, foreground checks and verifying text actually landed before moving on.',
      'The fork is public on my GitHub. It is a test build until it passes on my own phone, end to end, without me touching the screen.',
    ],
  },
  {
    slug: 'what-phone-control-actually-takes',
    title: 'What Phone Control Actually Takes.',
    excerpt: 'Opening an app is easy. Finishing the whole task — the right chat, the full message, sent — is the hard part.',
    date: '2026-12-18',
    category: 'AI Agents',
    tags: ['Phone Control', 'Android'],
    cover: '/images/blog/cover-02.svg',
    paragraphs: [
      'Every phone-control demo looks great for the first five seconds. The app opens, everyone claps. Then the agent taps the wrong row, types half a message, or quietly gives up — and the user has to rescue it.',
      'My standard is stricter: one spoken command should do the whole job untouched. Say who to message on WhatsApp and what to say, and the message should be sent in the right chat. Ask for a song on YouTube and it should be playing.',
      'That means verifying every step: is the right app in front, did the text really land in the box, did the send button actually fire. Normal work should happen without approval popups; risky actions must ask first, and that approval has to really reach the user.',
      'It is slower to build this way. It is also the only version worth shipping.',
    ],
  },
  {
    slug: 'building-koda',
    title: 'Building KODA: An Agent That Does the Work.',
    excerpt: 'KODA is my Android AI agent app: coding agents, real connectors and phone control in one place, free to use.',
    date: '2026-12-17',
    category: 'AI Agents',
    tags: ['KODA', 'Android'],
    cover: '/images/blog/cover-03.svg',
    featured: 'most-read',
    paragraphs: [
      'KODA started from a simple frustration: AI apps on the phone could talk, but they could not do. They could not run a coding agent, deploy a site, or finish a task inside another app.',
      'So KODA combines three things in one Android app: coding agents you sign into for real, connectors that actually connect and can be called, and phone control that operates the device itself. A small floating pet keeps the agent present without taking over the screen.',
      'The house rule is that nothing in the app is fake. If a connector says connected, it must work when called. If a setting exists, it must change something. Anything that cannot work comes out.',
      'Chat and the live voice call already work on my phone. Phone control is where the effort is going now — one command, whole task, no babysitting.',
    ],
  },
  {
    slug: 'axion-next-rebuilding-properly',
    title: 'Axion Next: Rebuilding an Agent App Properly.',
    excerpt: 'Taking over an existing agent app, renaming it Axion, and making every screen earn its place.',
    date: '2026-12-15',
    category: 'Build Log',
    tags: ['Axion', 'Android'],
    cover: '/images/blog/cover-04.svg',
    paragraphs: [
      'Axion Next began as someone else’s agent app that I took over and renamed. Taking over code is a different skill from writing it fresh: first you find out what is real, what is demo, and what is quietly broken.',
      'The audit rule was the same as KODA: everything real, nothing fake. Connectors must connect and answer when called. Uploads must be read. History lives in the drawer, never cluttering Home. The avatar is a real animated character, not a placeholder drawing.',
      'Builds are labelled test builds until my phone proves them. A compile passing means nothing if the screen hangs on a mid-range phone with 6 GB of RAM.',
      'It is slower than shipping screenshots. It is also how an app becomes something people can rely on.',
    ],
  },
  {
    slug: 'clawora-beauty-is-live',
    title: 'Clawora Beauty Is Live.',
    excerpt: 'My own beauty store went live at claworabeauty.store with 79 products, built and run end to end by me.',
    date: '2026-12-13',
    category: 'Stores',
    tags: ['Clawora', 'E-commerce'],
    cover: '/images/blog/cover-05.svg',
    paragraphs: [
      'Clawora Beauty is not a client project — it is my own store. That changes every decision: the design has to sell, the pages have to load on mobile data, and every product photo and price is my responsibility.',
      'The current store launched in December 2026 with 79 products, uniform square imagery across the catalogue, and a login and profile flow built for repeat customers in Pakistan: cash on delivery, rupee prices, WhatsApp-first support.',
      'Running your own store teaches things client work does not. A slow product page is not a design opinion, it is a lost order. A confusing checkout is not a minor issue, it is money left on the table.',
      'The store is live and the work continues: better pages, better search visibility, and campaigns built from the product photos themselves.',
    ],
  },
  {
    slug: 'designing-stores-for-pakistan',
    title: 'Designing Stores for Pakistan.',
    excerpt: 'Cash on delivery, rupee prices, WhatsApp support and pages that load on mobile data — the rules my client stores follow.',
    date: '2026-12-10',
    category: 'Stores',
    tags: ['E-commerce', 'Pakistan'],
    cover: '/images/blog/cover-06.svg',
    paragraphs: [
      'I build e-commerce stores for clients in Pakistan — The Men’s Fashion and Whitening Plus among them — and the local rules decide whether a store works.',
      'Prices in rupees, always. Cash on delivery front and centre, because that is how most customers pay. WhatsApp as a first-class support channel, not an afterthought. And every page tested on a mid-range phone, because that is what customers actually hold.',
      'Design still matters: clean product photos, honest prices, no clutter. But a beautiful store that loads slowly or hides the delivery charge will lose to an ordinary store that does neither.',
      'Build for the customer’s phone, wallet and habits — in that order — and the design has something solid to stand on.',
    ],
  },
  {
    slug: 'dukaan-pos-for-a-masala-shop',
    title: 'Dukaan: POS and Stock for a Masala Shop.',
    excerpt: 'A complete shop app — stock, point of sale, udhaar ledger, expenses and profit — built for a real masala shop.',
    date: '2026-12-05',
    category: 'Apps',
    tags: ['Dukaan', 'Android'],
    cover: '/images/blog/cover-07.svg',
    paragraphs: [
      'Dukaan is a shop management app built for a masala shop: stock levels, point-of-sale billing, the udhaar (credit) ledger, daily expenses and profit-and-loss, all in one place.',
      'Shop software usually assumes a counter computer and a trained operator. A small shop runs on a phone, in a hurry, with a queue forming. So Dukaan is designed for speed first: big touch targets, English labels with rupee amounts, and an Urdu voice agent for hands-free entries.',
      'The pricing logic has to match how spices are actually sold — by weight, in small quantities, with rates that change. Getting that right mattered more than any animation.',
      'It is the kind of app that never trends anywhere, and quietly saves its owner time every single day. That is a good trade.',
    ],
  },
  {
    slug: 'qarify-tilawat-and-urdu-stories',
    title: 'Qarify: Tilawat and Urdu Audio Stories.',
    excerpt: 'A focused Android app for Quran tilawat and Urdu audio stories, with a liquid-glass interface.',
    date: '2026-11-28',
    category: 'Apps',
    tags: ['Qarify', 'Android'],
    cover: '/images/blog/cover-08.svg',
    paragraphs: [
      'Qarify does two things and tries to do them well: Quran tilawat and Urdu audio stories. No feed, no clutter, no features competing for attention with the listening itself.',
      'The interface uses a liquid-glass style I keep as my default for native Android: soft depth, smooth motion, and controls that stay out of the way while audio plays.',
      'Focus is a feature. An app for listening should open fast, remember where you stopped, and never interrupt. Every screen in Qarify is judged against that.',
      'Small, calm and finished beats big and busy — especially for an app people open every day.',
    ],
  },
];

export const sortedPosts = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

export const getPost = (slug: string) => sortedPosts.find((p) => p.slug === slug);

export const nextPost = (slug: string) => {
  const i = sortedPosts.findIndex((p) => p.slug === slug);
  return i >= 0 ? sortedPosts[(i + 1) % sortedPosts.length] : sortedPosts[0];
};

export const readMinutes = (post: Post) => {
  const words = post.paragraphs.join(' ').split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
};

export const postCounts = (category: PostCategory | 'all') =>
  category === 'all' ? posts.length : posts.filter((p) => p.category === category).length;

export const formatBlogDate = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

export const formatLongDate = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};
