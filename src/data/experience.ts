export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  technologies: string[];
  accent: 'coral' | 'blue' | 'yellow' | 'pink';
};

export const experience: ExperienceEntry[] = [
  {
    id: 'freelance',
    company: 'Freelance',
    role: 'Developer',
    period: 'August 2026 – Present',
    description:
      'Plan, build, and deliver client web projects end to end, from scoping through implementation to handover.',
    technologies: [],
    accent: 'pink',
  },
  {
    id: 'pg-myanmar',
    company: 'PG Myanmar',
    role: 'Frontend Developer',
    period: 'February 2026 – July 2026',
    description:
      'Built HRMS and marketing features with React, Next.js, Zustand, Redux Toolkit, and TanStack Query. Integrated REST APIs and shipped responsive, accessible interfaces with designers.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Zustand', 'TanStack Query'],
    accent: 'coral',
  },
  {
    id: 'gnext',
    company: 'G-Next',
    role: 'React / Next.js Developer',
    period: 'May 2024 – January 2026',
    description:
      'Built production features for a hybrid e-commerce and social platform using React, Next.js, and NestJS. Worked across frontend architecture, component design, and API integration.',
    technologies: ['React', 'Next.js', 'React Native', 'NestJS', 'TypeScript', 'REST APIs'],
    accent: 'blue',
  },
  {
    id: 'host-myanmar',
    company: 'Host Myanmar',
    role: 'Junior Developer',
    period: 'September 2023 – April 2024',
    description:
      'Built Laravel HR modules for salary, attendance, and invoicing. Delivered Filament and Livewire delivery-management features, PDF exports, and database design for NGO-facing applications.',
    technologies: ['Laravel', 'Livewire', 'PHP', 'MySQL', 'JavaScript'],
    accent: 'yellow',
  },
];
