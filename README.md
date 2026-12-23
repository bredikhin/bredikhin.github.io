# ruslanbredikhin.com

Personal site of Ruslan Bredikhin: a single static page built with [Astro](https://astro.build).

## Edit the content

All content is in `src/data/site.ts`. When it changes, set `updated` to the current month. If the
name, title or headline changes, run `npm run og` to regenerate the social image and commit it.

## Develop

Needs the Node.js version in `.nvmrc`.

```bash
npm ci
npm run dev      # development server
npm run check    # type check
npm run build    # build to dist/
npm run preview  # serve the build
```

## Deploy

GitHub Actions builds every pull request. A push to `master` publishes to GitHub Pages.
