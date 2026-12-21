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
  liveUrl?: string;
  icon?: string;
  downloadUrl?: string;
  screenshots: string[];
  summary: string;
  details: string[];
  features: string[];
};

const shot = (n: number) => `/images/work/work-${String(n).padStart(2, '0')}.svg`;
const poster = (slug: string) => `/images/work/${slug}.webp`;

export const projects: Project[] = [
  {
    slug: 'whitening-plus',
    title: 'Whitening Plus',
    kind: 'website',
    category: 'stores',
    type: 'Night Whitening Cream Store / Live',
    thumb: poster('whitening-plus'),
    videoUrl: '/videos/whitening-plus.mp4',
    demoUrl: 'https://whitening-plus-portfolio.pages.dev',
    liveUrl: 'https://whitening-plus-portfolio.pages.dev',
    icon: '/images/icons/whitening-plus.png',
    screenshots: [poster('whitening-plus')],
    summary: 'Night whitening cream store — apply before sleeping, with cash on delivery across Pakistan.',
    details: [
      'Whitening Plus sells night whitening cream: apply before sleeping for brighter, more even-looking skin by morning. The live store shows the three jars, how-to-use steps, and cash-on-delivery checkout for Pakistan.',
      'Delivery is available across Pakistan, with free delivery on orders over Rs 3,000.',
    ],
    features: ['Night cream jars and gift box', 'Cash on delivery across Pakistan', 'How-to-use night routine', 'Live storefront'],
  },
  {
    slug: 'mazhar-osint',
    title: 'MAZHAR',
    kind: 'website',
    category: 'stores',
    type: 'Open Source Intelligence Platform / Live',
    thumb: poster('mazhar-osint'),
    videoUrl: '/videos/mazhar-osint.mp4',
    demoUrl: 'https://mazhar-osint.mazharmnzoor4227.workers.dev',
    liveUrl: 'https://mazhar-osint.mazharmnzoor4227.workers.dev',
    screenshots: [poster('mazhar-osint')],
    summary: 'Real-time global monitoring of flights, maritime traffic, satellites, CCTV, weather and cyber threats.',
    details: [
      'MAZHAR is an open-source intelligence platform for real-time global monitoring: flights, maritime, satellites, CCTV, weather and cyber threats on a live 3D globe.',
      'The dashboard tracks live layers and entities from the browser, with recon tools, markets, alerts and a 3D/2D map.',
    ],
    features: ['Live 3D globe', 'Flights, maritime, satellites and CCTV', 'Weather and cyber threat layers', 'Browser-based OSINT tools'],
  },
  {
    slug: 'jellico',
    title: 'Jellico',
    kind: 'website',
    category: 'stores',
    type: 'Animated Jelly Agent Website / Live',
    thumb: poster('jellico'),
    videoUrl: '/videos/jellico.mp4',
    demoUrl: 'https://jellico-preview.pages.dev',
    liveUrl: 'https://jellico-preview.pages.dev',
    screenshots: [poster('jellico')],
    summary: 'One AI agent made of jelly that turns into whoever you need, and splits into a team for a big job.',
    details: [
      'Jellico is one AI agent that turns into whoever you need. Ask for a writer, designer, lawyer or teacher and he changes role; for a big job, he splits into a whole team.',
      'The live page is an interactive concept: poke him, pull a piece off, and swap through the roles he can take.',
    ],
    features: ['Jelly agent that changes role', 'Writer, designer, lawyer, teacher and more', 'Splits into a team for big jobs', 'Live interactive concept page'],
  },
  {
    slug: 'the-mens-fashion',
    title: "The Men's Fashion",
    kind: 'website',
    category: 'stores',
    type: 'Hanger Rail Fashion Store / Live',
    thumb: poster('the-mens-fashion'),
    videoUrl: '/videos/the-mens-fashion.mp4',
    demoUrl: 'https://tmf-hanger-portfolio.pages.dev',
    liveUrl: 'https://tmf-hanger-portfolio.pages.dev',
    screenshots: [poster('the-mens-fashion')],
    summary: 'Premium men\'s shirts and pants on an animated hanger rail, with cash on delivery across Pakistan.',
    details: [
      "The Men's Fashion is a premium men's shirts and pants store. The hero puts formal combos on a rail, and the catalogue covers shirts, pants, jackets, polo and t-shirts.",
      'Cash on delivery all over Pakistan, free delivery over Rs 5,000, and 7-day easy exchange.',
    ],
    features: ['Animated hanger rail hero', 'Shirts, pants, jackets and combos', 'Cash on delivery all over Pakistan', '7-day easy exchange'],
  },
  {
    slug: 'kompz',
    title: 'Kompz',
    kind: 'website',
    category: 'stores',
    type: 'Animated Component Library / Live',
    thumb: poster('kompz'),
    videoUrl: '/videos/kompz.mp4',
    demoUrl: 'https://kompz.pages.dev',
    liveUrl: 'https://kompz.pages.dev',
    screenshots: [poster('kompz')],
    summary: 'Copy-paste motion components for React, Next.js and React Native, with a live preview on every page.',
    details: [
      'Kompz is a library of animated components for React, Next.js and React Native. The home page lists 510 React components and 89 React Native components, each with a live preview.',
      'Components install through the shadcn registry, and a coding agent can find and install them through the Kompz MCP server.',
    ],
    features: ['510 React components', '89 React Native components', 'Live preview on every page', 'shadcn CLI and MCP install'],
  },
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
