import SectionHeading from '@/components/ui/SectionHeading';
import TechBadge from '@/components/ui/TechBadge';
import { techCategories } from '@/data/techStack';

export default function TechStack() {
  return (
    <section className="border-t-3 border-ink">
      <div className="section-container border-x-2 border-ink py-16 md:py-24">
        <div className="reveal">
          <SectionHeading
            label="Tech Stack"
            title="Technologies I work with"
            accent="blue"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {techCategories.map((category) => (
              <div
                key={category.label}
                className="border-2 border-ink bg-white p-4 shadow-brutal-sm"
              >
                <h3 className="mb-3 border-b-2 border-ink pb-2 font-display text-xs text-ink">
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
