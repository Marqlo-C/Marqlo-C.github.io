# marqlott.dev

Marq Lott's personal portfolio: one static page, no build step, no dependencies. Live at **https://marqlott.dev**.

![The top of marqlott.dev: headline, intro and the "ml" murmuration](docs/hero.webp)

## Run it locally

```bash
python3 -m http.server 8000
```

Open http://localhost:8000. Any static file server works; there is nothing to install or compile.

## What's on the page

| Section | What it shows |
| --- | --- |
| Hero | Intro, a profile window, and a canvas murmuration of birds that gathers into the "ml" monogram |
| About, Stack | Short write-ups and the tools used most |
| Projects | Three featured projects (Mail Pilot, SafeHaven, Trashform) as app windows that step through screenshots as you scroll, then a grid of cards. Each card has a media strip, dimmed until hover: a clip that plays only while hovered, a screenshot, or a labeled illustration |
| Experience | A timeline |
| Contact | GitHub, LinkedIn and the résumé |

## How it's put together

| Path | What it holds |
| --- | --- |
| `index.html` | Page markup and the static sections |
| `css/site.css` | All styles |
| `js/data.js` | Content: the `projects` and `experiences` lists |
| `js/site.js` | Renders projects, card media and the timeline from `data.js`; runs the galleries |
| `js/flock.js` | The bird murmuration on `<canvas data-flock>` |
| `resources/images/` | Profile photos, icons, favicon; project screenshots and clips under `projects/` |

Content lives in `js/data.js`, so most changes never touch the markup. How to add a project, set a card's media, change the résumé link, and how deploys work: [docs/editing.md](docs/editing.md).

## Related

The N-Body lab linked from the projects grid is its own repo, [nbody-lab](https://github.com/Marqlo-C/nbody-lab), served at https://nbody.marqlott.dev.
