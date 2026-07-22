import RetroButton from "../ui/RetroButton";
import { GitHubIcon, LinkedInIcon, EmailIcon } from "../ui/Icons";
import { socialLinks, email } from "../../data/social";

export default function Contact() {
  return (
    <section id="contact" className="border-t-3 border-ink">
      <div className="section-container py-16 md:py-24 border-x-2 border-ink">
        <div className="reveal text-center max-w-2xl mx-auto">
          <span className="inline-block font-body font-bold text-xs uppercase tracking-widest text-ink-light mb-3 border-b-2 border-coral pb-1">
            Get in touch
          </span>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-3 text-balance">
            HAVE A PROJECT{" "}
            <span className="bg-retro-yellow px-2 border-2 border-ink inline-block">
              IN MIND?
            </span>
          </h2>

          <p className="font-display text-xl sm:text-2xl text-ink mb-4">
            LET&rsquo;S TALK.
          </p>

          <p className="font-body text-base text-ink-light mb-8 text-balance">
            Available for interesting projects, collaborations, and relevant
            opportunities.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <RetroButton variant="primary" size="lg" href={`mailto:${email}`}>
              Email Me →
            </RetroButton>
          </div>

          {/* Contact cards */}
          <div className="flex items-center justify-center gap-3">
            {socialLinks.map((link, i) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  flex items-center justify-center w-14 h-14
                  border-2 border-ink shadow-brutal-sm
                  hover:-translate-y-0.5 hover:shadow-brutal
                  active:translate-y-0.5 active:shadow-none
                  transition-all duration-150 ease-out
                  ${i === 0 ? "bg-retro-blue/25" : i === 1 ? "bg-retro-pink/25" : "bg-retro-yellow/30"}
                `.trim()}
                aria-label={link.icon === "email" ? "Email" : link.label}
              >
                <span className="text-ink">
                  {link.icon === "github" ? (
                    <GitHubIcon size={22} />
                  ) : link.icon === "linkedin" ? (
                    <LinkedInIcon size={22} />
                  ) : (
                    <EmailIcon size={22} />
                  )}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
