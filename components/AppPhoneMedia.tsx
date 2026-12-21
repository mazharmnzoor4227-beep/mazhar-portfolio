'use client';

import { useEffect, useRef, useState } from 'react';

function armVideo(video: HTMLVideoElement) {
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
}

export default function AppPhoneMedia({
  title,
  poster,
  videoUrl,
  icon,
  showSoon = false,
}: {
  title: string;
  poster: string;
  videoUrl?: string;
  icon?: string;
  showSoon?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<'pending' | 'portrait' | 'fallback'>(videoUrl ? 'pending' : 'fallback');

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoUrl || mode === 'fallback') return;

    const play = () => {
      armVideo(video);
      video.play().catch(() => {});
    };
    const onMeta = () => {
      if (video.videoWidth > 0 && video.videoHeight > video.videoWidth) {
        setMode('portrait');
        play();
      } else {
        setMode('fallback');
      }
    };

    armVideo(video);
    video.addEventListener('loadedmetadata', onMeta);
    video.addEventListener('canplay', play);
    if (video.readyState >= 1) onMeta();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && video.videoHeight > video.videoWidth) play();
      },
      { rootMargin: '300px', threshold: 0.01 },
    );
    observer.observe(video);

    let unlocked = false;
    const unlock = () => {
      if (unlocked) return;
      unlocked = true;
      if (video.videoHeight > video.videoWidth) play();
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('scroll', unlock);
    };
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('scroll', unlock, { passive: true });

    return () => {
      observer.disconnect();
      video.removeEventListener('loadedmetadata', onMeta);
      video.removeEventListener('canplay', play);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('scroll', unlock);
    };
  }, [mode, videoUrl]);

  if (mode === 'fallback' || !videoUrl) {
    return (
      <>
        <img src={poster} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover opacity-35" />
        <span className="absolute inset-0 grid place-items-center">
          {icon ? (
            <img src={icon} alt="" className="size-16 rounded-[18px] bg-white/90 object-contain p-2" />
          ) : (
            <span className="font-script text-[56px] leading-none text-white/90">{title.slice(0, 1)}</span>
          )}
        </span>
        {showSoon ? (
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 py-4 text-center font-body text-[9px] uppercase tracking-[0.22em] text-white/85">
            Screen recording coming soon
          </span>
        ) : null}
      </>
    );
  }

  return (
    <video
      ref={(el) => {
        videoRef.current = el;
        if (el) armVideo(el);
      }}
      src={videoUrl}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      controls={false}
      aria-label={`${title} preview`}
      className={`absolute inset-0 size-full object-cover ${mode === 'portrait' ? 'opacity-100' : 'opacity-0'}`}
      onError={() => setMode('fallback')}
    />
  );
}
