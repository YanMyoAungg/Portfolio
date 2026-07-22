type SectionHeadingProps = {
  label: string;
  title: string;
  accent?: 'coral' | 'blue' | 'yellow' | 'pink';
  align?: 'left' | 'center';
};

const accentColors: Record<string, string> = {
  coral: 'bg-coral',
  blue: 'bg-retro-blue',
  yellow: 'bg-retro-yellow',
  pink: 'bg-retro-pink',
};

export default function SectionHeading({
  label,
  title,
  accent = 'coral',
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : ''}`}>
      <span
        className={`
          inline-block px-3 py-1 text-xs font-bold font-body uppercase tracking-wider
          border-2 border-ink ${accentColors[accent]} text-ink mb-3
        `.trim()}
      >
        {label}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight text-balance">
        {title}
      </h2>
    </div>
  );
}
