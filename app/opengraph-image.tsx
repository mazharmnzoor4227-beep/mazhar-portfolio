export const dynamic = "force-static";
import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const alt = `${site.wordmark} — ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#fbfaf7', color: '#0d0b09' }}>
        <div style={{ display: 'flex', fontFamily: 'serif', fontStyle: 'italic', fontSize: 86, marginBottom: -10 }}>{site.wordmark}</div>
        <div style={{ display: 'flex', fontFamily: 'serif', fontSize: 150, letterSpacing: 6, textTransform: 'uppercase' }}>{site.firstName}</div>
        <div style={{ display: 'flex', fontFamily: 'sans-serif', fontSize: 20, letterSpacing: 8, textTransform: 'uppercase', opacity: 0.5, marginTop: 26 }}>
          {`${site.role} — Portfolio ’${site.yearTag}`}
        </div>
      </div>
    ),
    size
  );
}
