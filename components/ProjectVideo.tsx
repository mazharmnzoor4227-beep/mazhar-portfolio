'use client';

import { useEffect, useRef, useState } from 'react';
import { Play } from './Icons';

function armVideo(video: HTMLVideoElement) {
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
}

/**
 * Demo video player. Plays public/videos/<slug>.mp4 when the compressed
 * file has been uploaded; until then shows a clean poster placeholder
 * in the same frame (no broken player).
 */
export default function ProjectVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let live = true;
    fetch(src, { method: 'HEAD' })
      .then((r) => { if (live && !r.ok) setMissing(true); })
      .catch(() => { if (live) setMissing(true); });
    return () => { live = false; };
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || missing) return;
    const play = () => {
      armVideo(video);
      video.play().catch(() => {});
    };
    armVideo(video);
    play();
    video.addEventListener('loadedmetadata', play);
    video.addEventListener('canplay', play);
    return () => {
      video.removeEventListener('loadedmetadata', play);
      video.removeEventListener('canplay', play);
    };
  }, [missing, src]);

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
      ref={(el) => {
        videoRef.current = el;
        if (el) armVideo(el);
      }}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      className="aspect-video w-full rounded-[12px] bg-black object-contain"
      onError={() => setMissing(true)}
    />
  );
}
