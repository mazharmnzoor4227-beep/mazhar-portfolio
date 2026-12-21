import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import BlogIndex from '@/components/BlogIndex';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Notes on product thinking, design practice and building software, written plainly.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader variant="page" />
      <main className="flex-1">
        <BlogIndex />
      </main>
      <Footer variant="blog" />
    </div>
  );
}
