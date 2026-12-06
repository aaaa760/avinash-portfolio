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

Import the GitHub repository in Vercel and select the Astro preset. The build command is `npm run build` and the output directory is `dist`. Use a preview deployment to review the content before launching. Add an updated public résumé when it is ready.
