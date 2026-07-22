export type SocialLink = {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'email' | 'external';
};

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    url: 'https://github.com/YanMyoAungg',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/yan-myo-aung-3111b830a/',
    icon: 'linkedin',
  },
  {
    label: 'yanmyoaung.dev@gmail.com',
    url: 'mailto:yanmyoaung.dev@gmail.com',
    icon: 'email',
  },
];

export const email = 'yanmyoaung.dev@gmail.com';
