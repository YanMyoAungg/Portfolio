import Link from 'next/link';
import RetroButton from '@/components/ui/RetroButton';
import RetroCard from '@/components/ui/RetroCard';
import SectionHeading from '@/components/ui/SectionHeading';
import TechBadge from '@/components/ui/TechBadge';
import ProjectCover from '@/components/ui/ProjectCover';
import { getFeaturedProjects } from '@/lib/projects';

const techColor = (index: number) =>
  (['blue', 'yellow', 'pink', 'coral'] as const)[index % 4];

export default function FeaturedProjects() {
  const [leadProject, ...secondaryProjects] = getFeaturedProjects();

  return (
    <section id="projects" className="border-t-3 border-ink">
      <div className="section-container border-x-2 border-ink py-16 md:py-24">
        <div className="reveal">
          <SectionHeading
            label="Projects"
            title="Featured Projects"
            accent="coral"
          />

          {leadProject && (
            <RetroCard accent="yellow" className="mb-6">
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="border border-ink bg-white px-2 py-0.5 font-display text-[10px] text-ink">
                      {leadProject.number}
                    </span>
                    <h3 className="font-display text-lg text-ink md:text-xl">
                      <Link href={`/projects/${leadProject.slug}`}>
                        {leadProject.title}
                      </Link>
                    </h3>
                    <span className="border border-ink bg-coral px-2 py-0.5 font-body text-[10px] font-bold uppercase text-ink">
                      Featured
                    </span>
                  </div>

                  <p className="mb-1 font-body text-xs font-bold uppercase tracking-wide text-ink-light">
                    {leadProject.type} · {leadProject.role}
                  </p>

                  <p className="mb-3 font-body text-sm leading-relaxed text-ink-light">
                    {leadProject.summary}
                  </p>

                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {leadProject.tech.map((tech, index) => (
                      <TechBadge
                        key={tech}
                        name={tech}
                        color={techColor(index)}
                        size="sm"
                      />
                    ))}
                  </div>

                  <RetroButton
                    variant="primary"
                    size="sm"
                    href={`/projects/${leadProject.slug}`}
                  >
                    View project →
                  </RetroButton>
                </div>

                <ProjectCover project={leadProject} priority />
              </div>
            </RetroCard>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            {secondaryProjects.map((project) => (
              <RetroCard
                key={project.slug}
                accent={project.accent}
                className="flex h-full flex-col"
              >
                <div className="mb-4">
                  <ProjectCover project={project} compact />
                </div>

                <h3 className="mb-2 font-display text-base text-ink">
                  <Link href={`/projects/${project.slug}`}>
                    {project.title}
                  </Link>
                </h3>

                <p className="mb-3 font-body text-sm leading-relaxed text-ink-light">
                  {project.summary}
                </p>

                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 3).map((tech, index) => (
                    <TechBadge
                      key={tech}
                      name={tech}
                      color={techColor(index)}
                      size="sm"
                    />
                  ))}
                </div>

                <div className="mt-auto">
                  <RetroButton
                    variant="outline"
                    size="sm"
                    href={`/projects/${project.slug}`}
                  >
                    View project →
                  </RetroButton>
                </div>
              </RetroCard>
            ))}
          </div>

          <div className="reveal mt-8 text-center">
            <RetroCard accent="pink" className="inline-block">
              <p className="mb-3 font-body text-sm text-ink-light">
                Browse the full project archive
              </p>
              <RetroButton variant="secondary" size="md" href="/projects">
                View all projects →
              </RetroButton>
            </RetroCard>
          </div>
        </div>
      </div>
    </section>
  );
}
