import { useState } from 'react';
import RetroButton from '../ui/RetroButton';

const navLinks = [
  { label: 'Home', href: '/#hero' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Contact', href: '/#contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream border-b-3 border-ink">
      <div className="section-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="/#hero"
            className="font-display text-sm sm:text-base leading-tight text-ink hover:text-coral transition-colors"
          >
            YAN MYO AUNG
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.slice(1).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-bold font-body text-sm text-ink hover:text-coral transition-colors uppercase tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <RetroButton variant="primary" size="sm" href="/#contact">
              CONTACT ME
            </RetroButton>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 border-2 border-ink bg-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <div className="w-5 h-0.5 bg-ink mb-1" />
            <div className="w-5 h-0.5 bg-ink mb-1" />
            <div className="w-5 h-0.5 bg-ink" />
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="md:hidden border-t-2 border-ink bg-cream">
          <div className="section-container py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-bold font-body text-sm text-ink hover:text-coral transition-colors uppercase tracking-wide py-2"
              >
                {link.label}
              </a>
            ))}
            <RetroButton
              variant="primary"
              size="sm"
              href="/#contact"
              className="mt-2 w-full"
            >
              CONTACT ME
            </RetroButton>
          </div>
        </nav>
      )}
    </header>
  );
}
