'use client';

import { useEffect, useRef } from 'react';

function escapeAttr(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function armVideo(video: HTMLVideoElement) {
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
  video.setAttribute('autoplay', '');
}

export default function AutoPlayVideo({
  src,
  poster,
  className = '',
  title,
  onError,
}: {
  src: string;
  poster?: string;
  className?: string;
  title?: string;
  onError?: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  useEffect(() => {
    const video = wrapRef.current?.querySelector('video');
    if (!video) return;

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
      { threshold: 0, rootMargin: '250px' },
    );
    observer.observe(video);

    const onVisibility = () => {
      if (document.visibilityState === 'visible') play();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const handleError = () => onErrorRef.current?.();
    video.addEventListener('error', handleError);

    return () => {
      observer.disconnect();
      video.removeEventListener('loadedmetadata', play);
      video.removeEventListener('canplay', play);
      video.removeEventListener('error', handleError);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [src]);

  const html = `<video class="${escapeAttr(`pointer-events-none ${className}`.trim())}" src="${escapeAttr(src)}"${
    poster ? ` poster="${escapeAttr(poster)}"` : ''
  } autoplay="" muted="" loop="" playsinline="" webkit-playsinline="" preload="auto" disablepictureinpicture=""${
    title ? ` aria-label="${escapeAttr(title)}"` : ''
  }></video>`;

  return <div ref={wrapRef} className="contents" dangerouslySetInnerHTML={{ __html: html }} />;
}
