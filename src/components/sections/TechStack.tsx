import SectionHeading from '../ui/SectionHeading';
import TechBadge from '../ui/TechBadge';
import { techCategories } from '../../data/techStack';

export default function TechStack() {
  return (
    <section className="border-t-3 border-ink">
      <div className="section-container py-16 md:py-24 border-x-2 border-ink">
        <div className="reveal">
          <SectionHeading label="Tech Stack" title="Technologies I work with" accent="blue" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {techCategories.map((category) => (
              <div
                key={category.label}
                className="border-2 border-ink bg-white p-4 shadow-brutal-sm"
              >
                <h3 className="font-display text-xs text-ink mb-3 pb-2 border-b-2 border-ink">
                  {category.label}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {category.items.map((tech) => (
                    <TechBadge
                      key={tech.name}
                      name={tech.name}
                      color={category.color}
                      size="sm"
                      icon={tech.icon}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
