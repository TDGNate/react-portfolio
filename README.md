# Nate McIlvenny: Portfolio

Personal portfolio of **Christian "Nate" McIlvenny**, a creative builder,
former game developer (Unreal Engine and Verse), and mechanical engineering
student at California Baptist University.

**Live:** [natemci.com](https://natemci.com)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## The idea: one part, four ways

Web development, game development, computer science, mechanical engineering.
The site tells that path with a single object that changes as you scroll: a
`<div>`, a game block, a graph, a dimensioned gear. It is drawn on a canvas by
`src/lib/part.js` and reused as artwork elsewhere. Design and performance rules
live in [docs/redesign-blueprint.md](docs/redesign-blueprint.md).

- **Home** (`/`): introduction, About scroll scene, projects preview, skills,
  John 14:6, contact
- **Projects** (`/projects`): Makullveny, the three kinds of work, the coding
  projects with source and live demos where they are still online, highlights
- Anything else shows a 404 page

Light and dark themes follow the system and remember your choice. Motion is
reduced or removed for visitors who ask for that.

## Built with

React 18, React Router 6 and Create React App, with plain CSS and no animation
library.

- **Type:** Mona Sans variable, self-hosted as one subset file in
  `public/fonts/` (licence alongside)
- **Media:** WebP images and posters, silent H.264 loops fetched only near the
  viewport

## Structure

```
src/
  components/   Nav, Reveal, PartCanvas, ProjectMedia, footer, UI primitives
    sections/   the home page sections
  pages/        Home, Projects, NotFound
  data/         portfolio.js, the single source of truth for content
  hooks/        scroll, pointer and title hooks
  lib/          gear geometry and the part drawing
  media/        portrait, Makullveny screens, project shots and loops
  styles/       global.css (tokens, primitives) and one file per area
  theme/        light and dark theme provider
public/         index.html, resume, fonts, sitemap, CNAME, 404.html
archive/        content from before the redesign
```

## Run locally

```bash
npm install
npm start          # http://localhost:3000
```

## Deploy

GitHub Pages with a custom domain (`public/CNAME`). The build copies
`index.html` to `projects.html`, so `/projects` loads directly.
`public/404.html` sends any other address back into the app.

```bash
npm run deploy     # builds, then publishes build/ to the gh-pages branch
```

## Contact

GitHub [TDGNate](https://github.com/TDGNate) · LinkedIn
[christian-mcilvenny](https://www.linkedin.com/in/christian-mcilvenny) ·
Email itsnzte@gmail.com
