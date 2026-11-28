import type { ReactNode } from 'react';

type RetroCardProps = {
  children: ReactNode;
  accent?: 'coral' | 'blue' | 'yellow' | 'pink' | 'white';
  className?: string;
  as?: 'div' | 'article' | 'section';
  hover?: boolean;
};

const accentBg: Record<string, string> = {
  coral: 'bg-coral/10',
  blue: 'bg-retro-blue/20',
  yellow: 'bg-retro-yellow/30',
  pink: 'bg-retro-pink/20',
  white: 'bg-white',
};

export default function RetroCard({
  children,
  accent = 'white',
  className = '',
  as: Tag = 'div',
  hover = true,
}: RetroCardProps) {
  const hoverClass = hover
    ? 'transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-1 hover:shadow-brutal-lg'
    : '';

  return (
    <Tag
      className={`
        border-2 border-ink shadow-brutal p-6
        ${accentBg[accent]}
        ${hoverClass}
        ${className}
      `.trim()}
    >
      {children}
    </Tag>
  );
}
