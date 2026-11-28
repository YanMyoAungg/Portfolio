import type { ProjectSummary } from '@/lib/projects';

export default function ProjectMeta({ project }: { project: ProjectSummary }) {
  return (
    <dl className="space-y-4 border-2 border-ink bg-white p-4 shadow-brutal-sm">
      <div>
        <dt className="font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
          Role
        </dt>
        <dd className="mt-1 font-body text-sm text-ink">{project.role}</dd>
      </div>
      <div>
        <dt className="font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
          Timeline
        </dt>
        <dd className="mt-1 font-body text-sm text-ink">{project.timeline}</dd>
      </div>
      <div>
        <dt className="font-body text-[10px] font-bold uppercase tracking-widest text-ink-light">
          Type
        </dt>
        <dd className="mt-1 font-body text-sm text-ink">{project.type}</dd>
      </div>
    </dl>
  );
}
