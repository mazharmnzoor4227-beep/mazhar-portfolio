import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import { site } from '@/content/site';

const grotesk = localFont({ src: './fonts/space-grotesk.woff2', weight: '300 700', variable: '--font-grotesk', display: 'swap' });
const instrument = localFont({
  src: [
    { path: './fonts/instrument-serif.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-serif-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-instrument',
  display: 'swap',
});
const plex = localFont({ src: './fonts/ibm-plex-sans.woff2', weight: '400 700', variable: '--font-plex', display: 'swap' });
const parisienne = localFont({ src: './fonts/parisienne.woff', weight: '400', variable: '--font-parisienne', display: 'swap' });
const inkDisplay = localFont({ src: './fonts/ink-display.woff', weight: '400', variable: '--font-ink-display', display: 'swap' });
const samarkan = localFont({ src: './fonts/samarkan.ttf', weight: '400', variable: '--font-samarkan', display: 'swap' });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.wordmark} — ${site.name}`, template: `%s — ${site.name}` },
  description: site.description,
  keywords: site.keywords.split(',').map((k) => k.trim()),
  authors: [{ name: site.name }],
  alternates: { canonical: '/' },
  openGraph: {
    title: `${site.wordmark} — ${site.name}`,
    description: site.description,
    url: '/',
    siteName: `${site.wordmark} — ${site.name}`,
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: `${site.wordmark} — ${site.name}`, description: site.description },
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fbfaf7',
};

const initScript = `try{var t=localStorage.getItem("ink-theme");if(t==="dark"||t==="light")document.documentElement.dataset.inkTheme=t}catch(e){}try{var n=performance.getEntriesByType("navigation")[0],r=document.referrer,inside=r&&new URL(r).origin===location.origin&&!(n&&n.type==="reload");if(location.hash||inside)document.documentElement.dataset.inkGate="off"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gtm = process.env.NEXT_PUBLIC_GTM_ID;
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${grotesk.variable} ${instrument.variable} ${parisienne.variable} ${plex.variable} ${inkDisplay.variable} ${samarkan.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
        {gtm ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`,
            }}
          />
        ) : null}
      </head>
      <body className="min-h-screen antialiased">
        {gtm ? (
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${gtm}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} />
          </noscript>
        ) : null}
        <SmoothScroll>
          <div className="ink-site relative overflow-x-clip">
            <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
              <defs>
                <filter id="ink-bleed" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="18" />
                </filter>
                <filter id="ink-distress" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
                  <feTurbulence type="fractalNoise" baseFrequency="0.064" numOctaves="3" seed="3" result="grain" />
                  <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  12 0 0 0 -2.1" result="pits" />
                  <feTurbulence type="turbulence" baseFrequency="0.0085 0.023" numOctaves="3" seed="11" result="veins" />
                  <feColorMatrix in="veins" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  22 0 0 0 -0.75" result="cracks" />
                  <feTurbulence type="fractalNoise" baseFrequency="0.11 0.007" numOctaves="2" seed="23" result="rake" />
                  <feColorMatrix in="rake" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -20 0 0 0 15.4" result="scratches" />
                  <feComposite in="pits" in2="cracks" operator="arithmetic" k1="1" result="wear1" />
                  <feComposite in="wear1" in2="scratches" operator="arithmetic" k1="1" result="wear" />
                  <feComposite in="SourceGraphic" in2="wear" operator="in" result="worn" />
                  <feTurbulence type="fractalNoise" baseFrequency="0.13" numOctaves="2" seed="5" result="edge" />
                  <feDisplacementMap in="worn" in2="edge" scale="4.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
              </defs>
            </svg>
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
