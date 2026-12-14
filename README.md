# zahedul.github.io

Personal site of Zahedul Alam, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview
```

## Update content

All text lives in `src/data/profile.ts`. Edit it there; the components only render it.

## Deploy

Every push to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to Pages.
In the repo settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
