import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader variant="page" />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <p className="font-script text-[clamp(64px,15vw,132px)] leading-none">404</p>
        <h1 className="mt-4 font-serif-accent text-[clamp(2rem,4vw,3rem)]">This page slipped away.</h1>
        <p className="mt-3 max-w-md font-body text-[14px] text-(--i-ink)/60">The page you were looking for does not exist or has moved.</p>
        <Link href="/" className="group relative mt-8 inline-flex items-center gap-2 pb-2 font-serif-accent text-[22px] italic">
          Back to home
          <svg viewBox="0 0 200 10" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-2.5 w-full overflow-visible" aria-hidden="true">
            <path d="M2 6C40 1 90 9 140 4s40 0 58 1" fill="none" stroke="var(--i-ink)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </Link>
      </main>
      <Footer variant="home" />
    </div>
  );
}
