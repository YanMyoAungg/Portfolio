import Link from 'next/link';
import RetroButton from '@/components/ui/RetroButton';

export default function NotFound() {
  return (
    <section className="page-enter section-container border-x-2 border-ink py-20 text-center md:py-28">
      <p className="mb-3 font-body text-xs font-bold uppercase tracking-widest text-coral-dark">
        404
      </p>
      <h1 className="font-display text-4xl leading-tight md:text-6xl">
        Page not found
      </h1>
      <p className="mx-auto mt-4 max-w-xl font-body text-base leading-relaxed text-ink-light">
        The page you are looking for does not exist, or it moved. Try the
        projects archive or head back home.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <RetroButton variant="primary" size="md" href="/">
          Back home
        </RetroButton>
        <RetroButton variant="secondary" size="md" href="/projects">
          View projects
        </RetroButton>
      </div>
      <p className="mt-8 font-body text-sm text-ink-light">
        Or{' '}
        <Link
          href="/blog"
          className="font-bold text-ink underline decoration-2 underline-offset-4 hover:text-coral-dark"
        >
          read the blog
        </Link>
        .
      </p>
    </section>
  );
}
