# Editing and deploying marqlott.dev

Notes for maintaining the site. For what the site is and how to run it, see the [README](../README.md).

## Résumé link

Change `RESUME_URL` at the top of `js/site.js`. Every résumé button uses it.

## Add or edit a project

Edit the `projects` list in `js/data.js`. List order is display order.

- **Basic fields:** `title`, `summary`, `tags`.
- **Optional links:**
  - `link`: the repo
  - `liveLink`: the live site
  - `demo`: shows a "Try it live" button
- **Featured project:** add `featured: true` and a `shots` list. Each shot has a `label` (the tab name) and one of the following:
  - `src`, an image, plus an optional `path` shown in the browser window's URL bar
  - `phones`, up to three phone screenshots, plus `captions`
  - `photo`, a full-bleed image, plus an optional `headline`, `icons` and `tagline` laid over it
- **Browser window:** set `browser: true` and `windowTitle` to show the project in a browser window with a URL bar.
- **Card media strip** (non-featured projects), set with `media`:
  - `{ kind: "image", src, alt }`: a screenshot
  - `{ kind: "video", src, poster, alt }`: a muted clip that plays on hover. Add `pixel: true` for pixel art, `fit: "contain"` to letterbox instead of crop.
  - `{ kind: "sql" | "inject" | "covert" | "manim" | "aero" }`: one of the built-in illustrations in `js/site.js` (`STRIPS`)
- **Card extras:** `chip` shows a short stat pill under the title; `spark` (SVG polyline points in a 120×26 box) draws a small line chart beside it.

Screenshots and clips go in `resources/images/projects/`, as `.webp` and `.mp4` where possible. The strip is 140px tall and about 3.9:1, so crop media to that shape. Keep clips short (3 to 10 seconds), silent, and under about 200 KB. Keep every shot in one gallery the same size so the window doesn't jump between tabs. Cross out emails, phone numbers and keys before adding a screenshot.

## Experience

Edit the `experiences` list in `js/data.js`. Each entry has `date`, `role`, `place` and `blurb`.

## Deployment

Hosted on Cloudflare Workers as the `marqlo-c-github-io` app, which builds automatically from `main`:

- A merge to `main` goes live in about a minute.
- `www.marqlott.dev` redirects to the root domain.
- Pull requests get a Cloudflare build check, but no preview link while the workers.dev URL is turned off.
