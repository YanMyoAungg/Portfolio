import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import RetroButton from '@/components/ui/RetroButton';
import RetroCard from '@/components/ui/RetroCard';
import { resume } from '@/data/resume';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Yan Myo Aung is a full-stack developer in Yangon, Myanmar, building production web applications with React, Next.js, NestJS, and PostgreSQL.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <section className="page-enter section-container border-x-2 border-ink py-12 md:py-16">
      <PageHeader
        label="About"
        title="Who I am"
        intro="A full-stack developer who likes clear architecture, typed boundaries, and interfaces that make complex workflows feel simple."
      />

      <div className="grid items-start gap-8 md:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          <div>
            <h2 className="mb-3 font-display text-2xl">The path here</h2>
            <div className="space-y-3 font-body text-base leading-relaxed text-ink-light">
              <p>
                I started in PHP and Laravel, building HR, invoicing, and
                delivery-management modules. That work taught me how much of
                software is really about understanding a workflow before
                choosing a framework.
              </p>
              <p>
                I moved into React and Next.js at G-Next, where I worked across a
                social-commerce product and built NestJS APIs alongside the
                frontend. Since then I have focused on full-stack product work:
                schema design, API contracts, state management, and the UI that
                ties it together.
              </p>
            </div>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">Currently</h2>
            <p className="font-body text-base leading-relaxed text-ink-light">
              I am building AI-integrated tools with RAG and MCP, and studying
              machine learning through the University of Tokyo&rsquo;s GCI
              program. I am open to full-stack roles where I can own a product
              slice end to end.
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
              Full-stack TypeScript, multi-tenant systems, and AI-integrated
              tools.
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
