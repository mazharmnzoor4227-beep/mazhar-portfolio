# Portfolio add guide

Keep only real projects Mazhar provides. Never add demo or placeholder apps or websites.

Work cards are driven by `content/projects.ts`. The Apps tab lists `kind: 'app'` in a **2-column grid** (`grid-cols-2 gap-3 sm:gap-5 md:grid-cols-2 lg:grid-cols-3`) so vertical app video cards sit side-by-side on mobile. The Websites tab lists `kind: 'website'`. App detail pages are generated automatically at `/apps/<slug>/`.

Home Apps cards autoplay the muted looping preview video. `/apps/<slug>/` does **not** show that video: the page is Icon + Name → Download → Screenshots gallery → Features / Details → Back to Work.

## Add a Website

1. Encode a muted looping preview:

```bash
ffmpeg -y -i input.mp4 -c:v libx264 -profile:v main -level 3.1 -pix_fmt yuv420p -r 30 -crf 24 -preset slow -movflags +faststart -an public/videos/<slug>.mp4
```

2. Save a poster at `public/images/work/<slug>.webp`.
3. Add an entry to `content/projects.ts`:

```ts
{
  slug: 'example-site',
  title: 'Example Site',
  kind: 'website',
  category: 'stores',
  type: 'Short Type / Live',
  thumb: '/images/work/example-site.webp',
  videoUrl: '/videos/example-site.mp4',
  demoUrl: 'https://example.com',
  liveUrl: 'https://example.com',
  screenshots: ['/images/work/example-site.webp'],
  summary: 'One-line real summary.',
  details: ['Real paragraph from the live site.'],
  features: ['Real feature'],
}
```

Website cards open `liveUrl` (or `demoUrl`) in a new tab.

## Add an App

1. Encode the portrait screen recording with the same `ffmpeg` flags into `public/videos/<slug>.mp4`.
2. Put assets in `public/images/apps/<slug>/`:
   - `icon.png` — real launcher icon at **512×512**, rendered from the highest-res source (adaptive icon vectors, SVG, Play Store 512, or `mipmap-xxxhdpi`). It must stay crisp on retina (`object-cover`, rounded squircle, no blur).
   - `poster.webp` — crisp in-app frame, not a home screen or black transition
   - `screen-1.webp` … `screen-N.webp` — distinct portrait screenshots; none may be black or blank frames
3. Keep the preview video on the Home Apps tab card only. Do not add a video player to `/apps/<slug>/`; the screenshots gallery sits directly below Download.
4. Add an entry to `content/projects.ts`:

```ts
{
  slug: 'example-app',
  title: 'Example App',
  kind: 'app',
  category: 'apps',
  type: 'Android App',
  version: '1.0.0',
  thumb: '/images/apps/example-app/poster.webp',
  videoUrl: '/videos/example-app.mp4',
  icon: '/images/apps/example-app/icon.png',
  downloadUrl: 'https://github.com/…/releases/download/…/app.apk',
  screenshots: [
    '/images/apps/example-app/screen-1.webp',
    '/images/apps/example-app/screen-2.webp',
    '/images/apps/example-app/screen-3.webp',
    '/images/apps/example-app/screen-4.webp',
    '/images/apps/example-app/screen-5.webp',
  ],
  summary: 'Real short tagline from the app README or store listing.',
  details: ['Real description from the repo or app source.'],
  features: ['Real feature from the README or source'],
}
```

5. Rebuild. `generateStaticParams` in `app/apps/[slug]/page.tsx` creates `/apps/<slug>/` automatically. Clicking the Apps card opens that page.

If a GitHub Release APK exists, set `downloadUrl` to the asset `browser_download_url`. Otherwise use the releases page, or the repo URL if there are no releases.

Use only copy taken from the real README, store listing, or app source.
