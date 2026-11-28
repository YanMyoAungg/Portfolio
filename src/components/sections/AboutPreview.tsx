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
              <p className="font-body text-base leading-relaxed text-ink-light md:text-lg">
                I started with PHP and Laravel, moved into React and Next.js,
                and now build full-stack products with NestJS and PostgreSQL. I
                care about clear architecture, type safety, and interfaces that
                make complex workflows feel simple.
              </p>
            </RetroCard>

            <div className="space-y-4">
              <RetroCard accent="blue" hover={false}>
                <p className="font-body text-sm leading-relaxed text-ink-light">
                  Currently exploring RAG, MCP, and AI-assisted development, and
                  studying machine learning through the University of Tokyo&rsquo;s
                  GCI program.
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
