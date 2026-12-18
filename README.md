# Bundo Technologies — Website

Source for [bundo-technologies.github.io](https://bundo-technologies.github.io), the bilingual (English / Português) landing page of Bundo Technologies.

Built with [Astro](https://astro.build) and deployed to GitHub Pages via GitHub Actions.

## Development

```sh
bun install
bun run dev       # local dev server
bun run build     # production build to ./dist
bun run preview   # preview the production build
```

Project cards pull stars, language and last-updated date from the public GitHub API at build time, falling back to static data if the API is unavailable.

## Structure

- `src/pages/index.astro` — English page (`/`)
- `src/pages/pt/index.astro` — Portuguese page (`/pt/`)
- `src/i18n/en.ts`, `src/i18n/pt.ts` — all copy
- `src/components/` — Header, Footer, ProjectCard, HomePage
- `src/lib/github.ts` — GitHub API fetch with fallback
- `src/styles/global.css` — theme and responsive styles
