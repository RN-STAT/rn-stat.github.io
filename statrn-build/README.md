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

## Video QR pages ("Watch it move")

`notespdf.js` and `worksheets.js` write plain PDFs. After you regenerate notes or worksheets, run the stamp step, or the video QR pages are lost:

```
python3 qr/stamp.py <built Pathopharm page html> $(python3 -c "import json;print(' '.join(repr(x) for x in json.load(open('qr/chapter-rels.json'))))")
```

`qr/map.json` lists which videos go on which chapter; `qr/chapter-rels.json` lists the 166 notes and worksheets that carry a video page. The stamp always starts from the plain copy, so it is safe to run twice.

## Shop images and caching

Files under `/files/` are cached by browsers for 7 days. Shop preview images (covers, sample pages, device mockups in `files/shop/` and `files/ap-lab/`) keep their names when a product is redesigned, so the build adds a content hash (`?v=`) to every link to them, in pages and in `js/catalog.js`. Replace an image in place, rebuild, and browsers fetch the new picture at once.

Check: `node chk/shopimages.js https://www.statrneducation.com/` (run from the build tools folder) loads the home page, the shop, every product page and the cart on desktop and phone, and reports broken images, links without a version, and sideways overflow.

