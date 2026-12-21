'use client';

import { useEffect, useState } from 'react';

export default function ScreenshotGallery({
  title,
  screenshots,
}: {
  title: string;
  screenshots: string[];
}) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(null);
      if (event.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % screenshots.length));
      if (event.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + screenshots.length) % screenshots.length));
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, screenshots.length]);

  return (
    <>
      <div className="mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 sm:gap-4">
        {screenshots.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            className="w-[min(168px,42vw)] shrink-0 snap-center text-left sm:w-[min(210px,68vw)]"
            aria-label={`View ${title} screenshot ${i + 1}`}
          >
            <div className="overflow-hidden rounded-[22px] border border-(--i-ink)/15 bg-(--i-ink)/5 p-1.5 sm:rounded-[28px] sm:p-2">
              <img
                src={src}
                alt={`${title} screenshot ${i + 1}`}
                className="aspect-[9/19] w-full rounded-[16px] object-cover sm:rounded-[22px]"
              />
            </div>
          </button>
        ))}
      </div>

      {open !== null ? (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot ${open + 1}`}
          onClick={() => setOpen(null)}
        >
          <img
            src={screenshots[open]}
            alt={`${title} screenshot ${open + 1}`}
            className="max-h-[90vh] max-w-[min(420px,92vw)] rounded-[24px] object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </>
  );
}
