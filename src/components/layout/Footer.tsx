import { socialLinks } from '../../data/social';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-3 border-ink bg-cream-dark/50">
      <div className="section-container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-display text-sm text-ink">
            YAN MYO AUNG
          </span>

          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold font-body text-xs text-ink hover:text-coral transition-colors uppercase tracking-wide"
              >
                {link.icon === 'email' ? 'Email' : link.label}
              </a>
            ))}
          </div>

          <span className="font-body text-xs text-ink-light">
            &copy; {currentYear} Yan Myo Aung
          </span>
        </div>
      </div>
    </footer>
  );
}
