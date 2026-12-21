'use client';

import { useEffect } from 'react';

export default function ProjectRedirect({ href }: { href: string }) {
  useEffect(() => {
    window.location.replace(href);
  }, [href]);
  return (
    <main className="grid min-h-svh place-items-center px-6 text-center">
      <a href={href} className="font-serif-accent text-[22px] italic">Continue</a>
    </main>
  );
}
