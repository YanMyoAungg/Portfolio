import SectionHeading from '@/components/ui/SectionHeading';
import TechBadge from '@/components/ui/TechBadge';
import { experience } from '@/data/experience';

const timelineColors: Record<string, string> = {
  coral: 'bg-coral',
  blue: 'bg-retro-blue',
  yellow: 'bg-retro-yellow',
  pink: 'bg-retro-pink',
};

export default function Experience() {
  return (
    <section id="experience" className="border-t-3 border-ink">
      <div className="section-container border-x-2 border-ink py-16 md:py-24">
        <div className="reveal">
          <SectionHeading
            label="Experience"
            title="Where I've worked"
            accent="yellow"
          />

          <div className="relative">
            <div className="absolute bottom-0 left-0 top-0 hidden w-0.5 bg-ink md:block" />

            <div>
              {experience.map((job, index) => (
                <div
                  key={job.id}
                  className="reveal relative grid gap-4 pb-8 last:pb-0 md:grid-cols-[200px_1fr] md:items-center md:gap-8 md:pb-12"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start gap-3 md:flex-col md:pl-8">
                    <div
                      className={`absolute left-0 top-1 hidden h-3 w-3 -translate-x-[5px] border-2 border-ink md:block ${timelineColors[job.accent]}`}
                    />
                    <span className="whitespace-nowrap border-2 border-ink bg-white px-3 py-1 font-body text-xs font-bold text-ink">
                      {job.period}
                    </span>
                  </div>

                  <div className="border-2 border-ink bg-white p-5 shadow-brutal transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-1 hover:shadow-brutal-lg">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-base text-ink">
                        {job.company}
                      </h3>
                      <span className="font-body text-xs text-ink-light">/</span>
                      <span className="font-body text-sm font-bold text-coral-dark">
                        {job.role}
                      </span>
                    </div>
                    <p className="mb-3 font-body text-sm leading-relaxed text-ink-light">
                      {job.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {job.technologies.map((tech) => (
                        <TechBadge
                          key={tech}
                          name={tech}
                          color={job.accent}
                          size="sm"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
