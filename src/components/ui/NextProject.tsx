import Link from 'next/link';
import type { ProjectSummary } from '@/lib/projects';

export default function NextProject({
  project,
}: {
  project: ProjectSummary | null;
}) {
  return (
    <div className="mt-10 border-t-2 border-ink pt-6">
      <p className="mb-2 font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
        {project ? 'Next project' : 'Project archive'}
      </p>
      <Link
        href={project ? `/projects/${project.slug}` : '/projects'}
        className="font-display text-xl text-ink underline decoration-2 underline-offset-4 hover:text-coral-dark md:text-2xl"
      >
        {project ? project.title : 'View all projects'} →
      </Link>
    </div>
  );
}
