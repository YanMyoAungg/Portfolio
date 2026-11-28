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
                I started at Host Myanmar as a junior developer, working from
                database design through implementation. I built HR, invoicing,
                delivery-management, ERP, accounting, and LMS features with PHP
                and Laravel. That work taught me how much of software is really
                about understanding a workflow before choosing a framework.
              </p>
              <p>
                At G-Next, I moved into React and Next.js while supporting
                NestJS backend work on a hybrid e-commerce and social platform.
                I shipped production features, translated Figma flows into
                responsive interfaces, and refactored shared components as the
                product grew.
              </p>
              <p>
                At PG Myanmar, I worked on HRMS and marketing products with
                React, Next.js, Zustand, Redux Toolkit, and TanStack Query. I
                integrated REST APIs and shipped responsive interfaces alongside
                designers.
              </p>
              <p>
                Outside full-time roles, I&rsquo;ve also taken on freelance
                projects. That work meant handling the planning, build, and
                delivery directly with the client.
              </p>
              <p>
                I care about the whole slice: the data model, the API boundary,
                and the interface that ties it together.
              </p>
            </div>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">Currently</h2>
            <p className="font-body text-base leading-relaxed text-ink-light">
              I focus on full-stack delivery, AI integrations, and CI/CD. I care
              about clean architecture, context engineering, and building agent
              workflows that keep a codebase maintainable as it grows. I&rsquo;m
              also studying machine learning through the University of
              Tokyo&rsquo;s GCI program.
            </p>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">How I work</h2>
            <ol className="list-decimal space-y-2 pl-5 font-body text-base leading-relaxed text-ink-light">
              <li>
                Discuss the problem with an agent, challenge assumptions, and
                write the plan.
              </li>
              <li>
                Choose the stack and document the architecture, decisions, and
                conventions.
              </li>
              <li>
                Design the project structure, database schema, and migration
                system.
              </li>
              <li>
                Set coding standards, agent rules, and context management.
              </li>
              <li>
                Build the agent workflow: tool boundaries, review loops, and
                task handoffs.
              </li>
              <li>Add CI/CD and deployment from the start.</li>
            </ol>
            <p className="mt-3 font-body text-base leading-relaxed text-ink-light">
              The goal is a codebase that another person, or another agent, can
              pick up without guessing.
            </p>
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
            <p className="mt-1 font-display text-lg">3+ years</p>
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
