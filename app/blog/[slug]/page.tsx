import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import InkFrame from '@/components/InkFrame';
import BlogCoverArt from '@/components/BlogCoverArt';
import { ArrowLeft, ArrowUpRight, Star } from '@/components/Icons';
import { site } from '@/content/site';
import { getPost, nextPost, posts, readMinutes, formatBlogDate } from '@/content/posts';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: 'Not found' };
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.date,
      authors: [site.name],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const next = nextPost(post.slug);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Person', name: site.name },
    articleSection: post.category,
    keywords: post.tags.join(', '),
  };

  return (
    <div className="flex min-h-svh flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteHeader variant="page" />
      <main className="flex-1">
        <article className="ink-wrap pb-[clamp(96px,12vw,176px)] pt-[clamp(24px,5vw,72px)]">
          <div className="mx-auto max-w-[720px]">
            <Reveal>
              <Link href="/blog" className="group inline-flex items-center gap-2 font-body text-[10px] uppercase tracking-[0.28em] text-(--i-ink)/55 transition-colors hover:text-(--i-ink)">
                <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
                {site.ui.allWriting}
              </Link>
              <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[10px] uppercase tracking-[0.28em] text-(--i-ink)/50">
                <span>{post.category}</span>
                <Star size={9} className="shrink-0 text-(--i-ink)/30" />
                <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                <Star size={9} className="shrink-0 text-(--i-ink)/30" />
                <span>{readMinutes(post)} min read</span>
              </p>
              <h1 className="mt-5 font-serif-accent text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.03]">{post.title}</h1>
              <p className="mt-6 font-serif-accent text-[clamp(1.25rem,2vw,1.6rem)] italic leading-snug text-(--i-ink)/65">{post.excerpt}</p>
            </Reveal>

            <Reveal className="relative mt-14 aspect-[384/240]" delay={100}>
              <div className="size-full overflow-hidden rounded-[10px] bg-(--i-ink)/[0.025]">
                <BlogCoverArt slug={post.slug} />
              </div>
              <InkFrame />
            </Reveal>

            <div className="mt-14 space-y-6">
              {post.paragraphs.map((p, i) => (
                <Reveal key={i} as="p" delay={Math.min(i * 60, 240)} className="font-body text-[17px] leading-[1.85] text-(--i-ink)/85">
                  {p}
                </Reveal>
              ))}
            </div>

            <Reveal as="ul" className="mt-14 flex flex-wrap gap-2" delay={80}>
              {post.tags.map((t) => (
                <li key={t} className="rounded-full border border-(--i-ink)/20 px-4 py-1.5 font-body text-[10px] uppercase tracking-[0.22em] text-(--i-ink)/60">
                  {t}
                </li>
              ))}
            </Reveal>

            <Reveal delay={80}>
              <Link href={`/blog/${next.slug}`} className="group mt-20 block border-t border-(--i-ink)/15 pt-10">
                <span className="font-script text-[28px] leading-none text-(--i-ink)/70">{site.ui.readNext}</span>
                <span className="mt-4 flex items-end justify-between gap-6">
                  <span className="font-serif-accent text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1]">{next.title}</span>
                  <span className="mb-1 grid size-11 shrink-0 place-items-center rounded-full border border-(--i-ink)/30 transition-colors duration-300 group-hover:bg-(--i-ink) group-hover:text-(--i-paper)">
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </span>
              </Link>
            </Reveal>
          </div>

          <Reveal className="mt-12 flex justify-center md:mt-16" delay={80}>
            <Link href="/blog" className="group relative inline-flex items-center gap-3 pb-3 font-serif-accent text-[clamp(1.35rem,2vw,1.8rem)] italic">
              {site.ui.exploreWriting}
              <Star size={13} className="text-(--i-ink)/60 transition-transform duration-500 group-hover:rotate-90" />
              <svg viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-3 w-full overflow-visible" aria-hidden="true">
                <path d="M3 8C60 2 110 11 160 6S250 3 297 7" fill="none" stroke="var(--i-ink)" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </Link>
          </Reveal>
        </article>
      </main>
      <Footer variant="post" />
    </div>
  );
}
