# cornelprime-company

Next.js 15 (App Router) — `cornelprime.com`. Light-first, spacious, credible: the site is
optimised for a buyer deciding whether to trust the company with money.

## Run

```bash
cp .env.example .env.local
pnpm install
pnpm dev            # → http://localhost:47091
```

The API must be up (`cd ../cornelprime-infra && ./scripts/up.sh`).

## Shares everything with the portfolio except personality

Same `@cornelprime/ui` primitives, same tokens, same API client. The company site diverges
in exactly two ways, per the design system: **Space Grotesk** as the display face (the
portfolio uses Instrument Serif) and a **light-first, roomier** default.

## Notable

- **Credentials come from the database**, not hard-coded JSX — RC number, incorporation date,
  SCUML status and registered address render from `SiteSetting` rows, so they change without
  a deploy.
- **The lead form is the revenue path** and is defended accordingly: an off-screen honeypot
  (not `display:none`, which bots detect), a time-to-submit floor, and a server-side rate
  limit of 5/hour per IP. A submission that fails those checks is accepted and silently
  classified as spam — telling a bot it failed just makes it try again differently.
- **JSON-LD**: `Organization` on home and about, `Service` plus `FAQPage` on service pages.
- **Legal pages are honest drafts** — clearly marked as not lawyer-reviewed.

## Placeholder

`/work` and `/careers` have real empty states pending the case-study and jobs endpoints.
