# RN-STAT

Free study tools for nursing students: practice questions, a drug guide, care plans, lab values, med math calculators, and the RN-STAT Tutor.

## How the site works

- **GitHub Pages (read-only):** every page, including static copies of the drug guide and care plans, is served from this repo.
- **Node server (live editing):** `server/` serves the same site, renders the drug guide and care plans from a SQLite database, and adds a JSON API and an admin page at `/admin/`.

## Run it locally

Requires Node.js 22.13 or later. There are no packages to install.

```sh
ADMIN_PASSWORD=choose-a-long-password npm start
```

Open http://localhost:3000, or http://localhost:3000/admin/ to edit content. The database is stored in `data/rnstat.db` (not committed). An empty database starts with the content in `server/seed.js`.

## Publish edits to GitHub Pages

```sh
npm run export   # rewrites drugs/, care-plans/, and api/*.json from the database
git add -A && git commit -m "Update content" && git push
```

## API

| Method | Path | Auth |
| --- | --- | --- |
| GET | `/api/drugs.json`, `/api/care-plans.json` | None |
| GET | `/api/drugs/<slug>.json`, `/api/care-plans/<slug>.json` | None |
| POST | `/api/drugs`, `/api/care-plans` | `Authorization: Bearer <ADMIN_PASSWORD>` |
| PUT, DELETE | `/api/drugs/<slug>`, `/api/care-plans/<slug>` | `Authorization: Bearer <ADMIN_PASSWORD>` |

## Deploy the server

`render.yaml` deploys to Render. On the free plan, edits are lost on each redeploy, so run `npm run export` and commit after editing, or add a persistent disk.
