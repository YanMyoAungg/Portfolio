import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import RetroButton from "@/components/ui/RetroButton";
import RetroCard from "@/components/ui/RetroCard";
import { resume } from "@/data/resume";

type CareerMilestone = {
  period: string;
  company: string;
  role: string;
  work: string;
  stack?: string;
  gained: string;
  accent: "coral" | "blue" | "yellow" | "pink";
};

const milestoneAccent = {
  coral: { border: "border-l-coral", bg: "bg-coral/10" },
  blue: { border: "border-l-retro-blue", bg: "bg-retro-blue/20" },
  yellow: { border: "border-l-retro-yellow", bg: "bg-retro-yellow/30" },
  pink: { border: "border-l-retro-pink", bg: "bg-retro-pink/20" },
};

const careerMilestones: CareerMilestone[] = [
  {
    period: "2023 – 2024",
    company: "Host Myanmar",
    role: "Junior Developer",
    work: "I worked from database design through implementation on HR, invoicing, delivery-management, ERP, accounting, and LMS features. Most of the job was understanding how a process actually ran before turning it into software.",
    stack: "PHP, Laravel, MySQL",
    gained:
      "Software became a responsibility, not just a task. I learned to talk to customers, question requirements, and understand the problem before writing code.",
    accent: "coral",
  },
  {
    period: "2024 – 2026",
    company: "G-Next",
    role: "React / Next.js Developer",
    work: "I moved into React and Next.js, with some NestJS on the backend, on a hybrid e-commerce and social platform. I turned Figma flows into responsive interfaces, shipped production features, and refactored shared components as the product changed.",
    stack: "React, Next.js, NestJS, TypeScript",
    gained:
      "I learned that getting something to work is only half the job. I started caring about maintainable code, clearer boundaries, and explaining my thinking to colleagues from different cultures and professional backgrounds.",
    accent: "blue",
  },
  {
    period: "2026",
    company: "PG Myanmar",
    role: "Frontend Developer",
    work: "I worked on HRMS and marketing products, integrating REST APIs and working closely with designers to get the interface right.",
    stack: "React, Next.js, Zustand, Redux Toolkit, TanStack Query",
    gained:
      "The work became less about code and more about people. I learned to listen, share my perspective without forcing it, and support teammates beyond the ticket. That changed how I measure a good engineer.",
    accent: "yellow",
  },
  {
    period: "Ongoing",
    company: "Freelance",
    role: "Independent",
    work: "I take on projects where I handle the planning, build, and delivery directly with the client.",
    gained:
      "Ownership. Without a team around me, I had to get comfortable with ambiguity, make decisions with incomplete information, and be accountable for the whole outcome.",
    accent: "pink",
  },
];

export const metadata: Metadata = {
  title: "About",
  description:
    "Yan Myo Aung is a self-taught full-stack developer in Yangon, Myanmar, interested in hard problems, AI integrations, and the whole product lifecycle.",
  alternates: { canonical: "/about" },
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
            <div className="space-y-6">
              {careerMilestones.map((milestone) => {
                const accent = milestoneAccent[milestone.accent];

                return (
                  <article
                    key={`${milestone.company}-${milestone.period}`}
                    className={`border-y-2 border-r-2 border-l-4 border-y-ink border-r-ink bg-white p-5 shadow-brutal-sm ${accent.border}`}
                  >
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="border-2 border-ink bg-cream px-2 py-0.5 font-body text-[10px] font-bold uppercase tracking-wide text-ink">
                        {milestone.period}
                      </span>
                      <span className="font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
                        {milestone.role}
                      </span>
                    </div>

                    <h3 className="font-display text-xl leading-tight text-ink">
                      {milestone.company}
                    </h3>

                    <div className="mt-3">
                      <p className="font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
                        The work
                      </p>
                      <p className="mt-1 font-body text-sm leading-relaxed text-ink-light">
                        {milestone.work}
                      </p>
                    </div>

                    {milestone.stack && (
                      <p className="mt-2 font-body text-xs leading-relaxed text-ink-light">
                        <span className="font-bold text-ink">Stack:</span>{" "}
                        {milestone.stack}
                      </p>
                    )}

                    <div
                      className={`mt-4 border-l-4 p-3 ${accent.border} ${accent.bg}`}
                    >
                      <p className="font-display text-[10px] uppercase tracking-wider text-ink">
                        What I gained
                      </p>
                      <p className="mt-1 font-body text-sm leading-relaxed text-ink-light">
                        {milestone.gained}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">Now</h2>
            <div className="space-y-3 font-body text-base leading-relaxed text-ink-light">
              <p>
                I&rsquo;m focused on full-stack development, AI integrations,
                and improving how I build and deliver software. AI has also
                changed how I learn, helping me explore unfamiliar technologies
                and get hands-on much faster without skipping the fundamentals.
              </p>
              <p>
                My interest in AI goes beyond application-level integrations. I
                want to understand how it actually works under the hood, which
                led me to explore machine learning. I was selected for the
                University of Tokyo&rsquo;s GCI program, where I&rsquo;m now
                building that foundation.
              </p>
            </div>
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
                don&rsquo;t believe in adopting something just because
                it&rsquo;s new or popular. I prefer understanding the trade-offs
                and choosing what actually makes sense for the problem.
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
