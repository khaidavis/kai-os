# 0004 — Shared portfolio data

Date: 2026-12-18 · Status: Accepted

## Context

Skills and contact links appear in both the recruiter work page and the desktop
apps. Keeping separate copies would allow those views to drift out of sync.

## Decision

Keep project records in `src/lib/projects.ts` and define shared skills and
contact links in `src/lib/portfolio.ts`. Both the desktop apps and `/work` read
from those modules.

## Consequences

+ Updates to skills or contact links appear consistently in each view
+ The recruiter page can render directly from typed data as a server component
- Content shared by additional views must be added to the shared module instead
  of being copied into a component
