import { site } from '@/content/site';
import { Star } from './Icons';

type Variant = 'home' | 'blog' | 'post';

const blogNav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Work', href: '/#work' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
];

export default function Footer({ variant = 'home' }: { variant?: Variant }) {
  const nav = variant === 'home' ? site.footerNav : blogNav;
  const whatIDo = variant === 'post' ? site.whatIDo.slice(0, 4) : site.whatIDo;
  const year = new Date().getFullYear();
  return (
    <footer data-thread-end="true" className="ink-foot relative isolate overflow-hidden bg-(--i-foot-bg)">
      <span aria-hidden="true" className="ink-foot-mark pointer-events-none absolute inset-0 -z-10 grid select-none place-items-center whitespace-nowrap uppercase leading-none" style={{ fontSize: '31vw', lineHeight: 0.8 }}>
        {site.wordmark}
      </span>
      <div className="font-plex mx-auto max-w-[1200px] px-4 pb-8 pt-16 sm:px-8 sm:pt-20 lg:px-12 xl:px-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[0.75fr_1fr_2.25fr] lg:gap-x-12">
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[1.2px] text-(--i-foot-fg)/50">Navigate</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {nav.map((n) => (
                <li key={n.label}>
                  <a href={n.href} className="text-[14px] text-(--i-foot-fg)/85 transition-colors hover:text-(--i-foot-fg)">{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[1.2px] text-(--i-foot-fg)/50">What I Do</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {whatIDo.map((w) => (
                <li key={w} className="text-[14px] text-(--i-foot-fg)/85">{w}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-[11px] font-bold uppercase tracking-[1.2px] text-(--i-foot-fg)/50">Elsewhere</h2>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="ink-foot-link">
                  <img src={s.icon} alt="" width={20} height={20} className="ink-foot-icon size-5 shrink-0 object-contain" />
                  <span className="text-[14px] leading-tight text-(--i-foot-fg)/85">{s.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-(--i-foot-fg)/10 pt-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <img src="/images/avatar.svg" alt="" className="size-7 rounded-full object-cover" />
            <span className="text-[14px] font-semibold tracking-[0.6px] text-(--i-foot-fg)">{site.name}</span>
          </div>
          <p className="text-[13px] text-(--i-foot-fg)/50">© {year} {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
