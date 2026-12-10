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
