import Link from 'next/link';
import RetroCard from '@/components/ui/RetroCard';
import RetroButton from '@/components/ui/RetroButton';
import TechBadge from '@/components/ui/TechBadge';
import ProjectCover from '@/components/ui/ProjectCover';
import type { ProjectSummary } from '@/lib/projects';

const techColor = (index: number) =>
  (['blue', 'yellow', 'pink', 'coral'] as const)[index % 4];

export default function ProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <RetroCard accent="white" className="flex h-full flex-col">
      <ProjectCover project={project} compact className="mb-4" />

      <p className="mb-1 font-body text-[10px] font-bold uppercase tracking-wide text-ink-light">
        {project.type} · {project.timeline}
      </p>

      <h2 className="mb-2 font-display text-xl leading-tight text-ink">
        <Link href={`/projects/${project.slug}`}>{project.title}</Link>
      </h2>

      <p className="mb-4 font-body text-sm leading-relaxed text-ink-light">
        {project.summary}
      </p>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 4).map((tech, index) => (
          <TechBadge
            key={tech}
            name={tech}
            color={techColor(index)}
            size="sm"
          />
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2">
        <RetroButton
          variant="outline"
          size="sm"
          href={`/projects/${project.slug}`}
        >
          View project →
        </RetroButton>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs font-bold text-ink underline decoration-2 underline-offset-4 hover:text-coral-dark"
          >
            Live site
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs font-bold text-ink underline decoration-2 underline-offset-4 hover:text-coral-dark"
          >
            GitHub
          </a>
        )}
      </div>
    </RetroCard>
  );
}
