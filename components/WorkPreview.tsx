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

export default function WorkPreview({
  title,
  poster,
  videoUrl,
  fit = 'cover',
}: {
  title: string;
  poster: string;
  videoUrl?: string;
  fit?: 'cover' | 'contain';
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(!videoUrl);
  const media = fit === 'contain' ? 'object-contain' : 'object-cover';

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed || !videoUrl) return;

    const play = () => {
      armVideo(video);
      video.play().catch(() => {});
    };

    armVideo(video);
    play();

    video.addEventListener('loadedmetadata', play);
    video.addEventListener('canplay', play);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) play();
      },
      { rootMargin: '300px', threshold: 0.01 },
    );
    observer.observe(video);

    let unlocked = false;
    const unlock = () => {
      if (unlocked) return;
      unlocked = true;
      play();
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('scroll', unlock);
    };
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('scroll', unlock, { passive: true });

    return () => {
      observer.disconnect();
      video.removeEventListener('loadedmetadata', play);
      video.removeEventListener('canplay', play);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('scroll', unlock);
    };
  }, [failed, videoUrl]);

  if (failed || !videoUrl) {
    return <img src={poster} alt={title} className={`work-media size-full ${media}`} />;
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
      className={`work-media pointer-events-none size-full ${media}`}
      onError={() => setFailed(true)}
    />
  );
}
