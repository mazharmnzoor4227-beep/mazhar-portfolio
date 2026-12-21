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
  video.loop = true;
  video.autoplay = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
  video.setAttribute('autoplay', '');
  video.setAttribute('loop', '');
}

function tryPlay(video: HTMLVideoElement) {
  armVideo(video);
  const playPromise = video.play();
  if (playPromise) playPromise.catch(() => {});
}

function isVisible(video: HTMLVideoElement) {
  const rect = video.getBoundingClientRect();
  return rect.bottom > 0 && rect.right > 0 && rect.top < window.innerHeight && rect.left < window.innerWidth;
}

let fallbackBound = false;

function bindGlobalFallback() {
  if (fallbackBound || typeof document === 'undefined') return;
  fallbackBound = true;

  const kickVisible = () => {
    document.querySelectorAll('video').forEach((node) => {
      const video = node as HTMLVideoElement;
      if (video.paused && isVisible(video)) tryPlay(video);
    });
  };

  const opts: AddEventListenerOptions = { passive: true };
  document.addEventListener('touchstart', kickVisible, opts);
  document.addEventListener('pointerdown', kickVisible, opts);
  document.addEventListener('scroll', kickVisible, opts);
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

    bindGlobalFallback();

    const play = () => tryPlay(video);

    play();

    const mediaEvents = ['loadedmetadata', 'loadeddata', 'canplay', 'canplaythrough'] as const;
    mediaEvents.forEach((event) => video.addEventListener(event, play));

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) play();
      },
      { threshold: 0.01, rootMargin: '300px' },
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
      mediaEvents.forEach((event) => video.removeEventListener(event, play));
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
