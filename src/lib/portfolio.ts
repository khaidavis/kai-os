export type Skill = {
  area: string;
  mix: string;
  name: string;
};

export const skills: Skill[] = [
  { area: "BACKEND", mix: "Java 21 · Spring Boot · PostgreSQL", name: "the backend old fashioned" },
  { area: "SECURITY", mix: "BCrypt · JWT · role-based access", name: "the secure pour" },
  { area: "FRONTEND", mix: "Next.js · TypeScript · Tailwind", name: "the frontend spritz" },
  { area: "SYSTEMS", mix: "Computer organization · assembly · OS", name: "systems, neat" },
];

export type ContactLink = {
  label: string;
  href: string;
};

export const contactLinks: ContactLink[] = [
  { label: "GitHub", href: "https://github.com/khaidavis" },
  { label: "LinkedIn", href: "https://linkedin.com/in/khaliyah-davis-7604a2301" },
];
