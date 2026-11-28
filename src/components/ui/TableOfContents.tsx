import type { TocItem } from '@/lib/toc';

export default function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="hidden border-2 border-ink bg-white p-4 shadow-brutal-sm md:block"
    >
      <p className="mb-3 border-b-2 border-ink pb-2 font-display text-[10px] uppercase tracking-wider">
        On this page
      </p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className={item.level === 3 ? 'pl-3' : ''}>
            <a
              href={`#${item.id}`}
              className="font-body text-xs leading-snug text-ink-light underline decoration-1 underline-offset-2 hover:text-coral-dark"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
