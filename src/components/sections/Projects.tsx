import SectionHeading from "../ui/SectionHeading";
import RetroCard from "../ui/RetroCard";
import RetroButton from "../ui/RetroButton";
import TechBadge from "../ui/TechBadge";
import { projects, githubUrl } from "../../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="border-t-3 border-ink">
      <div className="section-container py-16 md:py-24 border-x-2 border-ink">
        <div className="reveal">
          <SectionHeading
            label="Projects"
            title="Featured work"
            accent="coral"
          />

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <div
                key={project.id}
                className={`reveal ${project.featured ? "md:col-span-2" : ""}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <RetroCard accent={project.featured ? "yellow" : "white"}>
                  <div
                    className={`grid ${project.featured ? "lg:grid-cols-[1.5fr_1fr]" : ""} gap-4`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <h3 className="font-display text-lg text-ink">
                          {project.name}
                        </h3>
                        {project.featured && (
                          <span className="font-body text-[10px] font-bold uppercase bg-coral text-white px-2 py-0.5 border border-ink">
                            Featured
                          </span>
                        )}
                      </div>

                      <p className="font-body text-sm text-ink-light mb-3 leading-relaxed">
                        {project.description}
                      </p>

                      {project.story && (
                        <div className="border-l-3 border-retro-blue pl-3 mb-3">
                          <p className="font-body text-xs text-ink-light italic leading-relaxed">
                            {project.story}
                          </p>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.technologies.map((tech) => (
                          <TechBadge
                            key={tech.name}
                            name={tech.name}
                            color={tech.color}
                            size="sm"
                          />
                        ))}
                      </div>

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
                    </div>

                    {/* Project screenshot */}
                    {project.featured && (
                      <div className="hidden lg:block border-3 border-ink shadow-brutal overflow-hidden min-h-[180px]">
                        <img
                          src="/journey-edu-lms-preview.png"
                          alt="Journey LMS preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </RetroCard>
              </div>
            ))}
          </div>

          {/* More on GitHub */}
          <div className="reveal mt-8 text-center">
            <RetroCard accent="pink" hover={true} className="inline-block">
              <p className="font-body text-sm text-ink-light mb-3">
                Explore more projects and experiments on GitHub
              </p>
              <RetroButton variant="secondary" size="md" href={githubUrl} target="_blank" rel="noopener noreferrer">
                Visit GitHub →
              </RetroButton>
            </RetroCard>
          </div>
        </div>
      </div>
    </section>
  );
}
