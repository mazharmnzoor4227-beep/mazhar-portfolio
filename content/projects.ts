export type ProjectKind = 'app' | 'website';

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  type: string;
  category: 'apps' | 'stores';
  version?: string;
  thumb: string;
  /** Drop a file at public/videos/<slug>.mp4, or set videoUrl, to play a muted looping preview. */
  videoUrl?: string;
  demoUrl?: string;
  icon?: string;
  downloadUrl?: string;
  screenshots: string[];
  summary: string;
  details: string[];
  features: string[];
};

const shot = (n: number) => `/images/work/work-${String(n).padStart(2, '0')}.svg`;

export const projects: Project[] = [
  {
    slug: 'koda', title: 'KODA', kind: 'app', category: 'apps', type: 'Android AI Agent / Phone Control', version: 'Test build',
    thumb: shot(1), videoUrl: '/videos/koda.mp4',
    downloadUrl: 'https://github.com/mazharmnzoor4227-beep/koda-app/releases',
    screenshots: [shot(1)],
    summary: 'An Android AI agent app that brings coding agents and full phone control together — free to use, built for real phones.',
    details: [
      'Most AI apps on a phone can only chat. KODA is built to actually do the work: talk to coding agents, connect real services, and control the phone itself — open apps, read the screen, tap, type and finish a whole task from one spoken command.',
      'Every feature shown in the app has to work for real: no demo connectors, no fake connected states. Chat and the live voice call work on device, tested on a real mid-range Android phone on mobile data.',
    ],
    features: ['Coding agents inside the app with real sign-in', 'Phone control: one command, whole task done', 'Live voice call + read-aloud in every chat', 'Free main-chat model, no key needed'],
  },
  {
    slug: 'clawora-beauty', title: 'Clawora Beauty', kind: 'website', category: 'stores', type: 'E-commerce Store / Live',
    thumb: shot(2), videoUrl: '/videos/clawora-beauty.mp4',
    demoUrl: 'https://claworabeauty.store', icon: '/images/icons/clawora.png',
    screenshots: [shot(2)],
    summary: 'My own beauty e-commerce store — designed, built and run by me, live in Pakistan.',
    details: [
      'Clawora Beauty is a complete online store: 79 products with uniform imagery, cash-on-delivery checkout for Pakistan, and pages built to load fast on mid-range phones and mobile data.',
      'Product videos, search, cart and checkout are all part of the same custom build — no template store, everything made and maintained end to end.',
    ],
    features: ['79 live products, uniform 1:1 imagery', 'COD checkout for Pakistan', 'Product videos on listings', 'Fast on mobile data'],
  },
  {
    slug: 'axion-next', title: 'Axion Next', kind: 'app', category: 'apps', type: 'Agentic Android App', version: 'Test build',
    thumb: shot(3), videoUrl: '/videos/axion-next.mp4',
    downloadUrl: 'https://github.com/mazharmnzoor4227-beep/axion-next',
    screenshots: [shot(3)],
    summary: 'An agentic Android app with working connectors, uploads and an animated avatar.',
    details: [
      'Axion Next is an AI agent app for Android: connect Google services and other tools, attach files the agent actually reads, and chat with an animated avatar that reacts while it works.',
      'The app was audited feature by feature so everything shown in the UI really works — connectors connect and answer when called.',
    ],
    features: ['Real Google/service connectors', 'Uploads the agent reads', 'Animated avatar (real WebGL)', 'History in drawer, clean Home'],
  },
  {
    slug: 'the-mens-fashion', title: "The Men's Fashion", kind: 'website', category: 'stores', type: 'Client E-commerce Store',
    thumb: shot(4), videoUrl: '/videos/the-mens-fashion.mp4',
    demoUrl: 'https://themensfashion.shop',
    screenshots: [shot(4)],
    summary: 'Client fashion store in Karachi — catalogue, ordering and admin, black-and-white design.',
    details: [
      "The Men's Fashion (TMF) is a client store for a Karachi clothing shop: shirt and pant catalogue with real combo photos, ordering flow, and an admin panel the client uses himself.",
      'The design is strictly black and white, clothes stay prominent, and every product photo is the client’s own.',
    ],
    features: ['Full catalogue + ordering', 'Client admin panel', 'Black & white design system', 'Real product photography'],
  },
  {
    slug: 'whitening-plus', title: 'Whitening Plus', kind: 'website', category: 'stores', type: 'Client E-commerce Store',
    thumb: shot(5), videoUrl: '/videos/whitening-plus.mp4',
    demoUrl: 'https://whiteningplus.shop', icon: '/images/icons/whitening-plus.png',
    screenshots: [shot(5)],
    summary: 'Client e-commerce store built on Next.js and Supabase, live at whiteningplus.shop.',
    details: [
      'Whitening Plus is a client store built with Next.js on Cloudflare with a Supabase backend — products, orders and admin in one system.',
      'Built mobile-first for Pakistani shoppers: fast pages, clear prices in rupees, and a checkout that works on mobile data.',
    ],
    features: ['Next.js + Supabase', 'Live client store', 'Mobile-first checkout', 'Admin for products/orders'],
  },
  {
    slug: 'dimens-fashion', title: 'Dimens Fashion', kind: 'website', category: 'stores', type: 'Hanger Hero Fashion Site / Live',
    thumb: shot(9), videoUrl: '/videos/dimens-fashion.mp4',
    demoUrl: 'https://tmf-hanger-portfolio.pages.dev',
    screenshots: [shot(9)],
    summary: 'Fashion site with an animated hanger hero — shirts on a rail you scroll through.',
    details: [
      'Dimens Fashion shows clothing on an animated hanger rail: scroll and the garments move along the rail, tap one and it comes forward.',
      'This live version keeps the hanger hero design for portfolio viewing.',
    ],
    features: ['Animated hanger rail hero', 'Scroll-driven garment movement', 'Mobile-first layout'],
  },
  {
    slug: 'jellico', title: 'Jellico', kind: 'website', category: 'stores', type: 'Animated Jelly Agent Website / Live',
    thumb: shot(10), videoUrl: '/videos/jellico.mp4',
    demoUrl: 'https://jellico-preview.pages.dev',
    screenshots: [shot(10)],
    summary: 'An animated jelly agent landing page — the character morphs into whoever you need, deployed live on Cloudflare.',
    details: [
      'Jellico is an interactive concept site where a jelly character changes shape and colour for different roles — writer, coder, designer, teacher and more — with smooth GSAP motion throughout.',
      'I brought the code in, raised the jelly rendering quality for phones (full-resolution canvas instead of the low-quality mobile default), and deployed it live on my own Cloudflare.',
    ],
    features: ['Animated jelly character, 16 roles', 'React + Vite + GSAP motion', 'High-quality rendering on phones', 'Live on Cloudflare Pages'],
  },
  {
    slug: 'joyride', title: 'Joyride', kind: 'app', category: 'apps', type: 'Phone-Control Agent / Gemini Fork', version: 'Test build',
    thumb: shot(6), videoUrl: '/videos/joyride.mp4',
    downloadUrl: 'https://github.com/mazharmnzoor4227-beep/joyride',
    screenshots: [shot(6)],
    summary: 'A phone-control agent forked to run on a free Gemini key — Fast Mode silent, Talk Mode voice.',
    details: [
      'Joyride is a fork of an open-source Skydive-style Android agent, rebuilt to run on your own free Gemini API key instead of a paid ChatGPT plan.',
      'Fast Mode executes silently with only an on-screen status line; Talk Mode answers in Hindi/Urdu voice while it works.',
    ],
    features: ['Own free Gemini key (BYOK)', 'Fast Mode: silent execution', 'Talk Mode: Hindi/Urdu voice', 'Accessibility screen control'],
  },
  {
    slug: 'dukaan', title: 'Dukaan', kind: 'app', category: 'apps', type: 'Shop POS & Stock App',
    thumb: shot(7), videoUrl: '/videos/dukaan.mp4',
    downloadUrl: 'https://github.com/mazharmnzoor4227-beep',
    screenshots: [shot(7)],
    summary: 'A complete shop app — stock, point of sale, udhaar ledger, expenses and profit.',
    details: [
      'Dukaan is built for a real masala shop: stock in and out, counter billing, customer udhaar (credit) ledger, daily expenses and profit/loss — in simple English UI with rupees.',
      'Made for shopkeepers who run everything from one phone.',
    ],
    features: ['Stock + POS billing', 'Udhaar ledger', 'Expenses & P&L', 'English UI, Rs pricing'],
  },
  {
    slug: 'qarify', title: 'Qarify', kind: 'app', category: 'apps', type: 'Tilawat & Urdu Audio Stories App',
    thumb: shot(8), videoUrl: '/videos/qarify.mp4',
    downloadUrl: 'https://github.com/mazharmnzoor4227-beep',
    screenshots: [shot(8)],
    summary: 'A focused Android app for Quran tilawat and Urdu audio stories.',
    details: [
      'Qarify does two things well: Quran tilawat listening and Urdu audio stories, in a clean liquid-glass interface.',
      'No clutter, no ads-first design — just listening, fast on modest phones.',
    ],
    features: ['Tilawat player', 'Urdu audio stories', 'Liquid-glass UI', 'Lightweight Android app'],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const apps = projects.filter((p) => p.kind === 'app');
export const websites = projects.filter((p) => p.kind === 'website');
