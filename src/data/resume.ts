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
  source?: string;
};

export type ResumeEducation = {
  institution: string;
  program: string;
  period: string;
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
    'Full-stack developer with 3+ years of professional experience building business software across HRMS, ERP, LMS, e-commerce, and multi-tenant SaaS. Works primarily in TypeScript with React, Next.js, and NestJS, with earlier production experience in PHP and Laravel, owning features from database schema and APIs through to responsive interfaces and deployment. Currently focused on multi-tenant architecture, AI integrations, and retrieval-based applications.',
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
        'Built HRMS and marketing features in React and Next.js, with Zustand, Redux Toolkit, and TanStack Query managing client and server state.',
        'Integrated REST APIs across product modules and translated Figma flows into responsive interfaces.',
        'Worked directly with designers and backend developers to ship features across two product lines.',
      ],
    },
    {
      company: 'G-Next Myanmar',
      role: 'React / Next.js Developer',
      period: 'May 2024 – January 2026',
      bullets: [
        'Joined as a PHP developer and transitioned into React and Next.js development as platform requirements shifted, continuing to contribute across both stacks.',
        'Built social features for a hybrid e-commerce and social platform, including newsfeeds, infinite scrolling, and scroll restoration.',
        'Developed NestJS APIs for real-time notifications and user blocking/unblocking.',
        'Converted Figma designs into responsive interfaces and refactored shared components to improve frontend performance.',
        'Collaborated with designers, backend engineers, and colleagues from different cultural and professional backgrounds.',
      ],
    },
    {
      company: 'Host Myanmar',
      role: 'Junior Developer',
      period: 'September 2023 – April 2024',
      bullets: [
        'Built salary, attendance, and invoicing modules for a Laravel HR platform, including database design and CSV/PDF import-export.',
        'Delivered delivery-management features with Filament and Livewire, plus PDF invoice export, and contributed to ERP, accounting, and LMS modules.',
        'Maintained NGO-facing applications and built responsive company portfolio templates with HTML, PHP, CSS, and Bootstrap.',
        'Worked directly with customers to map real business workflows into software requirements.',
      ],
    },
  ] satisfies ResumeExperience[],
  projects: [
    {
      name: 'Journey Edu',
      description:
        'Multi-tenant learning management system where each school works inside an isolated tenant, covering courses, classes, enrollments, content assets, announcements, schedules, role-based access, and subscription billing. Built with Next.js, NestJS, PostgreSQL, Drizzle ORM, and Cloudflare R2, deployed with Docker on AWS Lightsail with the frontend on Vercel. Worked across the frontend, API, and asset storage.',
      link: 'https://journey-edu.com/',
    },
    {
      name: 'Shay Saung',
      description:
        'Multi-tenant, multi-branch restaurant platform with QR table ordering, digital menus, bill viewing, reports, inventory, and staff roles. QR orders notify the restaurant side in real time over NestJS server events, so incoming orders appear as they are placed. Built with Next.js, NestJS, PostgreSQL, and Drizzle ORM.',
      link: 'https://www.shay-saung.com/',
    },
    {
      name: 'RAG Sourcebook',
      description:
        'Document Q&A application that splits .txt and .md files into overlapping chunks, embeds them locally with MiniLM, and retrieves passages from PostgreSQL using pgvector cosine similarity. Answers are generated only from the retrieved context, and the app abstains when nothing passes the relevance threshold. Hono API on Node, LangChain.js, an MCP endpoint, and a React client.',
      link: 'https://rag-sourcebook-client.vercel.app/',
      source: 'https://github.com/YanMyoAungg/rag-sourcebook-client',
    },
  ] satisfies ResumeProject[],
  skills: [
    {
      label: 'Languages',
      items: ['TypeScript', 'JavaScript', 'PHP', 'Python', 'Go', 'SQL'],
    },
    {
      label: 'Frontend',
      items: [
        'React',
        'Next.js',
        'Angular',
        'Tailwind CSS',
        'TanStack Query',
        'Redux Toolkit',
        'Zustand',
      ],
    },
    {
      label: 'Backend',
      items: ['Node.js', 'NestJS', 'Express.js', 'Laravel', 'Livewire'],
    },
    {
      label: 'Data',
      items: [
        'PostgreSQL',
        'MySQL',
        'SQLite',
        'MongoDB',
        'Drizzle ORM',
        'Prisma',
      ],
    },
    {
      label: 'Infrastructure',
      items: [
        'Docker',
        'Git',
        'GitHub Actions',
        'CI/CD',
        'AWS',
        'DigitalOcean',
        'Render',
        'Vercel',
        'Cloudflare',
      ],
    },
    {
      label: 'AI',
      items: [
        'RAG',
        'LangChain.js',
        'MCP',
        'LLM orchestration',
        'AI integrations',
      ],
    },
  ],
  education: [
    {
      institution: 'NCC Education',
      program: 'Level 4 and Level 5 Diplomas in Computing',
      period: '2024 – 2026',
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
