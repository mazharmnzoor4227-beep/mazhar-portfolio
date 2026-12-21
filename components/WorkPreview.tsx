'use client';

import { useState } from 'react';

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
  const [failed, setFailed] = useState(!videoUrl);
  const media = fit === 'contain' ? 'object-contain' : 'object-cover';

  if (failed || !videoUrl) {
    return <img src={poster} alt={title} className={`work-media size-full ${media}`} />;
  }

  return (
    <video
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
