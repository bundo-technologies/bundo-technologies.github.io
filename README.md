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

## Package registry

`public/registry/index.toml` is the registry index consumed by `bones-pkg`. It is
published verbatim at <https://bundo-technologies.github.io/registry/index.toml>.

```sh
bun run check:registry   # validate the index before opening a PR
```

The deployment workflow validates the index before building the site. Add new
package versions as new entries; never edit existing published versions.

## Structure

- `src/pages/index.astro` — English page (`/`)
- `src/pages/pt/index.astro` — Portuguese page (`/pt/`)
- `src/i18n/en.ts`, `src/i18n/pt.ts` — all copy
- `src/components/` — Header, Footer, ProjectCard, HomePage
- `src/lib/github.ts` — GitHub API fetch with fallback
- `src/styles/global.css` — theme and responsive styles
