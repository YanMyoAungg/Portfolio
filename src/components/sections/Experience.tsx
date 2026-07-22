import { SiReact, SiTypescript, SiNextdotjs, SiTailwindcss, SiNodedotjs, SiLaravel, SiPhp, SiMysql, SiJavascript } from 'react-icons/si';
import SectionHeading from "../ui/SectionHeading";
import TechBadge from "../ui/TechBadge";
import { experience } from "../../data/experience";
import type { ReactNode } from 'react';

const techIcons: Record<string, ReactNode> = {
  React: <SiReact size={12} />,
  TypeScript: <SiTypescript size={12} />,
  'Next.js': <SiNextdotjs size={12} />,
  'Tailwind CSS': <SiTailwindcss size={12} />,
  'Node.js': <SiNodedotjs size={12} />,
  Laravel: <SiLaravel size={12} />,
  PHP: <SiPhp size={12} />,
  MySQL: <SiMysql size={12} />,
  JavaScript: <SiJavascript size={12} />,
};

const timelineBarColors: Record<string, string> = {
  coral: "bg-coral",
  blue: "bg-retro-blue",
  yellow: "bg-retro-yellow",
  pink: "bg-retro-pink",
};

export default function Experience() {
  return (
    <section id="experience" className="border-t-3 border-ink">
      <div className="section-container py-16 md:py-24 border-x-2 border-ink">
        <div className="reveal">
          <SectionHeading
            label="Experience"
            title="Where I&rsquo;ve worked"
            accent="yellow"
          />

          <div className="relative">
            {/* Timeline vertical line */}
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-ink hidden md:block" />

            <div className="space-y-0">
              {experience.map((job, i) => (
                <div
                  key={job.id}
                  className="reveal relative grid md:grid-cols-[200px_1fr] gap-4 md:gap-8 pb-8 md:pb-12 last:pb-0 md:items-center"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  {/* Timeline dot & date */}
                  <div className="flex md:flex-col items-start gap-3 md:pl-8">
                    <div
                      className={`hidden md:block absolute left-0 top-1 w-3 h-3 border-2 border-ink ${timelineBarColors[job.accent]} -translate-x-[5px]`}
                    />
                    <span className="font-bold font-body text-xs text-ink bg-white border-2 border-ink px-3 py-1 whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>

                  {/* Card */}
                  <div
                    className={`border-2 border-ink bg-white shadow-brutal p-5 transition-all duration-150 ease-out hover:-translate-y-1 hover:shadow-brutal-lg`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display text-base text-ink">
                        {job.company}
                      </h3>
                      <span className="font-body text-xs text-ink-light">
                        —
                      </span>
                      <span className="font-bold font-body text-sm text-coral">
                        {job.role}
                      </span>
                    </div>
                    <p className="font-body text-sm text-ink-light mb-3 leading-relaxed">
                      {job.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {job.technologies.map((tech) => (
                        <TechBadge
                          key={tech}
                          name={tech}
                          color={job.accent}
                          size="sm"
                          icon={techIcons[tech]}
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
