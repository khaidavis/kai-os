# Kai OS

Kai OS is Kai Davis's portfolio, built as an interactive desktop and a direct,
recruiter-friendly work page.

## Routes

- `/` — interactive desktop with project, About, Skills, and Proof windows
- `/work` — straightforward overview of projects, skills, and contact links
- `/about`, `/skills`, `/proof` — direct links that open the corresponding desktop window
- `/projects/[slug]` — direct project links that open the Projects window

## Stack

- Next.js App Router, React, and TypeScript
- Tailwind CSS
- Zustand for desktop window state
- Node.js 20+

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `npm run build` to
build the app and `npm run lint` to run ESLint.

## Portfolio content

- Projects are in `src/lib/projects.ts`.
- Shared skills and contact links are in `src/lib/portfolio.ts` and feed both
  the desktop apps and `/work` page.

