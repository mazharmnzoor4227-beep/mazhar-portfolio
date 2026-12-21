export type WorkCategory = 'apps' | 'stores';

export type WorkItem = {
  id: string;
  no: number;
  title: string;
  type: string;
  category: WorkCategory;
  url: string;
  slug: string;
  thumb: string;
  icon?: string;
};

export const workCategories: { id: WorkCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'apps', label: 'Apps' },
  { id: 'stores', label: 'Stores & Web' },
];

const img = (n: number) => `/images/work/work-${String(n).padStart(2, '0')}.svg`;

export const work: WorkItem[] = [
  { id: 'w01', slug: 'koda', no: 1, title: 'KODA', type: 'Android AI Agent / Phone Control', category: 'apps', url: 'https://github.com/mazharmnzoor4227-beep/koda-app/releases', thumb: img(1) },
  { id: 'w02', slug: 'clawora-beauty', no: 2, title: 'Clawora Beauty', type: 'E-commerce Store / Live', category: 'stores', url: 'https://claworabeauty.store', thumb: img(2), icon: '/images/icons/clawora.png' },
  { id: 'w03', slug: 'axion-next', no: 3, title: 'Axion Next', type: 'Agentic Android App', category: 'apps', url: 'https://github.com/mazharmnzoor4227-beep/axion-next', thumb: img(3) },
  { id: 'w04', slug: 'the-mens-fashion', no: 4, title: "The Men's Fashion", type: 'Client E-commerce Store', category: 'stores', url: 'https://themensfashion.shop', thumb: img(4) },
  { id: 'w05', slug: 'whitening-plus', no: 5, title: 'Whitening Plus', type: 'Client E-commerce Store', category: 'stores', url: 'https://whiteningplus.shop', thumb: img(5), icon: '/images/icons/whitening-plus.png' },
  { id: 'w09', slug: 'dimens-fashion', no: 9, title: 'Dimens Fashion', type: 'Hanger Hero Fashion Site / Live', category: 'stores', url: 'https://tmf-hanger-portfolio.pages.dev', thumb: img(9) },
  { id: 'w10', slug: 'jellico', no: 10, title: 'Jellico', type: 'Animated Jelly Agent Website / Live', category: 'stores', url: 'https://jellico-preview.pages.dev', thumb: img(10) },
  { id: 'w06', slug: 'joyride', no: 6, title: 'Joyride', type: 'Phone-Control Agent / Gemini Fork', category: 'apps', url: 'https://github.com/mazharmnzoor4227-beep/joyride', thumb: img(6) },
  { id: 'w07', slug: 'dukaan', no: 7, title: 'Dukaan', type: 'Shop POS & Stock App', category: 'apps', url: 'https://github.com/mazharmnzoor4227-beep', thumb: img(7) },
  { id: 'w08', slug: 'qarify', no: 8, title: 'Qarify', type: 'Tilawat & Urdu Audio Stories App', category: 'apps', url: 'https://github.com/mazharmnzoor4227-beep', thumb: img(8) },
];

export const workCounts = (category: WorkCategory | 'all') =>
  category === 'all' ? work.length : work.filter((w) => w.category === category).length;
