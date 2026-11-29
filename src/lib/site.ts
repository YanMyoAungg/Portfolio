export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yanmyoaung.vercel.app';

export const githubUrl = 'https://github.com/YanMyoAungg';

export const siteName = 'Yan Myo Aung';

export const siteTitle = 'Yan Myo Aung | Full Stack Developer';

export const siteDescription =
  'Full-stack developer building production web applications with React, Next.js, NestJS, PostgreSQL, and Laravel.';

export const siteOgImage = '/og-image.png';

export const socialLinks = [
  { label: 'GitHub', href: githubUrl },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yan-myo-aung-3111b830a/',
  },
  { label: 'Email', href: 'mailto:yanmyoaung.dev@gmail.com' },
];

export function pageAlternates(path: string) {
  return {
    canonical: path,
    types: {
      'application/rss+xml': `${siteUrl}/rss.xml`,
    },
  };
}
