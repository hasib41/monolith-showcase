import { defineConfig } from 'vite'

// Single-page Vite app. `index.html` at the root is the entry point and
// everything in `public/` is served from the web root (`/photos/...`,
// `/textures/...`, `/favicon.png`). Set `base` if you deploy under a
// sub-path (e.g. GitHub Pages: base: '/monolith/').
export default defineConfig({
  base: '/',
})
