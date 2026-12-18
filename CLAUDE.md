# CLAUDE.md — Kai OS

Instructions for any coding agent (Claude Code, Codex) working in this repo.
Read this fully before starting a task.

## About the project
Kai OS is Kai's portfolio site, built as an "OS desktop": a boot sequence leads
to a desktop where projects open as draggable windows, plus a dock, menu bar
and Terminal app. It also has hobby apps (Kitchen, Bar, Studio, Court).
It must also offer a plain "just see my work" view for recruiters.

- Repo: github.com/khaidavis/kai-os
- Deploy target: Vercel
- Owner: Kai (a computing student). **This repo is a learning project as well as a portfolio.**

## Stack
<!-- Kai: confirm these against package.json and fix anything wrong -->
- Next.js (App Router) + TypeScript + Tailwind CSS
- Node 20+

## Design rules
- Brutalist visual direction.
- Night mode is **black**, never brown.
- Interaction reference: crency.agency. Use it when building anything interactive.
- Respect `prefers-reduced-motion`. Keep visible focus states. Make every window and app keyboard-accessible.

## How to work with Kai (most important)
1. **Plan first.** Before writing code, state in a few lines what you will change, which files you'll touch, and why. Wait for approval on anything non-trivial.
2. **Teach as you go.** After each change, explain the reasoning: which pattern you used and why, and what the alternative was. Kai must be able to explain every line in an interview.
3. **Kai writes the core logic.** For the window manager (open/close/focus/drag/z-index state), guide and review rather than writing it outright, unless Kai asks you to.
4. **Small changes.** One feature per task or branch. No sweeping refactors unless asked.
5. **Ask when unsure.** Don't guess at requirements, design choices or file locations.

## Code conventions
- Components: `src/components/`, PascalCase file names, one component per file.
- Apps/windows: `src/apps/<AppName>/`.
- Shared state and hooks: `src/lib/` and `src/hooks/`.
- Use TypeScript strictly: no `any` without a comment explaining why.
- Use Tailwind for styling. Shared values (colors, spacing) go in the Tailwind config, not as one-off hex codes.
- Match the existing patterns in the codebase before introducing a new one.

## Security and safety
- **Never** commit secrets. Env vars go in `.env.local` (gitignored); document their names in `.env.example`.
- Before adding any new dependency, say why it's needed and confirm that it's a real, maintained package. Prefer no new dependency.
- Never run destructive commands (`rm -rf`, `git push --force`, `git reset --hard`) without asking.
- Sanitize anything rendered from external or user input. No `dangerouslySetInnerHTML` without a stated reason.

## Testing
- Run `npm run build` and `npm run lint` before saying a task is done.
- If you add a test, prove that it can fail (break the code briefly and confirm that it fails).

## Documentation (required)
Kai wants everything documented as it's built.
- After each completed task, append an entry to `docs/LOG.md`: date, what changed, files touched, key decision and why, what Kai should learn from it.
- Update `README.md` when setup steps, features or env vars change.

## Merge checklist
Confirm every item before a change is merged:
- [ ] Kai can explain every change
- [ ] Build and lint pass, and CI is green
- [ ] No secrets in the diff
- [ ] New dependencies justified and verified
- [ ] Tested by hand in the browser (desktop, mobile, night mode)
- [ ] `docs/LOG.md` updated
