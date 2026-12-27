# Portfolio

A single-page personal portfolio built with Svelte 5, Vite, TypeScript, and native CSS.

## Commands

```sh
pnpm install   # install dependencies
pnpm dev       # start the development server
pnpm build     # build for production into dist/
pnpm preview   # serve the production build locally
pnpm check     # type-check
pnpm format    # format source files
```

## Editing

- **Content:** `src/data/`. Images and videos go in `public/media/`.
- **Colors, type, and spacing:** `src/styles/tokens.css`. Fonts live in `public/fonts/`.
- **Intro animation:** add an animated SVG to `public/illustrations/`, then set `animationSource` and `animationDuration` in `src/components/IntroAnimation.svelte`. It plays on every page load; any key press, click, or scroll skips it.

The coastal-table experiment uses original ceramic-inspired borders, the existing
marine illustrations, and illustrative research diagrams. Project descriptions
in `src/data/projects.ts` are draft copy. Replace the sample hobby photos and
captions in `src/data/personal.ts` with your own photographs before publishing.
