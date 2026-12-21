'use client';

import { useEffect, useState } from 'react';
import { Play } from './Icons';

/**
 * Demo video player. Plays public/videos/<slug>.mp4 when the compressed
 * file has been uploaded; until then shows a clean poster placeholder
 * in the same frame (no broken player).
 */
export default function ProjectVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    let live = true;
    fetch(src, { method: 'HEAD' })
      .then((r) => { if (live && !r.ok) setMissing(true); })
      .catch(() => { if (live) setMissing(true); });
    return () => { live = false; };
  }, [src]);
  if (missing) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-[12px] bg-[#14120f]">
        <img src={poster} alt={title} className="size-full object-cover opacity-70" />
        <span className="absolute inset-0 grid place-items-center">
          <span className="flex flex-col items-center gap-3 text-[#f5efe4]">
            <span className="grid size-16 place-items-center rounded-full border border-[#f5efe4]/40">
              <Play size={18} />
            </span>
            <span className="font-body text-[10px] uppercase tracking-[0.3em] opacity-70">Demo video coming soon</span>
          </span>
        </span>
      </div>
    );
  }
  return (
    <video
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      controls
      playsInline
      preload="auto"
      className="aspect-video w-full rounded-[12px] bg-black object-contain"
      onError={() => setMissing(true)}
    />
  );
}
