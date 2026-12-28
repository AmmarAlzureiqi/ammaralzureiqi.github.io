# 2026-12-28: Redesign shipped

**Done**
- The v7 design is live at alzureiqi.dev. It's static HTML in `site/`, deployed with no build step (decision 0001).
- The Next.js app is removed from main and stays in git history.
- Deploy run 52325578885 succeeded.
- Checked live:
  - Home, Work, Closebook, the 404 page and the /experience/ redirect all return 200.
  - A missing page returns a real 404 with styling.
  - No console errors.

**Open**
- The 404 copy "You hit the limiter" is left over from an earlier draft. Reword it?
- The old resume PDF is still in git history (see docs/status/decisions.md).
- Closebook: start the real build via kickoff? Awaiting Ammar.
- The local branch `feat/static-site` is merged and can be deleted when Ammar says so.

**Rollback**
- Revert 5d3e0b5 on main and push.
