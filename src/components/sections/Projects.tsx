import SectionHeading from "../ui/SectionHeading";
import RetroCard from "../ui/RetroCard";
import RetroButton from "../ui/RetroButton";
import TechBadge from "../ui/TechBadge";
import { projects } from "../../data/projects";
import type { Project } from "../../data/projects";

function TechList({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {project.technologies.map((tech) => (
        <TechBadge
          key={tech.name}
          name={tech.name}
          color={tech.color}
          size="sm"
        />
      ))}
    </div>
  );
}

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      {project.githubUrl && (
        <RetroButton
          variant="outline"
          size="sm"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub →
        </RetroButton>
      )}
      {project.liveUrl && (
        <RetroButton
          variant="primary"
          size="sm"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Live Demo →
        </RetroButton>
      )}
    </div>
  );
}

export default function Projects() {
  const featuredProjects = projects.filter((project) => project.isFeatured);
  const [leadProject, ...secondaryProjects] = featuredProjects;

  return (
    <section id="projects" className="border-t-3 border-ink">
      <div className="section-container py-16 md:py-24 border-x-2 border-ink">
        <div className="reveal">
          <SectionHeading
            label="Projects"
            title="Featured work"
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
                      {leadProject.name}
                    </h3>
                    <span className="border border-ink bg-coral px-2 py-0.5 font-body text-[10px] font-bold uppercase text-white">
                      Featured
                    </span>
                  </div>

                  <p className="mb-1 font-body text-xs font-bold uppercase tracking-wide text-ink-light">
                    {leadProject.type} · {leadProject.role}
                  </p>

                  <p className="mb-3 font-body text-sm leading-relaxed text-ink-light">
                    {leadProject.description}
                  </p>

                  <div className="mb-4">
                    <TechList project={leadProject} />
                  </div>

                  <ProjectActions project={leadProject} />
                </div>

                {leadProject.image && (
                  <div className="overflow-hidden border-3 border-ink shadow-brutal">
                    <img
                      src={leadProject.image.src}
                      alt={leadProject.image.alt}
                      width={leadProject.image.width}
                      height={leadProject.image.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </RetroCard>
          )}

          <div className="grid gap-6 md:grid-cols-3">
            {secondaryProjects.map((project, i) => (
              <div
                key={project.id}
                className="reveal"
                style={{ transitionDelay: `${(i + 1) * 100}ms` }}
              >
                <RetroCard accent={project.accent} className="h-full">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="border border-ink bg-white px-2 py-0.5 font-display text-[10px] text-ink">
                      {project.number}
                    </span>
                    <span className="font-body text-[10px] font-bold uppercase tracking-wide text-ink-light">
                      {project.type}
                    </span>
                  </div>

                  <h3 className="mb-2 font-display text-base text-ink">
                    {project.name}
                  </h3>

                  <p className="mb-3 font-body text-sm leading-relaxed text-ink-light">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <TechList project={project} />
                  </div>

                  <ProjectActions project={project} />
                </RetroCard>
              </div>
            ))}
          </div>

          {/* Project archive */}
          <div className="reveal mt-8 text-center">
            <RetroCard accent="pink" hover={true} className="inline-block">
              <p className="font-body text-sm text-ink-light mb-3">
                Browse all projects, experiments, and developer tools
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
