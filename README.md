# alzureiqi.dev

Source for my personal site, **[alzureiqi.dev](https://alzureiqi.dev)**.

## Stack

Plain static HTML, CSS and JavaScript in `site/`, with no build step. Fonts: Newsreader, DM Sans, Geist Mono.

- `site.js` injects the nav, footer and theme toggle (light, dark, paper) on every page.
- `paint.js` draws the Home hero landscape; `plates.js` draws the project line drawings.
- `experience/`, `projects/` and `about/` hold redirects from the old site's URLs.

## Development

```bash
python3 -m http.server 8000 -d site   # http://localhost:8000
```

Design notes: `docs/design/design-direction.md`. The day job appears only as "MLOps / AIOps @ Mobility Global"; no team details, dates, or duties.

## Deploy

Pushing to `main` publishes `site/` to GitHub Pages (`.github/workflows/deploy.yml`).
