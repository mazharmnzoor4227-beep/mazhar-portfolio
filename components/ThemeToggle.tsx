'use client';

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Moon, Sun } from './Icons';

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const t = document.documentElement.dataset.inkTheme === 'dark' ? 'dark' : 'light';
    setTheme(t);
  }, []);

  const applyTheme = (next: 'light' | 'dark') => {
    flushSync(() => setTheme(next));
    document.documentElement.dataset.inkTheme = next;
    try { localStorage.setItem('ink-theme', next); } catch {}
  };

  return (
    <button
      type="button"
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={(e) => {
        const next = theme === 'dark' ? 'light' : 'dark';
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const doc = document as ViewTransitionDocument;
        if (!reduce && typeof doc.startViewTransition === 'function') {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = rect.left + rect.width / 2;
          const y = rect.top + rect.height / 2;
          const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
          const root = document.documentElement;
          root.style.setProperty('--theme-x', `${x}px`);
          root.style.setProperty('--theme-y', `${y}px`);
          root.style.setProperty('--theme-r', `${radius}px`);
          root.classList.add('theme-vt');
          const transition = doc.startViewTransition(() => applyTheme(next));
          transition.finished.finally(() => root.classList.remove('theme-vt'));
          return;
        }
        applyTheme(next);
      }}
      className={`grid h-10 w-10 place-items-center rounded-full text-(--i-ink) transition-colors hover:bg-(--i-ink)/5 ${className}`}
    >
      {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
