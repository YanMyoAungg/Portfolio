import Link from 'next/link';
import { socialLinks } from '@/lib/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-3 border-ink bg-cream-dark/50">
      <div className="section-container py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <Link href="/" className="font-display text-sm text-ink">
            YAN MYO AUNG
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={
                  link.href.startsWith('mailto:')
                    ? undefined
                    : 'noopener noreferrer'
                }
                className="font-body text-xs font-bold uppercase tracking-wide text-ink transition-colors hover:text-coral-dark"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/resume"
              className="font-body text-xs font-bold uppercase tracking-wide text-ink transition-colors hover:text-coral-dark"
            >
              Resume
            </Link>
          </div>

          <span className="font-body text-xs text-ink-light">
            &copy; {currentYear} Yan Myo Aung
          </span>
        </div>
      </div>
    </footer>
  );
}
