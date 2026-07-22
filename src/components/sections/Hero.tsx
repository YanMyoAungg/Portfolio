import RetroButton from '../ui/RetroButton';
import { BookOpen, GitFork } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, EmailIcon } from '../ui/Icons';
import { socialLinks } from '../../data/social';

export default function Hero() {
  return (
    <section
      id="hero"
      className="section-container py-16 md:py-24 lg:py-32 border-x-2 border-ink"
    >
      <div className="reveal grid lg:grid-cols-[1fr_240px] gap-8 lg:gap-12 items-start">
        {/* Main content */}
        <div>
          <span className="inline-block font-body font-bold text-xs uppercase tracking-widest text-ink-light mb-4 border-b-2 border-coral pb-1">
            Hello, I&rsquo;m
          </span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-4 text-balance">
            <span className="bg-retro-yellow px-2 py-0 border-2 border-ink inline-block mb-1">
              YAN MYO
            </span>
            <br />
            <span className="bg-retro-pink px-2 py-0 border-2 border-ink inline-block">
              AUNG
            </span>
          </h1>

          <p className="font-display text-xl sm:text-2xl md:text-3xl text-ink mb-4">
            FULL STACK DEVELOPER
          </p>

          <p className="font-body text-base md:text-lg text-ink-light max-w-xl mb-8 text-balance">
            I build modern web applications from frontend to backend with clean
            code, scalable architecture, and thoughtful user experiences.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <RetroButton variant="primary" size="lg" href="#projects">
              VIEW MY WORK
            </RetroButton>

            <div className="flex items-center gap-2 ml-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center border-2 border-ink bg-white hover:bg-cream-dark transition-colors"
                  aria-label={link.label}
                  title={link.label}
                >
                  <SocialIcon icon={link.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Side chips */}
        <div className="hidden lg:flex flex-col gap-3 pt-6">
          <div className="border-2 border-ink bg-coral/10 shadow-brutal-sm p-4">
            <div className="font-display text-3xl leading-none text-coral mb-1">3+</div>
            <div className="font-bold font-body text-xs uppercase tracking-wide text-ink-light leading-tight">
              Years of<br />Experience
            </div>
          </div>
          <div className="border-2 border-ink bg-retro-yellow/30 shadow-brutal-sm p-4">
            <div className="mb-1 text-ink"><BookOpen size={24} strokeWidth={2.5} /></div>
            <div className="font-bold font-body text-xs uppercase tracking-wide text-ink-light leading-tight">
              Self‑taught<br />Developer
            </div>
          </div>
          <div className="border-2 border-ink bg-retro-blue/20 shadow-brutal-sm p-4">
            <div className="mb-1 text-ink"><GitFork size={24} strokeWidth={2.5} /></div>
            <div className="font-bold font-body text-xs uppercase tracking-wide text-ink-light leading-tight">
              Open Source<br />Contributor
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'github':
      return <GitHubIcon size={18} />;
    case 'linkedin':
      return <LinkedInIcon size={18} />;
    case 'email':
      return <EmailIcon size={18} />;
    default:
      return null;
  }
}
