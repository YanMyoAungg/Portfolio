export type ResumeExperience = {
  company: string;
  role: string;
  period: string;
  bullets: string[];
};

export type ResumeProject = {
  name: string;
  description: string;
  link?: string;
};

export type ResumeEducation = {
  institution: string;
  program: string;
  period: string;
  details?: string[];
};

export const resume = {
  name: 'Yan Myo Aung',
  title: 'Full Stack Developer',
  location: 'Mayangone, Yangon, Myanmar',
  email: 'yanmyoaung.dev@gmail.com',
  phone: '+95 9 963 530 189',
  links: {
    github: 'https://github.com/YanMyoAungg',
    linkedin: 'https://www.linkedin.com/in/yan-myo-aung-3111b830a/',
    portfolio: 'https://yanmyoaung.vercel.app',
  },
  summary:
    'Full Stack Developer with 3+ years of experience building production web applications and backend systems. Strong in JavaScript/TypeScript and PHP ecosystems, particularly React, Next.js, Node.js, NestJS, and Laravel. Comfortable owning features end to end, from database design and APIs to responsive interfaces. Currently focused on AI-integrated development with RAG, MCP, and agentic workflows.',
  experience: [
    {
      company: 'Freelance',
      role: 'Developer',
      period: 'August 2026 – Present',
      bullets: [
        'Plan, build, and deliver client web projects end to end, from scoping through implementation to handover.',
        'Manage client communication, timelines, and delivery without a team.',
      ],
    },
    {
      company: 'PG Myanmar',
      role: 'Frontend Developer',
      period: 'February 2026 – July 2026',
      bullets: [
        'Built and maintained HRMS and marketing features with React, Next.js, Zustand, Redux Toolkit, and TanStack Query.',
        'Translated Figma flows into responsive, accessible interfaces and integrated REST APIs across product modules.',
        'Contributed to two product lines: an HRMS platform and a marketing site.',
      ],
    },
    {
      company: 'G-Next Myanmar',
      role: 'React / Next.js Developer',
      period: 'May 2024 – January 2026',
      bullets: [
        'Joined as a PHP developer and transitioned into React/Next.js development for a hybrid e-commerce and social platform.',
        'Built frontend features with React and Next.js, and backend services with NestJS.',
        'Translated Figma wireframes into responsive UI components and integrated REST APIs.',
        'Refactored shared components and improved frontend performance.',
      ],
    },
    {
      company: 'Host Myanmar',
      role: 'Junior Developer',
      period: 'September 2023 – April 2024',
      bullets: [
        'Built salary, attendance, and invoicing modules for a Laravel HR platform, including database design and CSV/PDF import-export.',
        'Learned Filament and Livewire on the job and delivered delivery-management modules plus PDF invoice export.',
        'Maintained NGO-facing applications, shipping enhancements and bug fixes without disrupting existing workflows.',
        'Built responsive company portfolio templates with HTML, PHP, CSS, and Bootstrap.',
      ],
    },
  ] satisfies ResumeExperience[],
  projects: [
    {
      name: 'Journey Edu',
      description:
        'Multi-tenant learning management system built with Next.js, NestJS, PostgreSQL, Drizzle ORM, and Cloudflare R2.',
    },
    {
      name: 'RAG Sourcebook',
      description:
        'Document Q&A app with local embeddings, pgvector retrieval, source-grounded answers, and MCP tools.',
      link: 'https://rag-sourcebook-client.vercel.app/',
    },
    {
      name: 'Shay Saung',
      description:
        'QR ordering and restaurant management platform covering menus, tables, bills, branches, inventory, reports, and staff roles.',
      link: 'https://www.shay-saung.com/',
    },
  ] satisfies ResumeProject[],
  skills: [
    {
      label: 'Languages',
      items: ['JavaScript', 'TypeScript', 'PHP', 'Go', 'SQL'],
    },
    {
      label: 'Frontend',
      items: [
        'React',
        'Next.js',
        'Tailwind CSS',
        'TanStack Query',
        'Zustand',
        'Redux Toolkit',
      ],
    },
    {
      label: 'Backend',
      items: ['Node.js', 'NestJS', 'Laravel', 'Express.js', 'REST APIs'],
    },
    {
      label: 'Data',
      items: [
        'PostgreSQL',
        'MySQL',
        'MongoDB',
        'Drizzle ORM',
        'Prisma',
        'pgvector',
      ],
    },
    {
      label: 'Cloud & DevOps',
      items: [
        'AWS',
        'Docker',
        'GitHub Actions',
        'Vercel',
        'Cloudflare',
        'Render',
        'DigitalOcean',
        'Neon Postgres',
      ],
    },
    {
      label: 'AI',
      items: [
        'RAG',
        'MCP',
        'LangChain.js',
        'Agentic workflows',
        'Context engineering',
      ],
    },
  ],
  education: [
    {
      institution: 'NCC Education',
      program: 'Computer Science: Level 4 and Level 5 Diplomas in Computing',
      period: '2024 – 2026',
      details: [
        'L4DC: Level 4 Diploma in Computing (Completed)',
        'L5DC: Level 5 Diploma in Computing (Completed)',
      ],
    },
    {
      institution: 'Dagon University',
      program: 'Philosophy',
      period: '2017 – 2019',
    },
  ] satisfies ResumeEducation[],
  languages: [
    { name: 'English', level: 'Upper Intermediate' },
    { name: 'Burmese', level: 'Native' },
  ],
};
