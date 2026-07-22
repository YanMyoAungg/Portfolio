import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';

type RetroButtonBase = {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
};

type RetroButtonAsButton = RetroButtonBase &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type RetroButtonAsLink = RetroButtonBase &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type RetroButtonProps = RetroButtonAsButton | RetroButtonAsLink;

const variantClasses: Record<string, string> = {
  primary: 'bg-coral text-white border-ink hover:bg-coral-light',
  secondary: 'bg-retro-yellow text-ink border-ink hover:bg-retro-yellow-light',
  outline: 'bg-white text-ink border-ink hover:bg-cream-dark',
};

const sizeClasses: Record<string, string> = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-6 py-2.5 text-base',
  lg: 'px-8 py-3 text-lg',
};

export default function RetroButton(props: RetroButtonProps) {
  const { variant = 'primary', size = 'md', className = '', ...rest } = props;

  const classes = `
    inline-flex items-center justify-center gap-2 font-bold font-body
    border-2 cursor-pointer
    shadow-brutal
    transition-all duration-150 ease-out
    hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-brutal-sm
    active:translate-x-1 active:translate-y-1 active:shadow-none
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${className}
  `.trim();

  if (props.href) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    return <a href={href} className={classes} {...anchorRest} />;
  }

  const { ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return <button className={classes} {...buttonRest} />;
}
