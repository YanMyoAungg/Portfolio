import RetroButton from '@/components/ui/RetroButton';
import SocialLinks from '@/components/ui/SocialLinks';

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
            Based in Yangon, Myanmar, remote-friendly.
          </p>

          <div className="mb-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <RetroButton
              variant="primary"
              size="lg"
              href="mailto:yanmyoaung.dev@gmail.com"
            >
              Email me →
            </RetroButton>
            <RetroButton
              variant="secondary"
              size="lg"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download resume
            </RetroButton>
          </div>

          <SocialLinks className="justify-center" />
        </div>
      </div>
    </section>
  );
}
