'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';

export default function MobileMenu({ homeLinks = false }: { homeLinks?: boolean }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative md:hidden">
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-(--i-ink)/5"
      >
        <span className={`ink-dots ${open ? 'is-open' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      {open ? (
        <nav id="site-menu" className="ink-menu absolute right-0 top-11 z-10 min-w-[168px] origin-top-right rounded-2xl border border-(--i-ink)/10 bg-(--i-paper)/95 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.12)] backdrop-blur">
          {site.nav.map((n) => (
            <a
              key={n.label}
              href={homeLinks ? n.href : n.hrefHome}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 font-body text-[11px] uppercase tracking-[0.25em] text-(--i-ink)/80 transition-colors hover:bg-(--i-ink)/5 hover:text-(--i-ink)"
            >
              {n.label}
            </a>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
