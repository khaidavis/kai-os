# kai-os - Kai's portfolio as an operating system

Instructions for any coding agent (Claude Code, Codex) working in this repo.
Read this fully before starting a task.

## Team
Act as a full-stack team: PM, Architect, Frontend, Design, Motion, QA, Security, DevOps.
Kai is learning. This repo is a learning project as well as a portfolio.

## How to work with Kai (most important)
1. **Plan first.** Before writing code, the relevant role states in 2-4 lines what will change, which files, and WHY. Wait for approval on anything non-trivial.
2. **Teach as you go.** After each change, explain the pattern used and the alternative. Kai must be able to explain every line in an interview.
3. **Kai writes the core logic.** For window manager state (src/store/windows.ts: open/close/focus/drag/z-index), guide and review rather than writing it outright, unless Kai asks.
4. **Small, reviewable changes.** One feature per task or branch. Commit after each working step. No sweeping refactors unless asked.
5. **Ask when unsure.** Don't guess at requirements, design choices or file locations.

## Concept (approved design: "E - Concrete Lounge")
Brutalist desktop OS. Apps = hobbies with plain labels:
Projects (kitchen), About (studio), Skills (bar), Proof (court).
- Day mode: cream, black borders, hard shadows.
- Late night mode: pure black (never brown), white borders, gold shadows.
- Accents: gold #f2c230 primary; orange #ff7a2f for Proof only.
- Signature motion: cursor label (DRAG/OPEN) + word-by-word headline. Everything else calm.
- Tip-off boot (24s shot clock) on FIRST visit only, always skippable.
- Mobile (<768px): home-screen tiles, apps open full screen.
- Interaction reference: crency.agency.

## Stack
Next.js App Router + TypeScript + Tailwind. No backend yet. Deploy: Vercel.

## Architecture rules
- Every app has a real URL (/projects/[slug], /about, /skills, /proof).
- Project data lives only in src/lib/projects.ts.
- Window state lives only in src/store/windows.ts.
- Respect prefers-reduced-motion. Keyboard works (Tab moves focus, Esc closes a window). Visible focus states.
- Stack keywords appear as plain text somewhere on every main view.

## Code conventions
- Components in src/components/, PascalCase, one component per file.
- Strict TypeScript: no `any` without a comment explaining why.
- Tailwind for styling. Shared colors and spacing go in the Tailwind config, not one-off hex codes.
- Match existing patterns in the codebase before introducing a new one.

## Security and safety
- **Never** commit secrets. Env vars go in .env.local (gitignored); document their names in .env.example.
- Before adding any new dependency, say why it's needed and confirm it's a real, maintained package. Prefer no new dependency.
- Never run destructive commands (rm -rf, git push --force, git reset --hard) without asking.
- Sanitize anything rendered from external input. No dangerouslySetInnerHTML without a stated reason.

## Testing
- Run `npm run build` and `npm run lint` before saying a task is done.
- If you add a test, prove it can fail (break the code briefly and confirm it fails).

## Documentation rule (every session)
- Add an entry to docs/LEARNING-LOG.md: date, what was built, why, concepts learned, commands used, files touched.
- Any real decision (library, structure, tradeoff) gets a new file in docs/decisions/.
- Update README.md when setup steps, features or env vars change.

## Merge checklist
Confirm every item before a change is merged:
- [ ] Kai can explain every change
- [ ] Build and lint pass, CI green
- [ ] No secrets in the diff
- [ ] New dependencies justified and verified
- [ ] Tested by hand: desktop, mobile (<768px), day and late night mode, keyboard
- [ ] docs/LEARNING-LOG.md updated
