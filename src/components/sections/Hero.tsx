import { Compass, Puzzle } from "lucide-react";
import RetroButton from "@/components/ui/RetroButton";
import { EmailIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { socialLinks } from "@/lib/site";

function SocialIcon({ label }: { label: string }) {
  switch (label) {
    case "GitHub":
      return <GitHubIcon size={18} />;
    case "LinkedIn":
      return <LinkedInIcon size={18} />;
    case "Email":
      return <EmailIcon size={18} />;
    default:
      return null;
  }
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="section-container border-x-2 border-ink py-16 md:py-24 lg:py-32"
    >
      <div className="reveal grid items-start gap-8 lg:grid-cols-[1fr_240px] lg:gap-12">
        <div>
          <span className="mb-4 inline-block border-b-2 border-coral-dark pb-1 font-body text-xs font-bold uppercase tracking-widest text-ink-light">
            Hello, I&rsquo;m
          </span>

          <h1 className="mb-4 font-display text-4xl leading-[1.1] text-balance sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="mb-1 inline-block border-2 border-ink bg-retro-yellow px-2 py-0">
              YAN MYO
            </span>
            <br />
            <span className="inline-block border-2 border-ink bg-retro-pink px-2 py-0">
              AUNG
            </span>
          </h1>

          <p className="mb-4 font-display text-xl text-ink sm:text-2xl md:text-3xl">
            FULL STACK DEVELOPER
          </p>

          <p className="mb-8 max-w-xl font-body text-base leading-relaxed text-ink-light text-balance md:text-lg">
            I&rsquo;m a self-taught software developer driven by curiosity and
            the satisfaction of solving difficult problems.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <RetroButton variant="primary" size="lg" href="/projects">
              VIEW MY WORK
            </RetroButton>
            <RetroButton variant="secondary" size="lg" href="/resume.pdf">
              DOWNLOAD RESUME
            </RetroButton>

            <div className="ml-2 flex items-center gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={
                    link.href.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel={
                    link.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="flex h-11 w-11 items-center justify-center border-2 border-ink bg-white transition-colors hover:bg-cream-dark"
                  aria-label={link.label}
                  title={link.label}
                >
                  <SocialIcon label={link.label} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden flex-col gap-3 pt-6 lg:flex">
          <div className="border-2 border-ink bg-coral/10 p-4 shadow-brutal-sm">
            <div className="mb-1 font-display text-3xl leading-none text-coral-dark">
              3+
            </div>
            <div className="font-body text-[10px] font-bold uppercase leading-tight tracking-wide text-ink-light">
              Years of Experience
            </div>
          </div>
          <div className="border-2 border-ink bg-retro-yellow/30 p-4 shadow-brutal-sm">
            <div className="mb-1 text-ink">
              <Puzzle size={22} strokeWidth={2.5} aria-hidden="true" />
            </div>
            <div className="font-display text-sm leading-tight text-ink">
              Problem Solver
            </div>
            <div className="mt-1 font-body text-[10px] font-bold uppercase leading-tight tracking-wide text-ink-light">
              Hooked on solving problems
            </div>
          </div>
          <div className="border-2 border-ink bg-retro-blue/20 p-4 shadow-brutal-sm">
            <div className="mb-1 text-ink">
              <Compass size={22} strokeWidth={2.5} aria-hidden="true" />
            </div>
            <div className="font-display text-sm leading-tight text-ink">
              Always Exploring
            </div>
            <div className="mt-1 font-body text-[10px] font-bold uppercase leading-tight tracking-wide text-ink-light">
              New tech &amp; ideas
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
