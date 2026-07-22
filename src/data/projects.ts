export type Project = {
  id: string;
  name: string;
  description: string;
  story?: string;
  technologies: { name: string; color: 'coral' | 'blue' | 'yellow' | 'pink' | 'white' }[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  accent: 'coral' | 'blue' | 'yellow' | 'pink';
};

export const projects: Project[] = [
  {
    id: 'journey-lms',
    name: 'Journey LMS',
    description:
      'A multi-tenant SaaS learning management system designed for modern online education. Currently in staging.',
    technologies: [
      { name: 'Next.js', color: 'blue' },
      { name: 'NestJS', color: 'coral' },
      { name: 'PostgreSQL', color: 'yellow' },
      { name: 'Drizzle ORM', color: 'yellow' },
      { name: 'TypeScript', color: 'blue' },
      { name: 'Tailwind CSS', color: 'pink' },
      { name: 'Shadcn', color: 'white' },
    ],
    liveUrl: 'https://staging.journey-edu.com/',
    featured: true,
    accent: 'coral',
  },
  {
    id: 'bookmark-graveyard',
    name: 'Bookmark Graveyard Bot',
    description:
      'A Telegram bot that saves links you want to read later and reminds you about them. Built because Facebook — where many Myanmar communities live — lacks a good personal reminder system for saved posts.',
    story:
      'In Myanmar, most online communities center around Facebook. People find useful posts but can\'t always read them immediately. I built this bot to bridge that gap — save a link, get reminded later, never lose a good read.',
    technologies: [
      { name: 'Node.js', color: 'coral' },
      { name: 'TypeScript', color: 'blue' },
      { name: 'Telegram API', color: 'blue' },
    ],
    githubUrl: 'https://github.com/YanMyoAungg/bookmark-graveyard-bot',
    accent: 'blue',
  },
  {
    id: 'claude-code-any-model',
    name: 'Claude Code Any Model',
    description:
      'Use Claude Code with custom models through LiteLLM. One-command setup makes it dead simple to switch between different LLM providers while keeping the Claude Code workflow.',
    story:
      'I wanted the power of Claude Code\'s agentic workflow with the flexibility to use different models for different tasks. This tool bridges that gap with a single curl command.',
    technologies: [
      { name: 'Bash', color: 'yellow' },
      { name: 'LiteLLM', color: 'blue' },
      { name: 'Docker', color: 'pink' },
    ],
    githubUrl: 'https://github.com/YanMyoAungg/claude-code-any-model',
    accent: 'pink',
  },
];

export const githubUrl = 'https://github.com/YanMyoAungg';
