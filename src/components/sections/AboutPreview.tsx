import RetroButton from '@/components/ui/RetroButton';
import RetroCard from '@/components/ui/RetroCard';
import SectionHeading from '@/components/ui/SectionHeading';

export default function AboutPreview() {
  return (
    <section id="about" className="border-t-3 border-ink">
      <div className="section-container border-x-2 border-ink py-16 md:py-24">
        <div className="reveal">
          <SectionHeading label="About me" title="Who I am" accent="pink" />

          <div className="grid items-start gap-6 md:grid-cols-[1.6fr_1fr]">
            <RetroCard accent="white" hover={false}>
              <div className="space-y-3 font-body text-base leading-relaxed text-ink-light md:text-lg">
                <p>
                  I love exploring unfamiliar technologies, diving into things I
                  don&rsquo;t fully understand, and figuring out how to make them
                  work. Whether it&rsquo;s building software, tackling a complex
                  engineering challenge, or experimenting with AI, I&rsquo;m
                  always looking for something new to learn and something
                  challenging to solve.
                </p>
                <p>
                  For me, the best part isn&rsquo;t just getting things done.
                  It&rsquo;s getting stuck, figuring it out, and discovering what
                  I&rsquo;m capable of along the way.
                </p>
              </div>
            </RetroCard>

            <div className="space-y-4">
              <RetroCard accent="blue" hover={false}>
                <p className="font-body text-sm leading-relaxed text-ink-light">
                  These days I focus on full-stack delivery, AI integrations,
                  and CI/CD. I care about clean architecture, context
                  engineering, and agentic workflows that keep a codebase
                  maintainable as it grows.
                </p>
              </RetroCard>

              <div className="flex flex-wrap gap-3">
                <RetroButton variant="outline" size="sm" href="/about">
                  More about me
                </RetroButton>
                <RetroButton
                  variant="secondary"
                  size="sm"
                  href="/#experience"
                >
                  Experience
                </RetroButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
