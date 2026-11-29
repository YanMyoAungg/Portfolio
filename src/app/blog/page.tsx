import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import PostCard from '@/components/ui/PostCard';
import { getAllPosts } from '@/lib/blog';
import { pageAlternates } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Notes on multi-tenant architecture, RAG, PostgreSQL, and building production web applications.',
  alternates: pageAlternates('/blog'),
};

export default function BlogPage() {
  const posts = getAllPosts();
  const [leadPost, ...otherPosts] = posts;

  return (
    <section className="page-enter section-container border-x-2 border-ink py-12 md:py-16">
      <PageHeader
        label="Writing"
        title="Blog"
        intro="Loose notes from the things I build, break, and learn along the way."
        meta={`${posts.length} published posts`}
      />

      {leadPost ? (
        <>
          <div className="mb-6">
            <PostCard post={leadPost} featured />
          </div>

          {otherPosts.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {otherPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </>
      ) : (
        <p className="font-body text-base text-ink-light">
          No posts published yet. Check back soon.
        </p>
      )}

      <p className="mt-10 border-t-2 border-ink pt-6 font-body text-sm text-ink-light">
        Subscribe via{' '}
        <a
          href="/rss.xml"
          className="font-bold text-ink underline decoration-2 underline-offset-4 hover:text-coral-dark"
        >
          RSS
        </a>
        .
      </p>
    </section>
  );
}
