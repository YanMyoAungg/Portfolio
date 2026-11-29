import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import TechBadge from '@/components/ui/TechBadge';
import TableOfContents from '@/components/ui/TableOfContents';
import JsonLd from '@/components/JsonLd';
import { MDXContent } from '@/lib/mdx';
import {
  formatDate,
  getAdjacentPosts,
  getAllPosts,
  getPostBySlug,
} from '@/lib/blog';
import { extractToc } from '@/lib/toc';
import { pageAlternates, siteName, siteUrl } from '@/lib/site';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

const tagColor = (index: number) =>
  (['blue', 'yellow', 'pink', 'coral'] as const)[index % 4];

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) return { title: 'Post not found' };

  return {
    title: post.title,
    description: post.description,
    alternates: pageAlternates(`/blog/${post.slug}`),
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      tags: post.tags,
      ...(post.cover
        ? { images: [{ url: post.cover, alt: post.coverAlt ?? post.title }] }
        : {}),
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const { previous, next } = getAdjacentPosts(slug);
  const toc = extractToc(post.content);

  const blogPostingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Person', name: siteName },
    url: `${siteUrl}/blog/${post.slug}`,
    keywords: post.tags.join(', '),
    ...(post.cover ? { image: `${siteUrl}${post.cover}` } : {}),
  };

  return (
    <>
      <JsonLd data={blogPostingJsonLd} />
      <article className="page-enter section-container border-x-2 border-ink py-12 md:py-16">
      <Link
        href="/blog"
        className="font-body text-sm font-bold text-ink underline decoration-2 underline-offset-4 hover:text-coral-dark"
      >
        ← All posts
      </Link>

      <header className="mt-6 max-w-3xl">
        <div className="mb-3 flex flex-wrap items-center gap-2 font-body text-[10px] font-bold uppercase tracking-wide text-ink-light">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
        </div>

        <h1 className="font-display text-4xl leading-tight text-balance md:text-6xl">
          {post.title}
        </h1>

        <p className="mt-4 font-body text-base leading-relaxed text-ink-light md:text-lg">
          {post.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag, index) => (
            <TechBadge
              key={tag}
              name={tag}
              color={tagColor(index)}
              size="sm"
            />
          ))}
        </div>
      </header>

      {post.cover && (
        <div className="mt-8 overflow-hidden border-2 border-ink shadow-brutal">
          <Image
            src={post.cover}
            alt={post.coverAlt ?? post.title}
            width={1600}
            height={900}
            sizes="100vw"
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="mt-8 grid gap-8 md:grid-cols-[200px_minmax(0,1fr)] md:items-start">
        <div className="md:sticky md:top-24">
          <TableOfContents items={toc} />
        </div>
        <MDXContent source={post.content} />
      </div>

      <nav
        aria-label="Post navigation"
        className="mt-10 flex flex-col gap-3 border-t-2 border-ink pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        {previous ? (
          <Link
            href={`/blog/${previous.slug}`}
            className="font-body text-sm font-bold text-ink underline decoration-2 underline-offset-4 hover:text-coral-dark"
          >
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/blog/${next.slug}`}
            className="font-body text-sm font-bold text-ink underline decoration-2 underline-offset-4 hover:text-coral-dark sm:text-right"
          >
            {next.title} →
          </Link>
        ) : (
          <Link
            href="/blog"
            className="font-body text-sm font-bold text-ink underline decoration-2 underline-offset-4 hover:text-coral-dark sm:text-right"
          >
            All posts →
          </Link>
        )}
        </nav>
      </article>
    </>
  );
}
