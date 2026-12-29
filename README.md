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

- Content lives in `src/data/`, images in `public/media/`, and design tokens in `src/styles/tokens.css`.
- The opening animates the lid and key in `public/illustrations/royal-tin.svg`. A tap, key press or scroll skips the animation. Direct section links and reduced motion skip it automatically.
- `Trinkets.svelte` links the five drawings to the page. The last 430 of the 2172 units of `ink-shelf.webp` are replaced by `ink-megaminx.svg`. The teacup links to the dinner menus and photographs.
- `src/data/projects.ts` contains the two selected sites. Each card frames a screenshot using CSS. Select a card to open the full image. The Brown Neurotech capture uses the local homepage at 1440 by 756 pixels after its introduction.
- `Research.svelte` pairs experience from `src/data/profile.ts` with text from `src/data/research.ts`. The [BrainGate wordmark](https://www.braingate.org/wp-content/themes/braingate/images/logo.png) and the SimCare mark from the previous portfolio are displayed in full.
- The tabs in `Personal.svelte` link to `#cubing`, `#pool`, `#books` and `#dining`. Select a tab, swipe horizontally or use the keyboard with the tabs focused. The old `#personal` link still opens Cubing.
- Edit the personal links in `src/data/profile.ts`, the [Megaminx podiums](https://www.worldcubeassociation.org/persons/2017SEOH01) in `Cubing.svelte` and the dinner notes in `Dining.svelte`. The competition photo is a locally hosted WebP from [Heewon’s WCA profile](https://www.worldcubeassociation.org/persons/2017SEOH01). Select Seattle to switch it to the Space Needle.
- `src/data/dining.ts` pairs the October plates with two dinner menus. Keep original photos and invitations private. Only the three rendered WebPs and the November menu without the address belong in `public/media/personal/`. `MenuSheet.svelte` typesets October using the existing octopus illustration.
- The book jackets come from the [Open Library Covers API](https://openlibrary.org/dev/docs/api/covers). The ISBNs in `src/data/books.ts` link to each edition. Jacket thumbnails are stored in `public/media/personal/`.
