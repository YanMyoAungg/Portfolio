import { EmailIcon, GitHubIcon, LinkedInIcon } from '@/components/ui/Icons';
import { socialLinks } from '@/lib/site';

const backgrounds = [
  'bg-retro-blue/25',
  'bg-retro-pink/25',
  'bg-retro-yellow/30',
];

function SocialIcon({ label }: { label: string }) {
  switch (label) {
    case 'GitHub':
      return <GitHubIcon size={22} />;
    case 'LinkedIn':
      return <LinkedInIcon size={22} />;
    case 'Email':
      return <EmailIcon size={22} />;
    default:
      return null;
  }
}

type SocialLinksProps = {
  className?: string;
  size?: 'sm' | 'md';
};

export default function SocialLinks({
  className = '',
  size = 'md',
}: SocialLinksProps) {
  const sizeClasses = size === 'sm' ? 'h-11 w-11' : 'h-14 w-14';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socialLinks.map((link, index) => (
        <a
          key={link.label}
          href={link.href}
          target={link.href.startsWith('mailto:') ? undefined : '_blank'}
          rel={
            link.href.startsWith('mailto:')
              ? undefined
              : 'noopener noreferrer'
          }
          className={`
            flex ${sizeClasses} items-center justify-center
            border-2 border-ink shadow-brutal-sm
            transition-[transform,box-shadow] duration-150 ease-out
            hover:-translate-y-0.5 hover:shadow-brutal
            active:translate-y-0.5 active:shadow-none
            ${backgrounds[index % backgrounds.length]}
          `.trim()}
          aria-label={link.label}
          title={link.label}
        >
          <span className="text-ink">
            <SocialIcon label={link.label} />
          </span>
        </a>
      ))}
    </div>
  );
}
