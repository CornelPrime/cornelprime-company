# cornelprime-company

The website of Cornelprime Technologies Ltd.

It is a static site with no API, database, analytics or font service. `pnpm build` writes plain files to `out/`.

## Run

```bash
pnpm install
pnpm dev          # http://localhost:47091
pnpm build        # writes out/
pnpm start        # serves out/ on :3000 with the production security headers
```

## Change the content

| What | Where |
|---|---|
| Contact details, registration, founder, how we work | `src/content/company.ts` |
| Services | `src/content/services.ts` |
| Logo | `src/components/logo.tsx`, `src/app/icon.svg`, and files to share in `public/brand` |
| Where the drawing looks, and its notes | `src/drawing/views.ts` |
| What is drawn, and how it moves | `src/drawing/engine.ts` |
| Colours and type | The variables at the top of `src/app/globals.css` |

After changing the drawing or the logo, build and start the site, then run `SITE=http://localhost:3000 pnpm pictures`. It retakes
the link preview and the home-screen icon, using the Chrome on your computer. Build again afterwards.

## Checks

`pnpm lint`, `pnpm typecheck` and `pnpm check:out`. The last one fails if a built page loads anything from another origin,
ships over 120 kB of script or has a broken internal link.

## Deploy

Netlify, set up by `netlify.toml`: build command, output folder and security headers. The site reads its own address from
Netlify while building, so a custom domain needs no code change: add it in Netlify and deploy again.
