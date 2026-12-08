# marqlott.dev

The personal portfolio of Marq Lott: a single static page with no build step and no dependencies. Live at **https://marqlott.dev**.

## What's on the page

- **Hero:** intro with a profile photo in a tilted window, and a murmuration of birds that gathers into the "ml" monogram.
- **About** and **Stack.**
- **Projects:**
  - Featured projects are shown as mock app windows with a tabbed screenshot gallery: a browser window with a live URL bar for Mail Pilot, iPhone mockups for SafeHaven.
  - The rest are listed as cards.
- **Experience:** a timeline.
- **Contact:** links to GitHub, LinkedIn and the résumé.

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Page markup and the static sections |
| `css/site.css` | All styles |
| `js/data.js` | Content: the `projects` and `experiences` lists |
| `js/site.js` | Renders projects and the timeline from `data.js`, runs the galleries, sets the résumé link |
| `js/flock.js` | The bird murmuration drawn on `<canvas data-flock>` |
| `resources/images/` | Profile photos, icons and favicon |
| `resources/images/projects/` | Project screenshots and mockups |

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Common edits

### Résumé link

Change `RESUME_URL` at the top of `js/site.js`. Every résumé button uses it.

### Add or edit a project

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

Screenshots go in `resources/images/projects/`, as `.webp` where possible. Keep every shot in one gallery the same size so the window doesn't jump between tabs. Cross out emails, phone numbers and keys before adding a screenshot.

### Experience

Edit the `experiences` list in `js/data.js`. Each entry has `date`, `role`, `place` and `blurb`.

## Deployment

Hosted on Cloudflare Workers as the `marqlo-c-github-io` app, which builds automatically from `main`:

- A merge to `main` goes live in about a minute.
- `www.marqlott.dev` redirects to the root domain.
- Pull requests get a Cloudflare build check, but no preview link while the workers.dev URL is turned off.

The interactive N-Body lab lives in its own repo, [nbody-lab](https://github.com/Marqlo-C/nbody-lab), and is served at nbody.marqlott.dev.
