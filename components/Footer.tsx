import { site } from '@/content/site';
import Monogram from './Monogram';
import SocialLinks from './SocialLinks';

type Variant = 'home' | 'blog' | 'post';

export default function Footer({ variant = 'home' }: { variant?: Variant }) {
  const nav = site.footerNav.map((n) => ({
    ...n,
    href: variant === 'home' ? n.href : n.href === '#home' ? '/' : `/${n.href}`,
  }));
  const whatIDo = variant === 'post' ? site.whatIDo.slice(0, 4) : site.whatIDo;
  const year = new Date().getFullYear();
  return (
    <footer data-thread-end="true" className="ink-foot relative isolate overflow-hidden bg-(--i-foot-bg)">
      <span aria-hidden="true" className="ink-foot-mark pointer-events-none absolute inset-0 -z-10 grid select-none place-items-center whitespace-nowrap uppercase leading-none">
        {site.wordmark}
      </span>
      <div className="font-plex mx-auto max-w-[1200px] px-4 pb-10 pt-16 sm:px-8 sm:pt-20 lg:px-12 xl:px-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[0.75fr_1fr_2.25fr] lg:gap-x-12">
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[1.2px] text-(--i-foot-fg)/55">Navigate</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {nav.map((n) => (
                <li key={n.label}>
                  <a href={n.href} className="text-[14px] text-(--i-foot-fg)/88 transition-colors hover:text-(--i-foot-fg)">{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[1.2px] text-(--i-foot-fg)/55">What I Do</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {whatIDo.map((w) => (
                <li key={w} className="text-[14px] text-(--i-foot-fg)/88">{w}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-[11px] font-bold uppercase tracking-[1.2px] text-(--i-foot-fg)/55">Elsewhere</h2>
            <SocialLinks
              className="mt-4 grid grid-cols-3 gap-2"
              itemClassName="ink-foot-link"
              iconSize={18}
            />
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-(--i-foot-fg)/12 pt-7 sm:flex-row">
          <div className="flex items-center gap-3.5">
            <Monogram size={34} className="text-(--i-foot-fg)" />
            <span className="text-[15px] font-semibold tracking-[0.4px] text-(--i-foot-fg)">{site.name}</span>
          </div>
          <p className="text-[13px] tracking-[0.02em] text-(--i-foot-fg)/58">© {year} {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
