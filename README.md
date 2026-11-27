# Next Generation Team website

Bilingual (EN/DE) site for the Hillsong Berlin Next Generation Team: age groups, weekly Sunday lessons and a team area for editing.

Stack: TanStack Start (static SPA build), React, Tailwind, Supabase (Postgres, auth, storage). Hosted on GitHub Pages.

## Run locally

```bash
cp .env.example .env   # fill in your Supabase URL and publishable key
npm install
npm run dev
```

## Backend (free)

Use a free Supabase project. In the SQL editor run `db/schema.sql`, then create a user under Authentication and run `db/seed.sql` (edit the email) to give it the admin role and add dummy content.

Photos for the public pages live in `public/photos/`.

## Deploy to GitHub Pages

The site is a static build, so there is no server: the browser talks to Supabase directly and Row Level Security is the only gate.

1. Supabase SQL editor: run `db/static-hosting.sql` once (lets visitors read photos of published lessons only).
2. GitHub repo > Settings > Pages > Source: **GitHub Actions**.
3. Settings > Secrets and variables > Actions > **Secrets**: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`.
4. Push to `main`. The site appears at `https://orgberlinteam.github.io/next-gen-page/` (set the **Variable** `BASE_PATH` to `/next-gen-page/` for this address).
5. Custom domain: set **Variables** `CUSTOM_DOMAIN=kids.nextgenerationteam.de` and `BASE_PATH=/` (or delete it), add a DNS `CNAME` record `kids` -> `orgberlinteam.github.io`, then enable Enforce HTTPS in Pages settings.
6. Supabase > Authentication > URL configuration: add the final site URL.
