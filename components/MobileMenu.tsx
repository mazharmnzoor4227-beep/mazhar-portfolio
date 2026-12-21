'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { site } from '@/content/site';
import { Close, Ellipsis } from './Icons';
import ThemeToggle from './ThemeToggle';

export default function MobileMenu({ homeLinks = false }: { homeLinks?: boolean }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="-mr-2 grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-(--i-ink)/5"
      >
        <Ellipsis size={18} />
      </button>
      {open && mounted
        ? createPortal(
            <div className="fixed inset-0 z-[90] flex flex-col bg-(--i-paper) px-6 py-5 text-(--i-ink)" role="dialog" aria-modal="true" aria-label="Menu">
              <div className="flex items-center justify-between">
                <a href="/#home" onClick={() => setOpen(false)} className="font-script text-[30px] leading-none">
                  {site.wordmark}
                </a>
                <div className="flex items-center gap-1">
                  <ThemeToggle />
                  <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="-mr-2 grid h-10 w-10 place-items-center rounded-full hover:bg-(--i-ink)/5">
                    <Close size={18} />
                  </button>
                </div>
              </div>
              <nav className="mt-16 flex flex-col">
                {site.nav.map((n, i) => (
                  <a
                    key={n.label}
                    href={homeLinks ? n.href : n.hrefHome}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between border-b border-(--i-ink)/15 py-6 font-serif-accent text-[clamp(2.2rem,9vw,3.2rem)] leading-none transition-colors hover:text-(--i-ink)/60"
                    style={{ animation: `card-in 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 60}ms both` }}
                  >
                    {n.label}
                    <span className="font-body text-[10px] uppercase tracking-[0.3em] text-(--i-ink)/40">0{i + 1}</span>
                  </a>
                ))}
              </nav>
              <p className="mt-auto font-body text-[10px] uppercase tracking-[0.3em] text-(--i-ink)/45">
                {site.name} — Portfolio ’{site.yearTag}
              </p>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
