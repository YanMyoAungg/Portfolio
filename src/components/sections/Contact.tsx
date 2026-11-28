import RetroButton from '@/components/ui/RetroButton';
import { EmailIcon, GitHubIcon, LinkedInIcon } from '@/components/ui/Icons';
import { socialLinks } from '@/lib/site';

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

export default function Contact() {
  return (
    <section id="contact" className="border-t-3 border-ink">
      <div className="section-container border-x-2 border-ink py-16 md:py-24">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="mb-3 inline-block border-b-2 border-coral-dark pb-1 font-body text-xs font-bold uppercase tracking-widest text-ink-light">
            Get in touch
          </span>

          <h2 className="mb-3 font-display text-3xl leading-tight text-balance sm:text-4xl md:text-5xl">
            HAVE A PROJECT{' '}
            <span className="inline-block border-2 border-ink bg-retro-yellow px-2">
              IN MIND?
            </span>
          </h2>

          <p className="mb-4 font-display text-xl text-ink sm:text-2xl">
            LET&rsquo;S TALK.
          </p>

          <p className="mb-8 font-body text-base leading-relaxed text-ink-light text-balance">
            Open to full-time full-stack roles and select freelance projects.
            Based in Yangon, Myanmar (UTC+6:30), remote-friendly.
          </p>

          <div className="mb-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <RetroButton
              variant="primary"
              size="lg"
              href="mailto:yanmyoaung.dev@gmail.com"
            >
              Email me →
            </RetroButton>
            <RetroButton variant="secondary" size="lg" href="/resume.pdf">
              Download resume
            </RetroButton>
          </div>

          <div className="flex items-center justify-center gap-3">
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
                  flex h-14 w-14 items-center justify-center
                  border-2 border-ink shadow-brutal-sm
                  transition-[transform,box-shadow] duration-150 ease-out
                  hover:-translate-y-0.5 hover:shadow-brutal
                  active:translate-y-0.5 active:shadow-none
                  ${
                    index === 0
                      ? 'bg-retro-blue/25'
                      : index === 1
                        ? 'bg-retro-pink/25'
                        : 'bg-retro-yellow/30'
                  }
                `.trim()}
                aria-label={link.label}
              >
                <span className="text-ink">
                  <SocialIcon label={link.label} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
