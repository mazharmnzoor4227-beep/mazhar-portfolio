import type { Metadata } from 'next';
import Home from '@/components/Home';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: `${site.wordmark} — ${site.name}`,
  description: site.description,
  alternates: { canonical: '/' },
};

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  knowsAbout: site.whatIDo,
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <Home />
    </>
  );
}
