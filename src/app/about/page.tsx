import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import RetroButton from '@/components/ui/RetroButton';
import RetroCard from '@/components/ui/RetroCard';
import { resume } from '@/data/resume';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Yan Myo Aung is a full-stack developer in Yangon, Myanmar, building production web applications, AI integrations, and CI/CD workflows.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <section className="page-enter section-container border-x-2 border-ink py-12 md:py-16">
      <PageHeader
        label="About"
        title="Who I am"
        intro="I’m a self-taught software developer driven by curiosity and the satisfaction of solving difficult problems."
      />

      <div className="mb-8 max-w-3xl space-y-3 font-body text-base leading-relaxed text-ink-light">
        <h2 className="font-display text-2xl text-ink">Why I build</h2>
        <p>
          I love exploring unfamiliar technologies, diving into things I
          don&rsquo;t fully understand, and figuring out how to make them work.
          Whether it&rsquo;s building software, tackling a complex engineering
          challenge, or experimenting with AI, I&rsquo;m always looking for
          something new to learn and something challenging to solve.
        </p>
        <p>
          For me, the best part isn&rsquo;t just getting things done. It&rsquo;s
          getting stuck, figuring it out, and discovering what I&rsquo;m capable
          of along the way.
        </p>
      </div>

      <div className="grid items-start gap-8 md:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          <div>
            <h2 className="mb-3 font-display text-2xl">The path here</h2>
            <div className="space-y-3 font-body text-base leading-relaxed text-ink-light">
              <p>
                I started as a junior developer at Host Myanmar, building HR,
                invoicing, and delivery-management modules with PHP and Laravel.
                That work taught me how much of software is really about
                understanding a workflow before choosing a framework.
              </p>
              <p>
                Since then I&rsquo;ve worked across the stack at G-Next and PG
                Myanmar, shipping full-stack products and learning how the
                pieces fit together. I care about the whole slice: the data
                model, the API boundary, and the interface that ties it
                together.
              </p>
            </div>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">Currently</h2>
            <p className="font-body text-base leading-relaxed text-ink-light">
              I focus on full-stack delivery, AI integrations, and CI/CD. I care
              about clean architecture, clear context, and setting up agent
              rules and workflows that keep a codebase maintainable as it grows.
              I&rsquo;m also studying machine learning through the University of
              Tokyo&rsquo;s GCI program.
            </p>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">How I work</h2>
            <ul className="list-disc space-y-2 pl-5 font-body text-base leading-relaxed text-ink-light">
              <li>
                Start with the data model and the failure cases, then build the
                interface around them.
              </li>
              <li>
                Keep boundaries explicit: typed API contracts, validated input,
                and tenant or role checks in one place.
              </li>
              <li>
                Prefer the simplest implementation that the team can still
                understand six months later.
              </li>
              <li>
                Set up agent rules, context, and workflows so the codebase stays
                understandable as it grows.
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            <RetroButton variant="primary" size="md" href="/projects">
              View projects
            </RetroButton>
            <RetroButton variant="secondary" size="md" href="/resume">
              View resume
            </RetroButton>
          </div>
        </div>

        <aside className="space-y-4">
          <RetroCard accent="yellow" hover={false}>
            <p className="font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
              Based in
            </p>
            <p className="mt-1 font-display text-lg">{resume.location}</p>
          </RetroCard>

          <RetroCard accent="blue" hover={false}>
            <p className="font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
              Experience
            </p>
            <p className="mt-1 font-display text-lg">3 years</p>
            <p className="mt-1 font-body text-sm text-ink-light">
              Frontend, backend, and full-stack product work.
            </p>
          </RetroCard>

          <RetroCard accent="pink" hover={false}>
            <p className="font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
              Focus
            </p>
            <p className="mt-1 font-body text-sm leading-relaxed text-ink-light">
              Full-stack delivery, AI integrations, and CI/CD.
            </p>
          </RetroCard>

          <RetroCard accent="white" hover={false}>
            <p className="font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
              Education
            </p>
            <p className="mt-1 font-body text-sm leading-relaxed text-ink-light">
              NCC Education L4/L5 Computing (University of Greenwich)
            </p>
          </RetroCard>
        </aside>
      </div>
    </section>
  );
}
