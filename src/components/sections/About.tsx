import SectionHeading from '../ui/SectionHeading';
import RetroCard from '../ui/RetroCard';
import RetroButton from '../ui/RetroButton';
import TechBadge from '../ui/TechBadge';
import { techCategories } from '../../data/techStack';

const accentBorder: Record<string, string> = {
  coral: 'border-l-coral',
  blue: 'border-l-retro-blue',
  yellow: 'border-l-retro-yellow',
  pink: 'border-l-retro-pink',
};

export default function About() {
  return (
    <section id="about" className="border-t-3 border-ink">
      <div className="section-container py-16 md:py-24 border-x-2 border-ink">
        <div className="reveal">
          <SectionHeading label="About Me" title="Who I am" accent="pink" />

          <div className="grid md:grid-cols-[1.8fr_1fr] gap-8 items-start">
            {/* Content */}
            <div className="space-y-4">
              <RetroCard accent="white" hover={false}>
                <p className="font-body text-base md:text-lg text-ink-light leading-relaxed">
                  I&rsquo;m a Full Stack Developer from Myanmar with a passion for
                  building practical and impactful web applications. I enjoy
                  turning ideas into real products, writing clean and maintainable
                  code, and continuously learning new technologies.
                </p>
              </RetroCard>

              <RetroCard accent="blue" hover={false}>
                <p className="font-body text-base md:text-lg text-ink-light leading-relaxed">
                  Currently pursuing a Computer Science degree through{' '}
                  <strong className="text-ink">NCC Education</strong> at{' '}
                  <strong className="text-ink">KMD College</strong> in Myanmar
                  while working professionally as a frontend developer.
                </p>
              </RetroCard>

              <div className="flex flex-wrap gap-3 pt-2">
                <RetroButton variant="outline" size="sm" href="#experience">
                  View Experience
                </RetroButton>
                <RetroButton variant="secondary" size="sm" href="#projects">
                  View Projects
                </RetroButton>
              </div>
            </div>

            {/* Tech category blocks */}
            <div className="hidden md:flex flex-col gap-3">
              {techCategories.map((cat) => (
                <div
                  key={cat.label}
                  className={`
                    border-2 border-ink shadow-brutal-sm bg-white p-3
                    border-l-4 ${accentBorder[cat.color]}
                    transition-all duration-150 ease-out
                    hover:-translate-y-0.5 hover:shadow-brutal
                  `.trim()}
                >
                  <div className="font-display text-[10px] uppercase tracking-wider text-ink mb-2.5">
                    {cat.label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((t) => (
                      <TechBadge
                        key={t.name}
                        name={t.name}
                        color={cat.color}
                        size="sm"
                        icon={t.icon}
                      />
                    ))}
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
