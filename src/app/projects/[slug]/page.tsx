import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import RetroButton from '@/components/ui/RetroButton';
import TechBadge from '@/components/ui/TechBadge';
import ProjectCover from '@/components/ui/ProjectCover';
import ProjectMeta from '@/components/ui/ProjectMeta';
import NextProject from '@/components/ui/NextProject';
import JsonLd from '@/components/JsonLd';
import { MDXContent } from '@/lib/mdx';
import {
  getAdjacentProjects,
  getAllProjects,
  getProjectBySlug,
} from '@/lib/projects';
import { pageAlternates, siteName, siteUrl } from '@/lib/site';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

const techColor = (index: number) =>
  (['blue', 'yellow', 'pink', 'coral'] as const)[index % 4];

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return { title: 'Project not found' };

  return {
    title: project.title,
    description: project.summary,
    alternates: pageAlternates(`/projects/${project.slug}`),
    openGraph: {
      title: project.title,
      description: project.summary,
      type: 'article',
      ...(project.cover
        ? {
            images: [
              { url: project.cover, alt: project.coverAlt ?? project.title },
            ],
          }
        : {}),
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const { next } = getAdjacentProjects(slug);

  const creativeWorkJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    url: `${siteUrl}/projects/${project.slug}`,
    creator: { '@type': 'Person', name: siteName },
    keywords: project.tech.join(', '),
  };

  return (
    <>
      <JsonLd data={creativeWorkJsonLd} />
      <article className="page-enter section-container border-x-2 border-ink py-12 md:py-16">
      <Link
        href="/projects"
        className="font-body text-sm font-bold text-ink underline decoration-2 underline-offset-4 hover:text-coral-dark"
      >
        ← All projects
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div>
          <p className="mb-2 font-body text-xs font-bold uppercase tracking-widest text-coral-dark">
            {project.type} · {project.timeline}
          </p>
          <h1 className="font-display text-4xl leading-tight text-balance md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ink-light md:text-lg">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.map((tech, index) => (
              <TechBadge
                key={tech}
                name={tech}
                color={techColor(index)}
                size="sm"
              />
            ))}
          </div>

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.liveUrl && (
                <RetroButton
                  variant="primary"
                  size="sm"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live site →
                </RetroButton>
              )}
              {project.githubUrl && (
                <RetroButton
                  variant="outline"
                  size="sm"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub →
                </RetroButton>
              )}
            </div>
          )}
        </div>

        <ProjectCover project={project} priority />
      </div>

      <div className="mt-10 grid gap-8 border-t-2 border-ink pt-8 md:grid-cols-[220px_minmax(0,1fr)] md:items-start">
        <ProjectMeta project={project} />
        <MDXContent source={project.content} />
      </div>

        <NextProject project={next} />
      </article>
    </>
  );
}
