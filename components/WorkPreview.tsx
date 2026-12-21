'use client';

import { useEffect, useRef, useState } from 'react';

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

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const play = () => {
      video.muted = true;
      video.playsInline = true;
      video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) play();
        else video.pause();
      },
      { rootMargin: '200px', threshold: 0.01 },
    );

    observer.observe(video);
    play();

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [failed, videoUrl]);

  if (failed || !videoUrl) {
    return <img src={poster} alt={title} className={`work-media size-full ${media}`} />;
  }

  return (
    <video
      ref={videoRef}
      src={videoUrl}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      controls={false}
      aria-label={`${title} preview`}
      className={`work-media pointer-events-none size-full ${media}`}
      onError={() => setFailed(true)}
    />
  );
}
