'use client';

import { useState } from 'react';
import AutoPlayVideo from './AutoPlayVideo';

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
  const [failed, setFailed] = useState(!videoUrl);

  if (failed || !videoUrl) {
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
    <AutoPlayVideo
      src={videoUrl}
      poster={poster}
      title={`${title} preview`}
      className="absolute inset-0 size-full object-cover"
      onError={() => setFailed(true)}
    />
  );
}
