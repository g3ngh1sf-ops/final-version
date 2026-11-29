# Leonida Field Notes

An independent GTA VI fan page built with Next.js App Router and TypeScript. It exports static files for GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

Run the static export build with `npm run build`. The generated Pages-ready files are written to `out/`.

## Git ignore demo

`.gitignore` excludes `node_modules/`, Next.js build output, local `.env` files, package logs, and the local npm cache. `.env.example` is allowed so a safe template can be shared without committing real local environment files.

To show why a pattern applies, run:

```bash
git check-ignore -v node_modules/example .env .env.local
```

The GitHub Pages workflow builds the static site into `out/` and deploys that directory.
