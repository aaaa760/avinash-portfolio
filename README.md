# Avinash — AI engineering portfolio

An Astro portfolio with a career timeline and case studies about production AI, applied ML, and full-stack engineering.

## Develop locally

Use Node.js 24 with npm.

```sh
npm ci
npm run dev
```

Edit the homepage and timeline in `src/pages/index.astro`. Case studies live in `src/content/work/`. The content schema validates project metadata at build time.

## Build and deploy

```sh
npm run build
npm run preview
```

Pushes to `main` build and deploy the site through [GitHub Actions](https://github.com/aaaa760/avinash-portfolio/actions) to [GitHub Pages](https://aaaa760.github.io/avinash-portfolio/). The workflow can also be run manually from the Actions tab. The Astro base path is `/avinash-portfolio/`.
