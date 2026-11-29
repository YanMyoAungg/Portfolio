import type { Metadata } from 'next';
import RetroButton from '@/components/ui/RetroButton';
import { resume } from '@/data/resume';
import { pageAlternates } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Resume for Yan Myo Aung, a full-stack developer with 3+ years of experience in React, Next.js, NestJS, PostgreSQL, and Laravel.',
  alternates: pageAlternates('/resume'),
};

const linkClass =
  'underline decoration-1 underline-offset-2 transition-colors hover:text-coral-dark';

function linkLabel(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');
}

export default function ResumePage() {
  return (
    <section className="page-enter print-container section-container border-x-2 border-ink py-12 md:py-16">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b-2 border-ink pb-6 md:flex-row md:items-end">
        <div>
          <p className="mb-2 font-body text-xs font-bold uppercase tracking-widest text-coral-dark print:text-ink">
            Resume
          </p>
          <h1 className="font-display text-4xl leading-tight md:text-6xl">
            {resume.name}
          </h1>
          <p className="mt-2 font-body text-lg font-bold text-ink">
            {resume.title}
          </p>
          <p className="mt-2 font-body text-sm text-ink-light">
            {resume.location}
            {' · '}
            <a href={`mailto:${resume.email}`} className={linkClass}>
              {resume.email}
            </a>
            {' · '}
            {resume.phone}
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 font-body text-sm text-ink-light">
            <a
              href={resume.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Portfolio
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={resume.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={resume.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              LinkedIn
            </a>
          </p>
        </div>

        <div className="print:hidden">
          <RetroButton
            variant="primary"
            size="md"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Resume
          </RetroButton>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="mb-3 font-display text-xl">Profile</h2>
        <p className="font-body text-base leading-relaxed text-ink-light">
          {resume.summary}
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-display text-xl">Technical Skills</h2>
        <dl className="space-y-2">
          {resume.skills.map((group) => (
            <div key={group.label} className="grid gap-1 sm:grid-cols-[140px_1fr]">
              <dt className="font-body text-sm font-bold text-ink">
                {group.label}
              </dt>
              <dd className="font-body text-sm leading-relaxed text-ink-light">
                {group.items.join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 font-display text-xl">Professional Experience</h2>
        <div className="space-y-6">
          {resume.experience.map((job) => (
            <article key={`${job.company}-${job.period}`}>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="font-display text-base">
                  {job.company} / {job.role}
                </h3>
                <span className="font-body text-xs font-bold text-ink-light">
                  {job.period}
                </span>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 font-body text-sm leading-relaxed text-ink-light">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-display text-xl">Featured Projects</h2>
        <div className="space-y-4">
          {resume.projects.map((project) => (
            <div key={project.name}>
              <h3 className="flex flex-wrap items-baseline gap-x-2 font-body text-sm font-bold text-ink">
                {project.name}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-normal ${linkClass}`}
                  >
                    {linkLabel(project.link)}
                  </a>
                )}
                {project.source && (
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-normal ${linkClass}`}
                  >
                    {linkLabel(project.source)}
                  </a>
                )}
              </h3>
              <p className="font-body text-sm leading-relaxed text-ink-light">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-display text-xl">Education</h2>
        <div className="space-y-4">
          {resume.education.map((education) => (
            <div key={education.institution}>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="font-body text-sm font-bold text-ink">
                  {education.institution}
                </h3>
                <span className="font-body text-xs font-bold text-ink-light">
                  {education.period}
                </span>
              </div>
              <p className="font-body text-sm text-ink-light">
                {education.program}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 font-display text-xl">Languages</h2>
        <p className="font-body text-sm text-ink-light">
          {resume.languages
            .map((language) => `${language.name} (${language.level})`)
            .join(' · ')}
        </p>
      </section>
    </section>
  );
}
