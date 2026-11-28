import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import RetroButton from '@/components/ui/RetroButton';
import RetroCard from '@/components/ui/RetroCard';
import { resume } from '@/data/resume';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Yan Myo Aung is a self-taught full-stack developer in Yangon, Myanmar, interested in hard problems, AI integrations, and the whole product lifecycle.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <section className="page-enter section-container border-x-2 border-ink py-12 md:py-16">
      <PageHeader
        label="About"
        title="Who I am"
        intro="A self-taught developer who learns by building and likes the part where the problem is still messy."
      />

      <div className="mb-8 max-w-3xl space-y-3 font-body text-base leading-relaxed text-ink-light">
        <p>
          I learn by building, usually by picking something I don&rsquo;t fully
          understand and staying with it until it makes sense. The best part is
          that moment when a problem that made no sense finally clicks. I get
          bored when the work becomes predictable, so I keep looking for
          problems that push me to learn something new.
        </p>
        <p>
          AI is what I&rsquo;m exploring most right now, but it isn&rsquo;t the
          whole story. I&rsquo;m interested in how a product moves from a
          business problem to a data model, an API, an interface, and the
          deployment and maintenance that follow. I like being involved in the
          whole thing, not just one slice.
        </p>
      </div>

      <div className="grid items-start gap-8 md:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          <div>
            <h2 className="mb-3 font-display text-2xl">How I got here</h2>
            <div className="space-y-3 font-body text-base leading-relaxed text-ink-light">
              <p>
                Host Myanmar was my first proper job, and it changed what I
                thought the work was. I started as a junior developer working
                from database design through implementation on HR, invoicing,
                delivery-management, ERP, accounting, and LMS features with PHP
                and Laravel. But the bigger lesson was that software is a
                responsibility, not just a task. I had to talk to customers,
                understand how their work actually ran, and translate what they
                described into something the system could do. I stopped treating
                requirements as a list of features and started treating them as
                problems to understand first.
              </p>
              <p>
                G-Next is where I learned that getting something to work is only
                half the job. I moved into React and Next.js, with some NestJS
                on the backend, on a hybrid e-commerce and social platform. I
                turned Figma flows into responsive interfaces, shipped
                production features, and refactored shared components as the
                product changed. That was when I started caring about smaller
                components, clearer boundaries, and leaving things easier for
                the next person. I also worked with colleagues from different
                cultures and professional backgrounds, which forced me to
                explain my thinking more clearly and listen when someone saw the
                problem differently. It made me more deliberate about both the
                code I wrote and the way I communicated it.
              </p>
              <p>
                PG Myanmar is where the work became less about code and more
                about people. I worked on HRMS and marketing products with
                React, Next.js, Zustand, Redux Toolkit, and TanStack Query,
                integrating REST APIs and working closely with designers. The
                technical work was only part of the job. The bigger shift was in
                how I worked with people. I learned to listen more, ask
                colleagues what was actually slowing them down, and share my
                perspective without making it the only perspective. I also tried
                to support the team beyond the ticket, professionally and
                personally. That period changed how I measure a good engineer.
                It isn&rsquo;t just the code someone ships. It&rsquo;s how they
                work with the people around them.
              </p>
              <p>
                Freelance work taught me what ownership actually feels like.
                Those projects usually mean handling the planning, the build,
                and the delivery directly with the client. Without a team around
                me, I had to get comfortable with ambiguity and make decisions
                with incomplete information. It made me more accountable for the
                whole outcome, not just my part of it.
              </p>
            </div>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">Now</h2>
            <p className="font-body text-base leading-relaxed text-ink-light">
              These days I focus on full-stack delivery, AI integrations, and
              CI/CD. I&rsquo;m also studying machine learning through the
              University of Tokyo&rsquo;s GCI program. I&rsquo;m still early in
              that part of the journey, but I like having something new to
              struggle with.
            </p>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">How I work</h2>
            <div className="space-y-3 font-body text-base leading-relaxed text-ink-light">
              <p>
                I like to understand the problem before jumping into solutions.
                I question assumptions, explore different approaches, and
                experiment before settling on a direction.
              </p>
              <p>
                I&rsquo;m not afraid of unfamiliar technologies, but I
                don&rsquo;t believe in adopting something just because it&rsquo;s
                new or popular. I prefer understanding the trade-offs and
                choosing what actually makes sense for the problem.
              </p>
              <p>
                I value simplicity, maintainability, and thoughtful engineering.
                AI coding tools are now part of my workflow, helping me explore
                ideas and move faster, but I still believe the responsibility
                for decisions and the quality of the final result belongs to me.
              </p>
              <p>
                For me, good software isn&rsquo;t just about getting something
                to work. It&rsquo;s about understanding why it works and making
                sure it continues to work well.
              </p>
            </div>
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
