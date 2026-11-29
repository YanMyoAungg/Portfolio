import type { Metadata } from "next";
import RetroButton from "@/components/ui/RetroButton";
import TechBadge from "@/components/ui/TechBadge";
import { resume } from "@/data/resume";
import { certificates } from "@/data/certificates";
import { pageAlternates } from '@/lib/site';

type CareerMilestone = {
  period: string;
  company: string;
  role: string;
  work: string;
  stack?: string[];
  gained: string;
};

const intro =
  "I’m a self-taught software developer driven by curiosity and the satisfaction of solving difficult problems.";

const opening = [
  "I’m a developer who likes understanding how things work, not just getting them to work. When I come across something unfamiliar, I tend to dig into it, experiment, and keep going until I understand what’s happening beneath the surface.",
  "I enjoy working across the stack and seeing how the pieces fit together, from shaping a database and building APIs to creating interfaces and getting applications into production. Lately, I’ve been spending more time exploring AI, particularly how it can be integrated into practical applications. But what interests me most is still the process of turning an idea or a real problem into something people can use.",
];

const badgeColors = ["coral", "blue", "yellow", "pink"] as const;

const careerMilestones: CareerMilestone[] = [
  {
    period: "2023 – 2024",
    company: "Host Myanmar",
    role: "Junior Developer",
    work: "I worked from database design through implementation on HR, invoicing, delivery-management, ERP, accounting, and LMS features. Most of the job was understanding how a process actually ran before turning it into software.",
    stack: ["PHP", "Laravel", "MySQL"],
    gained:
      "Software became a responsibility, not just a task. I learned to talk to customers, question requirements, and understand the problem before writing code.",
  },
  {
    period: "2024 – 2026",
    company: "G-Next",
    role: "React / Next.js Developer",
    work: "I moved into React and Next.js, with some NestJS and React Native work, on a hybrid e-commerce and social platform. I turned Figma flows into responsive interfaces, shipped production features, and refactored shared components as the product changed.",
    stack: ["React", "Next.js", "React Native", "NestJS", "TypeScript"],
    gained:
      "I learned that getting something to work is only half the job. I started caring about maintainable code, clearer boundaries, and explaining my thinking to colleagues from different cultures and professional backgrounds.",
  },
  {
    period: "2026",
    company: "PG Myanmar",
    role: "Frontend Developer",
    work: "I worked on HRMS and marketing products, integrating REST APIs and working closely with designers to get the interface right.",
    stack: ["React", "Next.js", "Zustand", "Redux Toolkit", "TanStack Query"],
    gained:
      "The work became less about code and more about people. I learned to listen, share my perspective without forcing it, and support teammates beyond the ticket. That changed how I measure a good engineer.",
  },
  {
    period: "Ongoing",
    company: "Freelance",
    role: "Independent",
    work: "I take on projects where I handle the planning, build, and delivery directly with the client.",
    gained:
      "Ownership. Without a team around me, I had to get comfortable with ambiguity, make decisions with incomplete information, and be accountable for the whole outcome.",
  },
];

const now = [
  "I’m focused on full-stack development, AI integrations, and improving how I build and deliver software. AI has also changed how I learn, helping me explore unfamiliar technologies and get hands-on much faster without skipping the fundamentals.",
  "My interest in AI goes beyond application-level integrations. I want to understand how it actually works under the hood, which led me to explore machine learning. I was selected for the University of Tokyo’s GCI program, where I’m now building that foundation.",
];

const howIWork = [
  "I like to understand the problem before jumping into solutions. I question assumptions, explore different approaches, and experiment before settling on a direction.",
  "I’m not afraid of unfamiliar technologies, but I don’t believe in adopting something just because it’s new or popular. I prefer understanding the trade-offs and choosing what actually makes sense for the problem.",
  "I value simplicity, maintainability, and thoughtful engineering. AI coding tools are now part of my workflow, helping me explore ideas and move faster, but I still believe the responsibility for decisions and the quality of the final result belongs to me.",
  "For me, good software isn’t just about getting something to work. It’s about understanding why it works and making sure it continues to work well.",
];

const facts = [
  { label: "Location", value: resume.location },
  { label: "Experience", value: "3+ years" },
  {
    label: "Focus",
    value: "Full-stack development, AI integrations, and CI/CD.",
  },
  {
    label: "Education",
    value: "NCC Education L4/L5 Computing",
  },
];

export const metadata: Metadata = {
  title: "About",
  description:
    "Yan Myo Aung is a self-taught full-stack developer in Yangon, Myanmar, interested in hard problems, AI integrations, and the whole product lifecycle.",
  alternates: pageAlternates("/about"),
};

export default function AboutPage() {
  return (
    <section className="page-enter section-container border-x-2 border-ink py-12 md:py-20">
      <div className="border-b-2 border-ink pb-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="font-display text-4xl leading-tight md:text-5xl">
              {resume.name}
            </h1>
            <p className="mt-2 font-body text-sm font-bold text-coral-dark">
              {resume.title}
            </p>
            <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-ink-light">
              {intro}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 md:shrink-0">
            <RetroButton variant="primary" size="md" href="/projects">
              View projects
            </RetroButton>
            <RetroButton variant="secondary" size="md" href="/resume">
              View resume
            </RetroButton>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 border-t-2 border-ink pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-display text-[10px] uppercase tracking-wider text-ink">
                {fact.label}
              </dt>
              <dd className="mt-1 font-body text-sm leading-relaxed text-ink-light">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-8">
        <h2 className="mb-3 font-display text-2xl">Who I am</h2>

        <div className="max-w-3xl space-y-3 font-body text-base leading-relaxed text-ink-light md:hyphens-auto md:text-justify">
          {opening.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-10 border-t-3 border-ink pt-6">
          <h2 className="mb-2 font-display text-2xl">How I got here</h2>

          {careerMilestones.map((milestone) => (
            <article
              key={`${milestone.company}-${milestone.period}`}
              className="grid gap-4 border-b-2 border-ink py-8 md:grid-cols-[160px_1fr] md:gap-8"
            >
              <div>
                <p className="font-display text-xl leading-tight text-ink">
                  {milestone.period}
                </p>
                <p className="mt-1 font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
                  {milestone.role}
                </p>
              </div>

              <div>
                <h3 className="font-display text-2xl">{milestone.company}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-ink-light md:hyphens-auto md:text-justify">
                  {milestone.work}
                </p>
                {milestone.stack && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {milestone.stack.map((tech, index) => (
                      <TechBadge
                        key={tech}
                        name={tech}
                        color={badgeColors[index % badgeColors.length]}
                        size="sm"
                      />
                    ))}
                  </div>
                )}
                <div className="mt-4 border-l-3 border-coral pl-3">
                  <p className="font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
                    What I gained
                  </p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-ink-light md:hyphens-auto md:text-justify">
                    {milestone.gained}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 border-t-3 border-ink pt-6">
          <h2 className="mb-2 font-display text-2xl">Certificates</h2>

          {certificates.map((certificate) => (
            <article
              key={certificate.name}
              className="grid gap-4 border-b-2 border-ink py-6 md:grid-cols-[160px_1fr] md:gap-8"
            >
              <div>
                <p className="font-display text-xl leading-tight text-ink">
                  {certificate.date}
                </p>
                <p className="mt-1 font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
                  {certificate.issuer}
                </p>
              </div>

              <div>
                <h3 className="font-display text-2xl">{certificate.name}</h3>
                <a
                  href={certificate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${certificate.name} credential`}
                  className="mt-3 inline-block font-body text-xs font-bold underline decoration-1 underline-offset-2 transition-colors hover:text-coral-dark"
                >
                  View credential →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 border-t-2 border-ink pt-8">
          <h2 className="mb-3 font-display text-2xl">Now</h2>
          <div className="max-w-3xl space-y-3 font-body text-base leading-relaxed text-ink-light md:hyphens-auto md:text-justify">
            {now.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t-2 border-ink pt-8">
          <h2 className="mb-3 font-display text-2xl">How I work</h2>
          <div className="max-w-3xl space-y-3 font-body text-base leading-relaxed text-ink-light md:hyphens-auto md:text-justify">
            {howIWork.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
