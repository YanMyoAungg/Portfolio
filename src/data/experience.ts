export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  technologies: string[];
  accent: "coral" | "blue" | "yellow" | "pink";
};

export const experience: ExperienceEntry[] = [
  {
    id: "passiongeek",
    company: "PassionGeek",
    role: "Frontend Developer",
    period: "February 2026 – July 2026",
    description:
      "Building modern frontend applications with React and TypeScript. Collaborating with cross-functional teams to deliver high-quality user interfaces.",
    technologies: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    accent: "coral",
  },
  {
    id: "gnext",
    company: "G-Next",
    role: "React / Next.js Developer",
    period: "May 2024 – January 2026",
    description:
      "Developed and maintained web applications using React and Next.js. Worked on frontend architecture, component design, and API integrations.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    accent: "blue",
  },
  {
    id: "host-myanmar",
    company: "Host Myanmar",
    role: "Junior Developer",
    period: "September 2023 – April 2024",
    description:
      "Built full-stack web applications with Laravel and Livewire. Gained experience with backend development, database design, and server-side rendering.",
    technologies: ["Laravel", "Livewire", "PHP", "MySQL", "JavaScript"],
    accent: "yellow",
  },
];
