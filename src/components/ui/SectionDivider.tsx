type SectionDividerProps = {
  variant?: 'thin' | 'thick' | 'dashed';
  className?: string;
};

export default function SectionDivider({
  variant = 'thick',
  className = '',
}: SectionDividerProps) {
  const variants: Record<string, string> = {
    thin: 'border-t-2 border-ink',
    thick: 'border-t-3 border-ink',
    dashed: 'border-t-2 border-dashed border-ink/50',
  };

  return <hr className={`${variants[variant]} w-full ${className}`} />;
}
