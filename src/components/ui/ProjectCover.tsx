import Image from 'next/image';

export type ProjectCoverData = {
  number: string;
  title: string;
  type: string;
  tech: string[];
  cover?: string;
  coverAlt?: string;
  accent: 'coral' | 'blue' | 'yellow' | 'pink';
};

const accentBg: Record<string, string> = {
  coral: 'bg-coral',
  blue: 'bg-retro-blue',
  yellow: 'bg-retro-yellow',
  pink: 'bg-retro-pink',
};

type ProjectCoverProps = {
  project: ProjectCoverData;
  className?: string;
  priority?: boolean;
  compact?: boolean;
};

export default function ProjectCover({
  project,
  className = '',
  priority = false,
  compact = false,
}: ProjectCoverProps) {
  if (compact) {
    if (project.cover) {
      return (
        <div
          className={`overflow-hidden border-2 border-ink shadow-brutal-sm ${className}`}
        >
          <Image
            src={project.cover}
            alt={project.coverAlt ?? `${project.title} preview`}
            width={1600}
            height={1000}
            sizes="(min-width: 768px) 33vw, 100vw"
            className="h-32 w-full object-cover"
          />
        </div>
      );
    }

    return (
      <div
        className={`
          flex h-32 items-center justify-between gap-3 border-2 border-ink
          p-3 text-ink shadow-brutal-sm ${accentBg[project.accent]} ${className}
        `.trim()}
      >
        <span className="inline-flex border-2 border-ink bg-white px-2 py-1 font-display text-lg">
          {project.number}
        </span>
        <span className="text-right font-body text-[10px] font-bold uppercase tracking-widest">
          {project.type}
        </span>
      </div>
    );
  }

  if (project.cover) {
    return (
      <div
        className={`overflow-hidden border-2 border-ink shadow-brutal ${className}`}
      >
        <Image
          src={project.cover}
          alt={project.coverAlt ?? `${project.title} preview`}
          width={1600}
          height={1000}
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority={priority}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`
        flex min-h-[240px] flex-col justify-between border-2 border-ink
        p-5 text-ink shadow-brutal ${accentBg[project.accent]} ${className}
      `.trim()}
    >
      <span className="inline-flex w-fit border-2 border-ink bg-white px-3 py-1.5 font-display text-xl">
        {project.number}
      </span>
      <div>
        <p className="font-body text-[11px] font-bold uppercase tracking-widest">
          {project.type}
        </p>
        <p className="mt-1 font-display text-2xl leading-tight">
          {project.title}
        </p>
        <p className="mt-2 font-body text-xs font-bold text-ink/70">
          {project.tech.slice(0, 3).join(' · ')}
        </p>
      </div>
    </div>
  );
}
