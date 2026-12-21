'use client';

type Props = {
  slug: string;
  className?: string;
};

/**
 * Monochrome, theme-adaptive editorial vector art for blog covers and teasers.
 */
export default function BlogCoverArt({ slug, className = '' }: Props) {
  const base = `size-full text-(--i-ink) transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${className}`;

  switch (slug) {
    case 'make-the-first-draft-visible':
      return (
        <svg viewBox="0 0 384 240" fill="none" aria-hidden="true" className={base}>
          <circle cx="192" cy="120" r="58" className="ink-march" stroke="currentColor" strokeWidth="3" strokeDasharray="10 8" />
          <rect x="164" y="92" width="56" height="56" fill="currentColor" />
          <path d="M238 112h24l-12 18z" fill="currentColor" />
        </svg>
      );
    case 'a-familiar-pattern-is-not-a-solution':
      return (
        <svg viewBox="0 0 384 240" fill="none" aria-hidden="true" className={base}>
          <rect x="96" y="72" width="104" height="104" fill="currentColor" />
          <rect x="176" y="96" width="104" height="104" className="fill-(--i-paper)" stroke="currentColor" strokeWidth="3" />
          <circle cx="176" cy="124" r="18" className="fill-(--i-paper)" stroke="currentColor" strokeWidth="3" />
        </svg>
      );
    case 'shipping-is-creation-maintaining-is-craft':
      return (
        <svg viewBox="0 0 384 240" fill="none" aria-hidden="true" className={base}>
          <rect x="108" y="70" width="152" height="104" className="ink-march" stroke="currentColor" strokeWidth="2.5" strokeDasharray="10 8" />
          <rect x="102" y="64" width="12" height="12" fill="currentColor" />
          <rect x="254" y="64" width="12" height="12" fill="currentColor" />
          <rect x="102" y="168" width="12" height="12" fill="currentColor" />
          <rect x="254" y="168" width="12" height="12" fill="currentColor" />
          <path d="M196 116l44 52-18 4-8 20z" fill="currentColor" />
        </svg>
      );
    case 'personalising-a-tool-is-not-training-it':
      return (
        <svg viewBox="0 0 384 240" fill="none" aria-hidden="true" className={base}>
          <circle cx="144" cy="120" r="46" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="240" cy="120" r="46" className="ink-march" stroke="currentColor" strokeWidth="2.5" strokeDasharray="8 6" />
          <circle cx="192" cy="120" r="10" fill="currentColor" />
        </svg>
      );
    case 'design-the-system-before-the-screen':
      return (
        <svg viewBox="0 0 384 240" fill="none" aria-hidden="true" className={base}>
          <rect x="92" y="64" width="60" height="44" rx="6" stroke="currentColor" strokeWidth="2.5" />
          <rect x="232" y="64" width="60" height="44" rx="6" fill="currentColor" />
          <rect x="162" y="136" width="60" height="44" rx="6" stroke="currentColor" strokeWidth="2.5" />
          <path d="M152 86h80M122 108v50h40M262 108v50h-40" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'when-deadlines-rewrite-the-design':
      return (
        <svg viewBox="0 0 384 240" fill="none" aria-hidden="true" className={base}>
          <circle cx="192" cy="120" r="62" stroke="currentColor" strokeWidth="2.5" />
          <path d="M192 80v40l28 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <path d="M104 188h176" className="ink-march" stroke="currentColor" strokeWidth="2" strokeDasharray="8 8" />
        </svg>
      );
    case 'every-word-matters-when-the-action-is-real':
      return (
        <svg viewBox="0 0 384 240" fill="none" aria-hidden="true" className={base}>
          <rect x="104" y="84" width="176" height="72" rx="36" stroke="currentColor" strokeWidth="2.5" />
          <rect x="124" y="106" width="84" height="28" rx="14" fill="currentColor" />
          <circle cx="242" cy="120" r="14" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 384 240" fill="none" aria-hidden="true" className={base}>
          <path d="M84 166c44-84 96-96 144-42s68 18 72-46" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="84" cy="166" r="8" fill="currentColor" />
          <circle cx="300" cy="78" r="8" stroke="currentColor" strokeWidth="2.5" className="fill-(--i-paper)" />
        </svg>
      );
  }
}
