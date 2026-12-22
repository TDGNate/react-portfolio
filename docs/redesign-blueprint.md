# Redesign blueprint (December 2026)

The plan every page and every contributor works from. If code and this file
disagree, fix one of them.

## The idea: one part, four ways

Nate went web dev, then game dev, then computer science, then mechanical
engineering. The site shows that with a single object that changes medium as you
scroll: a flat `<div>`, a game block, a graph, a dimensioned gear. That object
(`src/lib/part.js`) is the site's visual language. It draws the About scene, the
meshed gears behind the portrait, and the artwork for project categories that
have no screenshot. No stock decoration anywhere else.

## What was wrong

| Problem | Fix |
| --- | --- |
| 15.6 MB of GIFs on /projects | H.264 loops plus WebP posters (1.1 MB), fetched only near the viewport |
| Hero re-rendered React on every mouse move | CSS variables from a loop that parks when settled |
| Blur filters on ten drifting blobs, cut off with hard edges | Full-bleed radial gradients, no filter |
| Backdrop blur on every card and pill | Real glass on the nav and hero frame only |
| Light mode: invisible timeline dots, white pills on white | CSS-variable themes, contrast checked in both |
| White text on the sky end of the button gradient (about 2:1) | Solid violet fill |
| Theme flashed light before React loaded | Theme set in `index.html` before first paint |
| Unknown URLs rendered an empty page | A real 404 route |
| Back button always jumped to the top | Scroll position restored |
| Makullveny shown as a stretched 256px icon | Real product screens |

## Looks generated: do not do this

- Uppercase tracked eyebrow above every heading
- Three equal cards in a row; the same card repeated down a page
- Pills for everything; an icon in a rounded square above a heading
- Violet-to-blue gradient fills or gradient text
- Glass on content cards; coloured glow shadows
- Inter, Space Grotesk, Roboto; monospace used for flavour
- Every block fading up the same way
- Em dashes, slogans in threes, invented numbers or claims

## Foundations

- **Type:** Mona Sans variable (weight 400 to 700, width 100 to 118%), one
  self-hosted 41 KB file. Headings use `.display`: weight 640, width 114%, tight.
  Body is 17px and 1.65. Steps between levels are large.
- **Colour:** near-black violet or cool paper. Violet is the one accent. Sky is
  only for the second gear and small technical marks. Screenshots supply the rest.
- **Tokens:** `src/styles/global.css`, as CSS variables on `[data-theme]`.
  Components never read theme values in JavaScript, except the canvas.
- **Width:** `.wrap` (1240px). **Section rhythm:** `.section`.
- **Radius:** 18px media, 12px small, full for buttons. Nested radii subtract.

## Motion

- `--ease-out: cubic-bezier(.23,1,.32,1)` for arrivals,
  `--ease-in-out: cubic-bezier(.77,0,.175,1)` for movement on screen.
- Hover 150 to 250ms, press `scale(.97)` at 160ms, reveals 700ms at most,
  stagger 40 to 70ms.
- Animate transform, opacity and clip-path only.
- Scroll-linked work uses `useScrollProgress`; it sleeps when nothing moves.
- One idea per section: hero assembles, About transforms, Projects uncover,
  Skills respond, Faith dawns, Contact stays still.
- Hover transforms sit inside `@media (hover:hover) and (pointer:fine)`.
- `prefers-reduced-motion`: content is visible at once, no movement, no autoplay.

## Budgets

- Idle under 5ms of main thread per second on every page
- First load of `/` under 400 KB; `/projects` under 700 KB before scrolling
- No layout shift: every image and video has a set aspect ratio
- No horizontal overflow from 320px to 1920px
- WCAG AA text contrast in both themes; full keyboard use; visible focus

## Work split

| Stream | Files | Owner |
| --- | --- | --- |
| Foundation, nav, hero, About scene | `global.css`, `lib/`, `hooks/`, `ui.jsx`, `Nav`, `Hero`, `About` | lead |
| A. Projects page | `pages/Projects.jsx`, `styles/projects-page.css` | agent |
| B. Home projects and skills | `sections/ProjectsPreview.jsx`, `sections/Skills.jsx`, `styles/home-work.css` | agent |
| C. Faith, contact, footer, 404 | `sections/Faith.jsx`, `sections/Contact.jsx`, `SiteFooterMark.jsx`, `pages/NotFound.jsx`, `styles/closing.css` | agent |
| Review, performance, release | everything | lead |

Rules: touch only your files, commit small and often, check your work in dark,
light, 390px and 1440px before calling it done.

## Screen sizes

Checked at 320, 360, 390, 768, 1024, 1280, 1440, 1920 and 2560 wide, plus a phone
on its side (844 by 390). `--wrap` and the type scale hold on laptops and keep
growing on large monitors. Short landscape screens keep the two-column layouts.
