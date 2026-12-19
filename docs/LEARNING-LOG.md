# Learning Log

## Session 1 — 2026-11-15 · Design + new Windows machine setup

**Built**
- 5 design directions on a canvas → chose E (Concrete Lounge) + black late-night mode
- Interactive prototypes: draggable windows, cursor label, mixer, tip-off boot, mobile
- Set up new Windows dev machine; scaffolded Next.js app `kai-os`

**Why**
- Explored designs visually before coding: cheap to change a design, expensive to change code
- Team + recruiter review → 7 fixes (URLs, mobile, plain labels, calmer motion,
  resume/contact, CLEB demo logins, proof over counts)

**Concepts learned**
- Concept vs aesthetic are separate axes (D = idea, B = look → E combines them)
- UI = function of state (night: true/false swaps the whole palette)
- Drag = pointer down (remember start) → move (add the change) → up (release)
- ADRs: write down WHY a decision was made, not just what
- PATH = list of folders Windows searches for commands; terminals copy it on open → restart after installs
- User vs Machine PATH; add with [Environment]::SetEnvironmentVariable, not setx
- PowerShell execution policy blocks scripts like npx.ps1 → RemoteSigned for CurrentUser

**Commands**
- `winget install OpenJS.NodeJS.LTS` / `Git.Git` — install tools
- `git config --global user.name/user.email` — identity on every commit (match GitHub)
- `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` — allow local scripts
- `npx create-next-app@latest kai-os ...` — scaffold the app
- `npm run dev` — run locally at localhost:3000

**Next**
- Menu bar + day/night toggle (first real component)

## Session 2 — 2026-11-15 · Menu bar + day/night theme

**Built**
- MenuBar component (KAI OS block, tagline, Resume link)
- ThemeToggle: switches day ↔ late night, remembers choice
- Fonts via next/font (Archivo + IBM Plex Mono)
- VS Code Tailwind settings

**Why**
- Theme as CSS variables → one attribute flip recolors the whole site, no React re-render
- Head script sets theme before paint → no white flash for night-mode visitors
- Fonts bundled at build → no waiting on Google Fonts

**Concepts learned**
- CSS variables (`--bg`, `--ink`) + `[data-theme="night"]` override
- Tailwind v4 `@theme inline` turns variables into classes (`bg-panel`, `text-ink`)
- Server components (default, no JS shipped) vs client components (`"use client"`, for clicks/state)
- `useState` + `useEffect`: read the theme once after the page loads
- `localStorage` saves small preferences in the browser
- Editor warnings ≠ build errors

**Commands**
- `mkdir` / `New-Item` — create folders/files in PowerShell
- `git log --oneline` — view commit history

**Next**
- projects.ts (data file), then the Window component

“Union types + optional fields (?) — TypeScript catches bad data before runtime.”
## Session 3 - 2026-12-18 - Recruiter work page

**Built**
- Added `/work`, a direct recruiter view of projects, skills, and contact links
- Added a desktop menu link to `/work`
- Moved skills and contact links into `src/lib/portfolio.ts` for use by the page and desktop apps
- Added page and Open Graph metadata; removed links to the missing resume and placeholder LinkedIn page

**Why**
- Recruiters can scan the work without using the desktop interaction model
- Shared data keeps the Skills and About apps consistent with `/work`
- Metadata helps browsers and link previews describe the page before it is opened

**Concepts learned**
- App Router pages can export a server-side Metadata object for title, description, and Open Graph tags
- A shared typed data module keeps multiple views consistent without duplicating content
- Use only links to real resources; a missing PDF or placeholder profile is a broken contact path

**Files touched**
- `src/lib/portfolio.ts`, `src/app/work/page.tsx`
- `src/components/apps/SkillsApp.tsx`, `src/components/apps/AboutApp.tsx`
- `src/components/os/MenuBar.tsx`, `README.md`
- `docs/LEARNING-LOG.md`, `docs/decisions/0004-shared-portfolio-data.md`

**Key decision**
- Keep projects in `projects.ts`; put skills and contact details together in `portfolio.ts`, because they describe Kai and appear in multiple views.

**Next**
- Check `/work` by keyboard, at mobile width, and in night mode; verify project and contact links.
