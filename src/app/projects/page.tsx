import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import ProjectCard from '@/components/ui/ProjectCard';
import { getAllProjects } from '@/lib/projects';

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
        intro="Production systems, client work, and independent experiments."
        meta={`${projects.length} projects`}
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <p className="mt-10 border-t-2 border-ink pt-6 font-body text-sm leading-relaxed text-ink-light">
        Some client work is presented at a high level. Screenshots, live links,
        and architecture details are omitted where the work is private.
      </p>
    </section>
  );
}
