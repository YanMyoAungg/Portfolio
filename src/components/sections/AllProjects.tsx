import Header from '../layout/Header';
import Footer from '../layout/Footer';
import TechBadge from '../ui/TechBadge';
import RetroButton from '../ui/RetroButton';
import { projects } from '../../data/projects';

const accentClasses = {
  coral: 'bg-coral text-white',
  blue: 'bg-retro-blue text-ink',
  yellow: 'bg-retro-yellow text-ink',
  pink: 'bg-retro-pink text-ink',
};

export default function AllProjects() {
  return (
    <div className="paper-texture min-h-screen">
      <Header />
      <main>
        <section className="section-container border-x-2 border-ink py-12 md:py-16">
          <div className="reveal visible mb-10 border-b-2 border-ink pb-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-coral">Selected work</p>
            <h1 className="max-w-3xl font-display text-4xl leading-tight md:text-6xl">Projects</h1>
            <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ink-light">
              Production systems, developer tools, and independent experiments.
            </p>
          </div>

          <div className="space-y-8 md:space-y-10">
            {projects.map((project) => (
              <article
                key={project.id}
                className="reveal visible grid gap-5 border-y-2 border-ink py-8 md:grid-cols-[220px_1fr]"
              >
                <div className="relative min-h-32 md:min-h-44">
                  <div className={`absolute inset-x-0 top-0 h-28 border-2 border-ink ${accentClasses[project.accent]}`} />
                  <div className="relative px-4 pt-8">
                    <span className="inline-block border-2 border-ink bg-white px-3 py-2 font-display text-2xl shadow-brutal-sm">
                      {project.number}
                    </span>
                    <p className="mt-8 text-xs font-bold uppercase tracking-wider text-ink">{project.type}</p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 font-body text-xs font-bold uppercase tracking-wider text-coral">{project.role}</p>
                  <h2 className="font-display text-2xl md:text-4xl">{project.name}</h2>
                  <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ink-light">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((technology) => (
                      <TechBadge
                        key={technology.name}
                        name={technology.name}
                        color={technology.color}
                        size="sm"
                      />
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.liveUrl && (
                      <RetroButton
                        variant="primary"
                        size="sm"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live site →
                      </RetroButton>
                    )}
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
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
