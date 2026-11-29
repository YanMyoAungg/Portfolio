import Link from 'next/link';
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react';

type RetroButtonBase = {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: ReactNode;
};

type RetroButtonAsButton = RetroButtonBase &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type RetroButtonAsLink = RetroButtonBase &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string };

type RetroButtonProps = RetroButtonAsButton | RetroButtonAsLink;

const variantClasses: Record<string, string> = {
  primary: 'bg-coral-dark text-white border-ink hover:bg-coral',
  secondary: 'bg-retro-yellow text-ink border-ink hover:bg-retro-yellow-light',
  outline: 'bg-white text-ink border-ink hover:bg-cream-dark',
};

const sizeClasses: Record<string, string> = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-6 py-2.5 text-base',
  lg: 'px-8 py-3 text-lg',
};

export default function RetroButton(props: RetroButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...rest
  } = props;

  const classes = `
    inline-flex items-center justify-center gap-2 font-bold font-body
    border-2 cursor-pointer shadow-brutal
    transition-[transform,box-shadow,background-color,color] duration-150 ease-out
    hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-brutal-sm
    active:translate-x-1 active:translate-y-1 active:shadow-none
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${className}
  `.trim();

  if ('href' in props && props.href) {
    const { href, ...anchorRest } = rest as Omit<
      AnchorHTMLAttributes<HTMLAnchorElement>,
      'href'
    > & { href: string };

    const isStaticFile = /\.[a-z0-9]+$/i.test(href);

    if (href.startsWith('/') && !isStaticFile) {
      return (
        <Link href={href} className={classes} {...anchorRest}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
