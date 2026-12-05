import type { ReactNode } from 'react';
import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiTypescript,
  SiJavascript,
  SiPhp,
  SiGo,
  SiPython,
  SiNodedotjs,
  SiNestjs,
  SiLaravel,
  SiExpress,
  SiTailwindcss,
  SiTanstack,
  SiRedux,
  SiZod,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiPrisma,
  SiDocker,
  SiVercel,
  SiGithubactions,
  SiRender,
  SiCloudflare,
  SiDigitalocean,
  SiNeon,
  SiLangchain,
} from 'react-icons/si';
import {
  Bot,
  Braces,
  Cloud,
  Code2,
  Database,
  Sparkles,
  Waypoints,
  Workflow,
} from 'lucide-react';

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
      { name: 'Go', icon: <SiGo size={14} /> },
      { name: 'Python', icon: <SiPython size={14} /> },
      { name: 'SQL', icon: <Database size={14} strokeWidth={2.5} /> },
    ],
  },
  {
    label: 'Frameworks & Libraries',
    color: 'blue',
    items: [
      { name: 'React', icon: <SiReact size={14} /> },
      { name: 'Next.js', icon: <SiNextdotjs size={14} /> },
      { name: 'Angular', icon: <SiAngular size={14} /> },
      { name: 'Node.js', icon: <SiNodedotjs size={14} /> },
      { name: 'NestJS', icon: <SiNestjs size={14} /> },
      { name: 'Express.js', icon: <SiExpress size={14} /> },
      { name: 'Laravel', icon: <SiLaravel size={14} /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss size={14} /> },
      { name: 'TanStack Query', icon: <SiTanstack size={14} /> },
      { name: 'Zustand', icon: <Code2 size={14} strokeWidth={2.5} /> },
      { name: 'Redux Toolkit', icon: <SiRedux size={14} /> },
      { name: 'Zod', icon: <SiZod size={14} /> },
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
      {
        name: 'Drizzle ORM',
        icon: <Database size={14} strokeWidth={2.5} />,
      },
    ],
  },
  {
    label: 'AI & Automation',
    color: 'pink',
    items: [
      { name: 'RAG', icon: <Sparkles size={14} strokeWidth={2.5} /> },
      { name: 'MCP', icon: <Waypoints size={14} strokeWidth={2.5} /> },
      { name: 'LangChain.js', icon: <SiLangchain size={14} /> },
      {
        name: 'Agentic Development',
        icon: <Bot size={14} strokeWidth={2.5} />,
      },
      {
        name: 'Agentic workflows',
        icon: <Workflow size={14} strokeWidth={2.5} />,
      },
      {
        name: 'Context engineering',
        icon: <Braces size={14} strokeWidth={2.5} />,
      },
    ],
  },
  {
    label: 'DevOps & Cloud',
    color: 'blue',
    items: [
      { name: 'Docker', icon: <SiDocker size={14} /> },
      { name: 'GitHub Actions', icon: <SiGithubactions size={14} /> },
      { name: 'AWS', icon: <Cloud size={14} strokeWidth={2.5} /> },
      { name: 'DigitalOcean', icon: <SiDigitalocean size={14} /> },
      { name: 'Neon Postgres', icon: <SiNeon size={14} /> },
      { name: 'Render', icon: <SiRender size={14} /> },
      { name: 'Vercel', icon: <SiVercel size={14} /> },
      { name: 'Cloudflare', icon: <SiCloudflare size={14} /> },
    ],
  },
];
