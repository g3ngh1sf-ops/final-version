# Leonida Field Notes

An independent GTA VI fan page built with Next.js App Router and TypeScript. It exports static files for GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

Run the static export build with `npm run build`. The generated Pages-ready files are written to `out/`.

## Contact page reCAPTCHA

Create a Google reCAPTCHA v2 checkbox site key and add it to `.env.local`:

```dotenv
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your-site-key
```

For GitHub Pages, add a repository Actions variable with the same name so the static build can include the public site key. This browser-side gate does not use a secret key or provide server-side access control.

## Git ignore demo

`.gitignore` excludes `node_modules/` and local `.env` files. `.env.example` is allowed so the public site-key setting can be shared without committing local environment files.

To show why a pattern applies, run:

```bash
git check-ignore -v node_modules/example .env .env.local
```

The GitHub Pages workflow builds the static site into `out/` and deploys that directory.
