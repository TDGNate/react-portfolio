# Design guide

The design and performance rules for natemci.com. If the code and this file
disagree, find out which is newer and update the other.

## The idea: one part, four ways

Nate went web dev, then game dev, then computer science, then mechanical
engineering. The site shows that with a single object that changes medium as you
scroll: a flat `<div>`, a game block, a graph, a dimensioned gear. That object
(`src/lib/part.js`) is the site's visual language. It draws the About scene, the
meshed gears behind the portrait, and the artwork for project categories that
have no screenshot. No stock decoration anywhere else.

## Choices to keep, and why

- Project clips are H.264 loops with WebP posters, fetched only near the
  viewport. As GIFs they weighed 15.6 MB.
- Pointer movement drives CSS variables from a loop that parks when settled, so
  the hero never re-renders React on a mouse move.
- Glows are full-bleed radial gradients. Blur filters were slow and cut off with
  hard edges.
- Backdrop blur is real glass, on the nav and hero frame only.
- Buttons are solid violet. White text on a gradient's sky end is about 2:1.
- The theme is set in `index.html` before first paint, so it never flashes.
- Unknown addresses get a real 404 page, and Back restores the scroll position.
- Makullveny is shown with real product screens, not a stretched icon.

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
  Body is 17px on laptops and smaller, growing on large monitors, with a line
  height of 1.65. Steps between levels are large.
- **Colour:** near-black violet or cool paper. Violet is the one accent. Sky is
  only for the second gear and small technical marks. Screenshots supply the rest.
- **Tokens:** `src/styles/global.css`, as CSS variables on `[data-theme]`.
  Components never read theme values in JavaScript, except the canvas.
- **Width:** `.wrap`, 1240px on laptops and wider on large monitors. **Section
  rhythm:** `.section`.
- **Large monitors:** `--sp` grows gaps, corners and padding from 2200px wide.
  `--big` raises the size caps on 4K-class screens. Multiply new fixed sizes by
  them, or they look small next to the type.
- **Radius:** 18px media (`--r-media`, times `--sp`), 12px small (`--r-small`),
  full for buttons. Nested radii subtract.

## Motion

- `--ease-out: cubic-bezier(.23,1,.32,1)` for arrivals,
  `--ease-in-out: cubic-bezier(.77,0,.175,1)` for movement on screen.
- Hover 160 to 320ms, press `scale(.97)` at 160ms (about .94 on small icon
  buttons), reveals 900ms at most, stagger 45 to 60ms.
- Move things with transform and opacity only. Animating clip-path repaints every
  frame and drops frames on a first visit.
- Scroll-linked work uses `useScrollProgress`; it sleeps when nothing moves.
- One idea per section: hero assembles, About transforms, Projects uncover,
  Skills respond, Faith dawns, Contact stays still.
- Hover transforms sit inside `@media (hover:hover) and (pointer:fine)`.
- `prefers-reduced-motion`: content is visible at once, no movement, no autoplay.

## Budgets

- Idle under 5ms of main thread per second on every page
- First load of `/` under 400 KB; `/projects` under 700 KB before scrolling
- No layout shift: every image and video has a set aspect ratio
- No horizontal overflow from 280px to 5120px
- WCAG AA text contrast in both themes; full keyboard use; visible focus

## Screen sizes

Every page has to look right at 280 (a folded phone), 320, 360, 390, 768, 1024,
1280, 1440, 1920, 2560, 3840 and 5120 wide, plus a phone on its side (844 by
390), in light and dark. `--wrap` and the type scale hold on laptops and keep
growing on large monitors. Short landscape screens keep the two-column layouts.
