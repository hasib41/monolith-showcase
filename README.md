# MONOLITH

> A drifting **3D coverflow gallery** of six impossible monuments. Drag, scroll, or let it glide.

MONOLITH is a single-page, interaction-driven showcase built with **Vite** and **vanilla JavaScript** — no framework. A horizontal coverflow deck rotates six monuments in 3D space; you can fling it with inertia (drag), scroll it, click the arrows, jump via the tick rail, or use the arrow keys. It respects `prefers-reduced-motion` and is keyboard-navigable.

## Tech stack

- **[Vite](https://vitejs.dev/)** — dev server & build tool
- **[GSAP](https://gsap.com/)** with the **Observer** and **Inertia** plugins — all motion, drag/inertia, and the 3D transforms
- **Vanilla JS + CSS** — no framework, no backend
- Fonts: **Syne** + **Manrope** (loaded from Google Fonts)

## Prerequisites

- **[Node.js](https://nodejs.org/) 18 or newer** (developed on Node 24)
- npm (ships with Node)

## Quick start

```bash
# 1. Clone
git clone <your-repo-url> monolith
cd monolith

# 2. Install dependencies
npm install

# 3. Start the dev server (hot-reloads on save)
npm run dev
```

Vite prints a local URL (default **http://localhost:5173**) — open it in your browser.

## Available scripts

| Command           | What it does                                              |
| ----------------- | -------------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with hot-reload                |
| `npm run build`   | Production build → `dist/`                               |
| `npm run preview` | Serve the built `dist/` locally to verify the build      |

## How to interact

- **Drag** the deck left/right and release to fling it with inertia
- **Scroll** (wheel / trackpad) to move through the monuments
- **Arrow keys** ← / → to step
- Click the **‹ ›** buttons or the **tick rail** to jump to any monument

## Project structure

```
monolith/
├── index.html              # Single entry point (markup for the deck, captions, controls)
├── vite.config.js          # Vite config (set `base` here if deploying under a sub-path)
├── package.json
├── src/
│   ├── monolith.css        # All styling + design tokens (:root)
│   └── monolith.js         # Coverflow engine: GSAP Observer + Inertia, 3D transforms
└── public/                 # Served as-is from the web root (/photos, /textures, /favicon.png)
    ├── favicon.png
    ├── textures/
    │   └── grain.png       # Film-grain overlay
    └── photos/
        └── monolith/       # The six monument images
            ├── arcade.jpg
            ├── spire.jpg
            ├── steps.jpg
            ├── pavilion.jpg
            ├── monolith.jpg
            └── causeway.jpg
```

Anything in `public/` is copied verbatim to the build root, so it's referenced with absolute paths (`/photos/monolith/arcade.jpg`, `/textures/grain.png`). Source CSS/JS in `src/` is referenced from `index.html` and bundled by Vite.

### Adding or swapping a monument

Each monument is one `<article class="card">` in `index.html`. To swap an image, drop a new file in `public/photos/monolith/` and update the card's `src`, the `card__reflect` background URL, and the `data-title` / `data-place` / `data-blurb` / `data-accent` attributes. The caption and tick rail update automatically from those data attributes — the deck reads them at startup.

## Deployment

The build is fully static — host `dist/` on any static host (Netlify, Vercel, GitHub Pages, S3, …):

```bash
npm run build      # outputs to dist/
npm run preview    # optional: verify the production build locally
```

Deploying under a **sub-path** (e.g. GitHub Pages at `/monolith/`)? Set `base` in [`vite.config.js`](vite.config.js):

```js
export default defineConfig({ base: '/monolith/' })
```

## License

MIT
