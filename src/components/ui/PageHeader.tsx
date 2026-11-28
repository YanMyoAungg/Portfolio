type PageHeaderProps = {
  label: string;
  title: string;
  intro?: string;
  meta?: string;
};

export default function PageHeader({
  label,
  title,
  intro,
  meta,
}: PageHeaderProps) {
  return (
    <header className="mb-10 border-b-2 border-ink pb-6 md:mb-12">
      <p className="mb-2 font-body text-xs font-bold uppercase tracking-widest text-coral-dark">
        {label}
      </p>
      <h1 className="max-w-3xl font-display text-4xl leading-tight text-balance md:text-6xl">
        {title}
      </h1>
      {intro && (
        <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ink-light md:text-lg">
          {intro}
        </p>
      )}
      {meta && (
        <p className="mt-3 font-body text-xs font-bold uppercase tracking-wide text-ink-light">
          {meta}
        </p>
      )}
    </header>
  );
}
