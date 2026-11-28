import type { ReactNode } from 'react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiPhp,
  SiNodedotjs,
  SiNestjs,
  SiLaravel,
  SiExpress,
  SiTailwindcss,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiPrisma,
  SiDocker,
  SiVercel,
  SiGithubactions,
  SiRender,
  SiCloudflare,
} from 'react-icons/si';
import { Cloud, Database } from 'lucide-react';

export type TechCategory = {
  label: string;
  color: 'coral' | 'blue' | 'yellow' | 'pink' | 'white';
  items: { name: string; icon?: ReactNode }[];
};

export const techCategories: TechCategory[] = [
  {
    label: 'Languages',
    color: 'coral',
    items: [
      { name: 'TypeScript', icon: <SiTypescript size={14} /> },
      { name: 'JavaScript', icon: <SiJavascript size={14} /> },
      { name: 'PHP', icon: <SiPhp size={14} /> },
      { name: 'SQL' },
    ],
  },
  {
    label: 'Frameworks & Libraries',
    color: 'blue',
    items: [
      { name: 'React', icon: <SiReact size={14} /> },
      { name: 'Next.js', icon: <SiNextdotjs size={14} /> },
      { name: 'Node.js', icon: <SiNodedotjs size={14} /> },
      { name: 'NestJS', icon: <SiNestjs size={14} /> },
      { name: 'Express.js', icon: <SiExpress size={14} /> },
      { name: 'Laravel', icon: <SiLaravel size={14} /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss size={14} /> },
      { name: 'TanStack Query' },
      { name: 'Zustand' },
      { name: 'Zod' },
    ],
  },
  {
    label: 'Databases & ORMs',
    color: 'yellow',
    items: [
      { name: 'PostgreSQL', icon: <SiPostgresql size={14} /> },
      { name: 'MySQL', icon: <SiMysql size={14} /> },
      { name: 'MongoDB', icon: <SiMongodb size={14} /> },
      { name: 'Prisma', icon: <SiPrisma size={14} /> },
      { name: 'Drizzle ORM', icon: <Database size={14} strokeWidth={2.5} /> },
      { name: 'pgvector' },
    ],
  },
  {
    label: 'AI & Data',
    color: 'pink',
    items: [
      { name: 'RAG' },
      { name: 'MCP' },
      { name: 'LangChain.js' },
      { name: 'Neon Postgres' },
    ],
  },
  {
    label: 'DevOps & Cloud',
    color: 'blue',
    items: [
      { name: 'Docker', icon: <SiDocker size={14} /> },
      { name: 'GitHub Actions', icon: <SiGithubactions size={14} /> },
      { name: 'AWS', icon: <Cloud size={14} strokeWidth={2.5} /> },
      { name: 'Render', icon: <SiRender size={14} /> },
      { name: 'Vercel', icon: <SiVercel size={14} /> },
      { name: 'Cloudflare', icon: <SiCloudflare size={14} /> },
    ],
  },
];
