# saol09.github.io

Personal site of Sérgio Lopes, built with [Astro](https://astro.build) and deployed to GitHub Pages.

- Content lives in `src/data/profile.ts`; the page in `src/pages/index.astro` reads from it.
- An alternative terminal-style design is archived in the private repo `Saol09/portfolio-terminal`.
- `public/resume.pdf` is the downloadable résumé.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

Pushing to `main` deploys through `.github/workflows/deploy.yml`.
