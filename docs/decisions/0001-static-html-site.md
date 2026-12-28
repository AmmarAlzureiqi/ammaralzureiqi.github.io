# 0001: Plain static HTML instead of Next.js

Date: 2026-12-28. Status: accepted.

## Context
The 2026 redesign was built as plain HTML mock pages. The site has eight pages, no data, no forms and no logins. Porting it into the Next.js 14 app would mean rewriting a finished design, and the result would still carry a build step and hundreds of npm dependencies.

## Decision
Ship the HTML pages from `site/` directly to GitHub Pages, with no build. Remove the Next.js app from `main`; it remains in git history.

## Consequences
- Each page repeats its own `<head>`. The shared nav, footer and themes come from `site.js`.
- If Notes becomes regular writing, add a small static generator such as Astro then, keeping this design.
- Rollback: revert the merge commit.
