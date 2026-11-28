'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import RetroButton from '@/components/ui/RetroButton';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b-3 border-ink bg-cream">
      <div className="section-container">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="font-display text-sm leading-tight text-ink transition-colors hover:text-coral-dark sm:text-base"
          >
            YAN MYO AUNG
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`font-body text-sm font-bold uppercase tracking-wide transition-colors hover:text-coral-dark ${
                  isActive(link.href)
                    ? 'text-coral-dark underline decoration-2 underline-offset-4'
                    : 'text-ink'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <RetroButton variant="primary" size="sm" href="/#contact">
              CONTACT ME
            </RetroButton>
          </div>

          <button
            type="button"
            className="border-2 border-ink bg-white p-2 md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? (
              <span className="block text-lg leading-none" aria-hidden="true">
                ×
              </span>
            ) : (
              <>
                <span className="mb-1 block h-0.5 w-5 bg-ink" />
                <span className="mb-1 block h-0.5 w-5 bg-ink" />
                <span className="block h-0.5 w-5 bg-ink" />
              </>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          className="border-t-2 border-ink bg-cream md:hidden"
          aria-label="Mobile"
        >
          <div className="section-container flex flex-col gap-2 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`py-2 font-body text-sm font-bold uppercase tracking-wide ${
                  isActive(link.href) ? 'text-coral-dark' : 'text-ink'
                }`}
              >
                {link.label}
              </Link>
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
