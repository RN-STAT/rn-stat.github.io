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

## QR codes (retired)

No QR codes are stamped into any PDF any more (notes, worksheets, cheat sheets). `cheatsheets.js` writes one-page sheets without codes, and `notespdf.js` / `worksheets.js` output is used as written. Do not run `qr/stamp.py`, `tools/qrstamp.py` or `tools/qrpages/stamp.py`; they only add the "Watch it move" pages and codes that were removed. The NCLEX prep textbook is the only product that keeps its QR codes, and it is not built from this folder.

## Shop images and caching

Files under `/files/` are cached by browsers for 7 days. Shop preview images (covers, sample pages, device mockups in `files/shop/` and `files/ap-lab/`) keep their names when a product is redesigned, so the build adds a content hash (`?v=`) to every link to them, in pages and in `js/catalog.js`. Replace an image in place, rebuild, and browsers fetch the new picture at once.

Check: `node chk/shopimages.js https://www.statrneducation.com/` (run from the build tools folder) loads the home page, the shop, every product page and the cart on desktop and phone, and reports broken images, links without a version, and sideways overflow.


## Public video hosting (Dec 23, 2026)
Public videos and posters (`/pathopharm/media/*`, plus `media/hero2.mp4`) are served from the free Cloudflare Pages project `statrn-media` (https://statrn-media.pages.dev/pathopharm/media/...) so they don't use Netlify bandwidth credits. A small `_worker.js` there answers byte-range requests, which iPhone Safari needs to play video. The live pages link there directly, and `_redirects` sends any old `/pathopharm/media/*` URL to Cloudflare with a 301. After a full rebuild, keep both: rewrite `"/pathopharm/media/` to the Cloudflare URL and keep the redirect lines at the top of `_redirects`. New public videos must be uploaded to `statrn-media` too.

## Topic search ("Find a chapter")
`node tools/topic-index.js` rebuilds `js/topic-index.json` from the free chapter pages (section names, headings, flashcard terms) and puts its version into `js/topic-search.js`. `build.js` runs it near the end. If you change chapter text without a full build, run it, then update the `?v=` of `topic-search.js` in `js/pages/Header*.js` and on the course pages, and the `?v=` of the `Header*.js` files on every page. After any change to the search, run `node tools/topic-search-test.js`. It reads only public pages, never PDFs or paid files.
