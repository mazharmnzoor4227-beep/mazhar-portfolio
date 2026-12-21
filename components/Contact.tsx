import { site } from '@/content/site';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { Download, GithubIcon, InstagramIcon } from './Icons';

const secondaryIcons = [<GithubIcon key="gh" size={17} />, <Download key="cv" size={17} />];

export default function Contact() {
  return (
    <section id="contact" className="relative py-[clamp(32px,4.5vw,72px)] pb-[clamp(120px,12vw,180px)]">
      <div className="ink-wrap" data-thread-lane="true">
        <SectionHeading small="say" big="HELLO" />

        <Reveal className="mx-auto mt-12 max-w-xl text-center" delay={60}>
          <p className="font-serif-accent text-[clamp(1.3rem,2vw,1.75rem)] italic leading-snug text-(--i-ink)/75">
            {site.contact.invitation}
          </p>
        </Reveal>

        <Reveal className="mt-12 flex justify-center" delay={100}>
          <a href={site.contact.primary.href} target="_blank" rel="noopener noreferrer" className="group relative inline-flex max-w-full items-center gap-4 pb-5 font-serif-accent text-[clamp(1.35rem,4.2vw,4rem)] leading-none">
            <InstagramIcon size={24} />
            <span className="break-all">{site.contact.primary.value}</span>
            <svg viewBox="0 0 600 24" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-5 w-full overflow-visible" aria-hidden="true">
              <path d="M4 15C130 6 250 20 380 11S520 8 596 14" fill="none" stroke="var(--i-ink)" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </a>
        </Reveal>

        <Reveal className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-5" delay={160}>
          {site.contact.secondary.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              {...(item.download ? { download: `${site.name.replace(/\s+/g, '-')}-CV.pdf` } : { target: '_blank', rel: 'noopener noreferrer' })}
              className="group flex items-center gap-3"
            >
              <span className="grid size-10 place-items-center rounded-full border border-(--i-ink)/25 contact-icon transition-colors">
                {secondaryIcons[i]}
              </span>
              <span className="text-left">
                <span className="block font-body text-[9px] uppercase tracking-[0.3em] text-(--i-ink)/45">{item.label}</span>
                <span className="block font-serif-accent text-[19px] italic leading-tight">{item.value}</span>
              </span>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
