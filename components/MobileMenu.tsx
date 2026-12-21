'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { site } from '@/content/site';
import { Close, Ellipsis } from './Icons';
import Monogram from './Monogram';
import SocialLinks from './SocialLinks';

export default function MobileMenu({ homeLinks = false }: { homeLinks?: boolean }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const drawer = (
    <>
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label="Close menu"
        className={`ink-drawer-backdrop ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(false)}
      />
      <nav
        id="site-drawer"
        aria-hidden={!open}
        className={`ink-drawer ${open ? 'is-open' : ''}`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-(--i-ink)/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <Monogram size={36} className="text-(--i-ink)" />
            <div>
              <p className="font-script text-[26px] leading-none">{site.wordmark}</p>
              <p className="mt-1 font-body text-[11px] uppercase tracking-[0.22em] text-(--i-ink)/55">{site.name}</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-(--i-ink)/5"
          >
            <Close size={18} />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-1 px-4 py-6">
          {site.nav.map((n, i) => (
            <a
              key={n.label}
              href={homeLinks ? n.href : n.hrefHome}
              onClick={() => setOpen(false)}
              className="ink-drawer-link"
            >
              <span className="font-body text-[11px] tracking-[0.28em] text-(--i-ink)/40">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-serif-accent text-[28px] italic leading-none">{n.label}</span>
            </a>
          ))}
        </div>

        <SocialLinks
          className="mt-auto grid grid-cols-3 gap-2 border-t border-(--i-ink)/10 px-4 py-5"
          itemClassName="ink-drawer-social"
          iconSize={18}
        />
      </nav>
    </>
  );

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="site-drawer"
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-(--i-ink)/5"
      >
        {open ? <Close size={18} /> : <Ellipsis size={18} />}
      </button>
      {mounted ? createPortal(drawer, document.body) : null}
    </div>
  );
}
