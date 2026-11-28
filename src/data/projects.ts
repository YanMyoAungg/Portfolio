export type Project = {
  id: string;
  number: string;
  name: string;
  type: string;
  description: string;
  story?: string;
  role: string;
  technologies: { name: string; color: 'coral' | 'blue' | 'yellow' | 'pink' | 'white' }[];
  githubUrl?: string;
  liveUrl?: string;
  isFeatured?: boolean;
  image?: { src: string; alt: string; width: number; height: number };
  accent: 'coral' | 'blue' | 'yellow' | 'pink';
};

export const projects: Project[] = [
  {
    id: 'journey-lms',
    number: '01',
    name: 'Journey LMS',
    type: 'Multi-tenant SaaS',
    description:
      'A multi-tenant learning management system for modern online education, with modular organization and tenant-aware data management.',
    role: 'Full-stack development',
    technologies: [
      { name: 'Next.js', color: 'blue' },
      { name: 'NestJS', color: 'coral' },
      { name: 'PostgreSQL', color: 'yellow' },
      { name: 'Drizzle ORM', color: 'yellow' },
      { name: 'Cloudflare R2', color: 'pink' },
    ],
    liveUrl: 'https://staging.journey-edu.com/',
    isFeatured: true,
    image: {
      src: '/journey-edu-lms-preview.png',
      alt: 'Journey LMS dashboard preview',
      width: 2940,
      height: 1592,
    },
    accent: 'coral',
  },
  {
    id: 'bcl-fish',
    number: '02',
    name: 'BCL Fish',
    type: 'Social commerce',
    description:
      'A hybrid social media and e-commerce platform combining community interaction with product discovery and online commerce, built while working at G-Next.',
    role: 'G-Next full-stack work',
    technologies: [
      { name: 'React', color: 'blue' },
      { name: 'Next.js', color: 'blue' },
      { name: 'NestJS', color: 'coral' },
      { name: 'REST APIs', color: 'yellow' },
    ],
    liveUrl: 'https://www.bcl.fish/',
    isFeatured: true,
    accent: 'blue',
  },
  {
    id: 'shay-saung',
    number: '03',
    name: 'Shay Saung',
    type: 'POS & online store',
    description:
      'A business management platform for restaurants and online stores, combining POS dashboards, QR ordering, menu management, billing, branch controls, reports, inventory, and staff roles.',
    role: 'Full-stack product development',
    technologies: [
      { name: 'TypeScript', color: 'blue' },
      { name: 'Next.js', color: 'blue' },
      { name: 'PostgreSQL', color: 'yellow' },
      { name: 'REST APIs', color: 'coral' },
    ],
    liveUrl: 'https://www.shay-saung.com/',
    isFeatured: true,
    accent: 'yellow',
  },
  {
    id: 'rag-sourcebook',
    number: '04',
    name: 'RAG Sourcebook',
    type: 'AI knowledge base',
    description:
      'Upload .txt or .md documents, store and index their content in Neon Postgres, use vector search to retrieve relevant passages, and answer questions grounded in the uploaded sources.',
    role: 'RAG & full-stack implementation',
    technologies: [
      { name: 'RAG', color: 'pink' },
      { name: 'Neon', color: 'blue' },
      { name: 'PostgreSQL', color: 'yellow' },
      { name: 'Vector search', color: 'coral' },
      { name: 'LLMs', color: 'pink' },
    ],
    liveUrl: 'https://rag-sourcebook-client.vercel.app/',
    isFeatured: true,
    accent: 'pink',
  },
  {
    id: 'bookmark-graveyard',
    number: '05',
    name: 'Bookmark Graveyard Bot',
    type: 'Telegram utility',
    description:
      'A Telegram bot for saving useful links and scheduling reminders, designed for readers who discover articles across social communities and want to revisit them later.',
    story:
      'Built to help people in Myanmar save useful Facebook links and turn scattered bookmarks into reminders they can act on.',
    role: 'Independent project',
    technologies: [
      { name: 'Node.js', color: 'coral' },
      { name: 'TypeScript', color: 'blue' },
      { name: 'Telegram API', color: 'blue' },
    ],
    githubUrl: 'https://github.com/YanMyoAungg/bookmark-graveyard-bot',
    accent: 'blue',
  },
];

export const githubUrl = 'https://github.com/YanMyoAungg';
