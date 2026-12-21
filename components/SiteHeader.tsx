'use client';

import { site } from '@/content/site';
import MobileMenu from './MobileMenu';
import ThemeToggle from './ThemeToggle';

export default function SiteHeader({ variant = 'page' }: { variant?: 'hero' | 'page' }) {
  if (variant === 'hero') {
    return (
      <header className="ink-hero-item pointer-events-auto absolute inset-x-0 top-0 z-30 flex items-center justify-end gap-1 px-4 py-4 md:gap-2 md:px-10 md:py-6" style={{ '--d': '1900ms' } as React.CSSProperties}>
        <nav aria-label="Primary" className="mr-6 hidden gap-10 font-body text-[11px] uppercase tracking-[0.25em] text-(--i-ink)/70 md:flex">
          {site.nav.map((n) => (
            <a key={n.label} href={n.href} className="transition-colors hover:text-(--i-ink)">{n.label}</a>
          ))}
        </nav>
        <ThemeToggle />
        <MobileMenu homeLinks />
      </header>
    );
  }
  return (
    <header className="relative z-10 flex items-center justify-between px-4 py-4 md:px-10 md:py-6">
      <a aria-label={`${site.name}, home`} className="font-script text-[30px] leading-none transition-opacity hover:opacity-70" href="/">
        {site.wordmark}
      </a>
      <div className="flex items-center gap-1 md:gap-2">
        <nav aria-label="Primary" className="mr-6 hidden gap-10 font-body text-[11px] uppercase tracking-[0.25em] text-(--i-ink)/70 md:flex">
          {site.nav.map((n) => (
            <a key={n.label} href={n.hrefHome} className="transition-colors hover:text-(--i-ink)">{n.label}</a>
          ))}
        </nav>
        <ThemeToggle />
        <MobileMenu />
      </div>
    </header>
  );
}
