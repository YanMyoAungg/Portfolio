import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import ProjectCard from '@/components/ui/ProjectCard';
import { getAllProjects } from '@/lib/projects';
import { githubUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Production systems, client work, and independent experiments by Yan Myo Aung.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <section className="page-enter section-container border-x-2 border-ink py-12 md:py-16">
      <PageHeader
        label="Selected work"
        title="Projects"
        meta={`${projects.length} projects`}
      />

      <div className="mb-8 border-2 border-ink bg-white p-4 shadow-brutal-sm">
        <p className="font-body text-sm leading-relaxed text-ink-light">
          This archive includes only work I have permission to share. Some
          freelance and professional projects are omitted, and many side
          projects stay unpublished. More experiments and side quests are on{' '}
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-ink underline decoration-2 underline-offset-4 hover:text-coral-dark"
          >
            GitHub
          </a>
          .
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

    </section>
  );
}
