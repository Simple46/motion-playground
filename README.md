# Motion Playground

An interactive studio for modern web animation. Explore it, theme it, copy it.

![Motion Playground demo](docs/demo.gif)

"liveUrl": "https://motion-playground-opal.vercel.app/",

## Modules

- **Showcase**: hero, micro-interactions, scroll motion, layout transitions, loading states, drag and physics, and a reduced-motion control. A floating switcher changes the motion personality live.
- **Theme studio**: pick or create palettes and font pairs, choose a motion personality, check contrast, and export Tailwind, Motion and font code.
- **Components**: themed React components with live demos, explanations and the real source code.
- **Templates**: full landing pages (SaaS, portfolio, event) built from the kit, with a desktop/mobile preview and one-click export of every file.
- **Spring playground**: tune stiffness, damping and mass, see the real spring curve and stats, preview the motion live and copy the values.
- **Offline game**: a small runner game that appears when the connection drops. The app is a PWA, so it opens offline too.
- **Studio**: a website builder for business owners. Pick a starter, add pages and a menu, edit sections (including pricing, questions and counting numbers), choose animations, preview on phone and desktop, then download a plain HTML website with a deploy guide and launch checklist. Photos are kept in the browser's IndexedDB.

## Stack

React, Vite, Motion (`motion/react`), Tailwind CSS v4, Lucide React, vite-plugin-pwa.

## Getting started

```bash
npm install
npm run dev
```

Test the offline experience with a production build:

```bash
npm run build
npm run preview
```

Then open DevTools, go to Network, set it to Offline, and reload.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build with the service worker |
| `npm run preview` | Serve the production build locally |
| `npm run format` | Format with Prettier (Tailwind classes sorted) |
| `npm run assets` | Generate PNG icons and the social image from the SVG sources |

## Project structure

```
src/
  components/   showcase sections, navbar, footer
    kit/        copy-paste components
    offline/    offline screen and game
    ui/         shared building blocks (CodeBlock, Slider)
  context/      theme, motion preferences, page transitions
  data/         component, template and page-meta registries
  hooks/        useMotionTheme, useOnlineStatus
  pages/        one file per route (lazy loaded)
  theme/        palettes, font pairs, motion presets, spring maths, colour helpers
```

## Conventions

- Prettier with Tailwind class sorting
- One component per file; data lives outside the UI
- Colors, fonts and motion come from design tokens, never hard-coded values
- Pages are lazy loaded; the landing page loads first

## Accessibility

Contrast checker in the theme studio, `prefers-reduced-motion` support, visible focus rings, and ARIA state on interactive controls.