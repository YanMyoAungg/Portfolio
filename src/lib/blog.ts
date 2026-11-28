import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { z } from 'zod';

const blogDirectory = path.join(process.cwd(), 'src/content/blog');

const blogFrontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  tags: z.array(z.string().min(1)).min(1),
  draft: z.boolean().default(false),
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
});

export type BlogFrontmatter = z.infer<typeof blogFrontmatterSchema>;
export type BlogPostSummary = BlogFrontmatter & {
  slug: string;
  readingTime: string;
};
export type BlogPost = BlogPostSummary & { content: string };

type PostOptions = {
  includeDrafts?: boolean;
};

function isSafeSlug(slug: string) {
  return /^[a-z0-9-]+$/.test(slug);
}

function parsePostFile(fileName: string, includeDrafts: boolean) {
  const filePath = path.join(blogDirectory, fileName);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);
  const frontmatter = blogFrontmatterSchema.parse(data);

  if (frontmatter.draft && !includeDrafts) return null;

  return {
    slug: fileName.replace(/\.mdx$/, ''),
    frontmatter,
    content,
    readingTime: readingTime(content).text,
  };
}

export function getAllPosts({ includeDrafts = false }: PostOptions = {}): BlogPostSummary[] {
  if (!fs.existsSync(blogDirectory)) return [];

  return fs
    .readdirSync(blogDirectory)
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => parsePostFile(fileName, includeDrafts))
    .filter((post): post is NonNullable<typeof post> => post !== null)
    .map(({ slug, frontmatter, readingTime: postReadingTime }) => ({
      ...frontmatter,
      slug,
      readingTime: postReadingTime,
    }))
    .sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
}

export function getPostBySlug(
  slug: string,
  { includeDrafts = false }: PostOptions = {}
): BlogPost | null {
  if (!isSafeSlug(slug)) return null;

  const fileName = `${slug}.mdx`;
  const filePath = path.join(blogDirectory, fileName);
  if (!fs.existsSync(filePath)) return null;

  const parsed = parsePostFile(fileName, includeDrafts);
  if (!parsed) return null;

  return {
    ...parsed.frontmatter,
    slug: parsed.slug,
    readingTime: parsed.readingTime,
    content: parsed.content,
  };
}

export function getAdjacentPosts(
  slug: string,
  options: PostOptions = {}
) {
  const posts = getAllPosts(options);
  const index = posts.findIndex((post) => post.slug === slug);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: posts[index - 1] ?? null,
    next: posts[index + 1] ?? null,
  };
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}
