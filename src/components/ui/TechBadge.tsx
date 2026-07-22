import type { ReactNode } from 'react';

type TechBadgeProps = {
  name: string;
  color: 'coral' | 'blue' | 'yellow' | 'pink' | 'white';
  size?: 'sm' | 'md';
  icon?: ReactNode;
};

const colorMap: Record<string, string> = {
  coral: 'bg-coral/20 text-ink border-ink',
  blue: 'bg-retro-blue/25 text-ink border-ink',
  yellow: 'bg-retro-yellow/50 text-ink border-ink',
  pink: 'bg-retro-pink/30 text-ink border-ink',
  white: 'bg-white text-ink border-ink',
};

const sizeMap: Record<string, string> = {
  sm: 'px-2.5 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
};

export default function TechBadge({ name, color, size = 'md', icon }: TechBadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-bold font-body
        border-2 shadow-brutal-sm
        transition-transform duration-100 ease-out
        hover:-translate-y-0.5 hover:shadow-brutal
        active:translate-y-0.5 active:shadow-none
        ${colorMap[color]}
        ${sizeMap[size]}
      `.trim()}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {name}
    </span>
  );
}
