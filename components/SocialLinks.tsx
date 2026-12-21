import { site } from '@/content/site';
import { GithubIcon, InstagramIcon, WhatsAppIcon } from './Icons';

const icons = {
  instagram: InstagramIcon,
  github: GithubIcon,
  whatsapp: WhatsAppIcon,
};

export default function SocialLinks({
  className = '',
  itemClassName = '',
  iconSize = 18,
}: {
  className?: string;
  itemClassName?: string;
  iconSize?: number;
}) {
  return (
    <div className={className}>
      {site.socials.map((s) => {
        const Icon = icons[s.icon];
        return (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className={itemClassName}
          >
            <Icon size={iconSize} />
            <span>{s.label}</span>
          </a>
        );
      })}
    </div>
  );
}
