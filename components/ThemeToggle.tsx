'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from './Icons';

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const t = document.documentElement.dataset.inkTheme === 'dark' ? 'dark' : 'light';
    setTheme(t);
  }, []);

  return (
    <button
      type="button"
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => {
        const next = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        document.documentElement.dataset.inkTheme = next;
        try { localStorage.setItem('ink-theme', next); } catch {}
      }}
      className={`grid h-10 w-10 place-items-center rounded-full text-(--i-ink) transition-colors hover:bg-(--i-ink)/5 ${className}`}
    >
      {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
