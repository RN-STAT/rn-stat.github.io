# STAT-RN build tools

Rebuilds `statrn-site/` (static pages) and `statrn-functions/` (Stripe checkout and order delivery) from the code pack.

```
npm install            # jsdom (build) and playwright (tests)
node build.js <code-pack>/STAT-RN-site ../statrn-site ../statrn-functions
```

- `statrn-functions/private/` holds the paid PDFs. It is git-ignored on purpose: this repo is public.
- Deploy both together (functions don't deploy by drag-and-drop):
  `NODE_USE_ENV_PROXY=1 node deploy.js ../statrn-site <site-id> ../statrn-functions`
- Local test with a fake Stripe: `node fnserver.js ../statrn-site ../statrn-functions 8768`, then `node test5.js`.

## Shop on/off

The shop is hidden by default: no Shop button, no home-page shop section, no /shop/, /cart/ or order pages, and no checkout functions. Old shop addresses redirect to the home page.

- Current live build: `SHOP=1 node build.js <src> <out> <fnDir>`, deployed with the fnDir (shop on, donations hidden).
- Hidden (default): `node build.js <src> <out> <fnDir>`, then `node deploy.js <out> <siteId>` (no functions).
- Shop on: `SHOP=1 node build.js <src> <out> <fnDir>`, then `node deploy.js <out> <siteId> <fnDir>`.
- Donate on: add `DONATE=1` before `node build.js` (set your donation link in design/Donate.dc.html first).

The site's auto-publish is locked, so publish each deploy with `POST /sites/<siteId>/deploys/<deployId>/restore`.
