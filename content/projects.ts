// See PORTFOLIO_ADD_GUIDE.md before adding a Website or App.
// Never add demo/placeholder projects — keep only real work Mazhar provides.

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
    slug: 'mazhar-ansari',
    title: 'Mazhar Ansari',
    kind: 'website',
    category: 'stores',
    type: 'App & Website Developer / Live',
    thumb: poster('mazhar-ansari'),
    videoUrl: '/videos/mazhar-ansari.mp4',
    demoUrl: 'https://mazhar-ansari.pages.dev',
    liveUrl: 'https://mazhar-ansari.pages.dev',
    screenshots: [poster('mazhar-ansari')],
    summary: 'App and website developer building AI agents, Android apps and online stores.',
    details: [
      'Mazhar Ansari is an app and website developer from Karachi, Pakistan. He builds AI agents, Android apps and online stores.',
      'I build things people actually use: AI agents that can work on a phone, Android apps, online stores with Cash on Delivery, and websites that open fast and look professional on mobile.',
    ],
    features: ['AI agents that can work on a phone', 'Android apps', 'Online stores with Cash on Delivery', 'Websites that open fast on mobile'],
  },
  {
    slug: 'joyride',
    title: 'Joyride',
    kind: 'app',
    category: 'apps',
    type: 'Android Voice & Screen Assistant',
    version: '0.2.5-opensky',
    thumb: '/images/apps/joyride/poster.webp',
    videoUrl: '/videos/joyride.mp4',
    icon: '/images/apps/joyride/icon.png',
    downloadUrl: 'https://github.com/mazharmnzoor4227-beep/joyride/releases/download/gemini-test-latest/opensky-test-signed.apk',
    screenshots: [
      '/images/apps/joyride/screen-1.webp',
      '/images/apps/joyride/screen-2.webp',
      '/images/apps/joyride/screen-3.webp',
      '/images/apps/joyride/screen-4.webp',
      '/images/apps/joyride/screen-5.webp',
    ],
    summary: 'Android voice and screen assistant powered by the Google Gemini Live API using your own Google AI Studio API key.',
    details: [
      'Joyride is an Android voice and screen assistant powered by the Google Gemini Live API using your own Google AI Studio API key. It requires an ARM64 phone running Android 13 or later.',
      'Fast Mode is completely silent execution: no voice replies, no questions, and no on-screen status text. Talk Mode is natural Hindi / Urdu voice conversation while commands run on the phone.',
    ],
    features: [
      'Fast Mode: silent execution',
      'Talk Mode: Hindi / Urdu voice conversation',
      'Own Google AI Studio API key',
      'Far-field microphone pipeline',
      'Task memory and MediaStore tracking',
      'Accessibility targeting, zoom grounding, sliders, and gestures',
    ],
  },
  {
    slug: 'dhun',
    title: 'Dhun',
    kind: 'app',
    category: 'apps',
    type: 'Android Music Player',
    version: '1.0.3',
    thumb: '/images/apps/dhun/poster.webp',
    videoUrl: '/videos/dhun.mp4',
    icon: '/images/apps/dhun/icon.png',
    downloadUrl: 'https://github.com/mazharmnzoor4227-beep/dhun-app/releases/download/v1.0.3/Vibe.apk',
    screenshots: [
      '/images/apps/dhun/screen-1.webp',
      '/images/apps/dhun/screen-2.webp',
      '/images/apps/dhun/screen-3.webp',
      '/images/apps/dhun/screen-4.webp',
      '/images/apps/dhun/screen-5.webp',
    ],
    summary: 'A music player for Android.',
    details: [
      'Dhun is a music player for Android, developed by Mazhar Ansari.',
      'Home shows recently played tracks and playlists. Search covers moods, genres, songs, albums, and lyrics, and Library keeps songs, playlists, local files, and downloads together.',
    ],
    features: [
      'Home with recently played tracks and playlists',
      'Search moods, genres, songs, albums, and lyrics',
      'Library for songs, playlists, local and downloaded music',
      'Full-screen player with synced lyrics',
      'Scratch-off profile card',
      'Rooms for listening together',
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const apps = projects.filter((p) => p.kind === 'app');
export const websites = projects.filter((p) => p.kind === 'website');
