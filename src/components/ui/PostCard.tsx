import Link from 'next/link';
import RetroCard from '@/components/ui/RetroCard';
import RetroButton from '@/components/ui/RetroButton';
import TechBadge from '@/components/ui/TechBadge';
import { formatDate, type BlogPostSummary } from '@/lib/blog';

const tagColor = (index: number) =>
  (['blue', 'yellow', 'pink', 'coral'] as const)[index % 4];

export default function PostCard({
  post,
  featured = false,
}: {
  post: BlogPostSummary;
  featured?: boolean;
}) {
  return (
    <RetroCard
      accent={featured ? 'yellow' : 'white'}
      className="flex h-full flex-col"
    >
      <div className="mb-3 flex flex-wrap items-center gap-2 font-body text-[10px] font-bold uppercase tracking-wide text-ink-light">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readingTime}</span>
      </div>

      <h2
        className={`mb-2 font-display leading-tight text-ink ${
          featured ? 'text-2xl md:text-3xl' : 'text-xl'
        }`}
      >
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>

      <p className="mb-4 font-body text-sm leading-relaxed text-ink-light">
        {post.description}
      </p>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {post.tags.map((tag, index) => (
          <TechBadge
            key={tag}
            name={tag}
            color={tagColor(index)}
            size="sm"
          />
        ))}
      </div>

      <div className="mt-auto">
        <RetroButton
          variant={featured ? 'primary' : 'outline'}
          size="sm"
          href={`/blog/${post.slug}`}
        >
          Read post →
        </RetroButton>
      </div>
    </RetroCard>
  );
}
