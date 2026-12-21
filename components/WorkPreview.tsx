'use client';

import { useState } from 'react';
import AutoPlayVideo from './AutoPlayVideo';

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
    <AutoPlayVideo
      src={videoUrl}
      poster={poster}
      title={`${title} preview`}
      className={`work-media size-full ${media}`}
      onError={() => setFailed(true)}
    />
  );
}
