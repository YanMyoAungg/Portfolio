import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';

const projectsDirectory = path.join(process.cwd(), 'src/content/projects');

const projectFrontmatterSchema = z.object({
  number: z.string().regex(/^\d{2}$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  type: z.string().min(1),
  role: z.string().min(1),
  timeline: z.string().min(1),
  order: z.number().int().positive(),
  featured: z.boolean().default(false),
  accent: z.enum(['coral', 'blue', 'yellow', 'pink']),
  tech: z.array(z.string().min(1)).min(1),
  liveUrl: z.string().url().optional(),
  githubUrl: z.string().url().optional(),
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
});

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;
export type ProjectSummary = ProjectFrontmatter & { slug: string };
export type Project = ProjectSummary & { content: string };

function isSafeSlug(slug: string) {
  return /^[a-z0-9-]+$/.test(slug);
}

function parseProjectFile(fileName: string) {
  const filePath = path.join(projectsDirectory, fileName);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: fileName.replace(/\.mdx$/, ''),
    frontmatter: projectFrontmatterSchema.parse(data),
    content,
  };
}

export function getAllProjects(): ProjectSummary[] {
  if (!fs.existsSync(projectsDirectory)) return [];

  return fs
    .readdirSync(projectsDirectory)
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      const { slug, frontmatter } = parseProjectFile(fileName);
      return { ...frontmatter, slug };
    })
    .sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): ProjectSummary[] {
  return getAllProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | null {
  if (!isSafeSlug(slug)) return null;

  const fileName = `${slug}.mdx`;
  const filePath = path.join(projectsDirectory, fileName);
  if (!fs.existsSync(filePath)) return null;

  const { frontmatter, content } = parseProjectFile(fileName);
  return { ...frontmatter, slug, content };
}

export function getAdjacentProjects(slug: string) {
  const projects = getAllProjects();
  const index = projects.findIndex((project) => project.slug === slug);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: projects[index - 1] ?? null,
    next: projects[index + 1] ?? null,
  };
}
