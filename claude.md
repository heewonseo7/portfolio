
# Project Overview

A lightweight, single-page personal portfolio built with Svelte 5,
Vite, TypeScript, and native CSS.

The site highlights research, personal projects, and interests outside
academia, with a visual identity inspired by vintage sardine packaging
and gyotaku illustrations.

## Stack

- Svelte 5
- Vite
- TypeScript
- Native CSS
- pnpm
- Prettier

## Commands

- `pnpm install` — install dependencies
- `pnpm dev` — start development server
- `pnpm build` — production build
- `pnpm check` — type-check the project
- `pnpm format` — format source files

## Engineering Principles

- Prefer simple, explicit implementations over clever abstractions.
- Write clean, modular, and readable code.
- Follow KISS, YAGNI, and DRY without overengineering.
- Use idiomatic Svelte 5 patterns.
- Keep components focused on a single responsibility.
- Use descriptive names instead of explanatory comments.
- Comment only when the intent is not obvious from the code.
- Avoid unnecessary dependencies and premature abstractions.
- Do not introduce features or refactor unrelated code unless requested.

## Project Organization

- `src/components/` — page sections and reusable components.
- `src/data/` — typed portfolio content.
- `src/styles/` — global styles and design tokens.
- `public/fonts/` — locally hosted fonts.
- `public/illustrations/` — decorative artwork and animated SVGs.
- `public/media/` — research, project, and personal media.

Keep `App.svelte` focused on composing page sections.

## Svelte Conventions

- Use Svelte 5 runes where appropriate.
- Use local component state by default.
- Define typed props using `$props()`.
- Prefer `$derived` over effects for computed state.
- Avoid unnecessary reactive state.
- Use native browser APIs before introducing libraries.
- Keep markup semantic and accessible.

## Styling

- Use scoped component styles and global CSS variables.
- Centralize colors, typography, spacing, and layout widths.
- Avoid inline styles unless values are dynamic.
- Keep layouts responsive without excessive breakpoints.
- Prefer CSS transitions and animations over JavaScript libraries.
- Respect `prefers-reduced-motion`.

## Visual Direction

- Minimal, editorial, and personal.
- White or warm off-white backgrounds.
- Dark charcoal typography.
- Cobalt blue illustrations with occasional warm accents.
- Vintage seafood packaging and gyotaku-inspired artwork.
- Generous whitespace and subtle interactions.
- No navbar, excessive cards, heavy shadows, or decorative gradients.
- Keep decorative elements secondary to the content.

## Illustrations

Illustrations should feel collected and intentionally placed, not like a
repeating design component.

- Use mostly cobalt and vermilion, with occasional muted yellow.
- Vary size, orientation, and placement; some may bleed off the viewport.
- Do not repeat the same creature or give every section heading one.
- Keep them away from body text and technical demonstrations.
- Limit motion to the sardine tin intro, the waving crab, and the footer
  fish, which swim gently while on screen.
- Scatter postage stamps in margins and empty space; they move only on hover.

## Animation

The introductory sardine tin animation should remain an isolated,
replaceable component.

- Preserve the top-to-bottom winding motion.
- Keep fish inside the tin.
- Play on every page load.
- Do not block access to the website unnecessarily.
- Avoid artificial loading delays.
- Provide a reduced-motion alternative.

## Content and Assets

- Keep portfolio content separate from layout logic.
- Use typed TypeScript objects for structured content.
- Do not fabricate personal information or research results.
- Preserve original illustration assets unless asked to modify them.
- Optimize media and lazy-load below-the-fold images.
- Provide descriptive alt text for meaningful images.

## Workflow

- Inspect existing code before making changes.
- Follow established project conventions.
- Make focused, incremental changes.
- Do not install dependencies without a clear need.
- Run formatting, type checks, and production builds after changes.
- Keep the README concise and accurate.
- Explain significant architectural decisions briefly.
