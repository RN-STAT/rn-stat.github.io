# Study library function

`vcode.src.js` is the source for `functions/vcode.js` (access codes, sign-in, sessions, and the owner's desk).

Bundle it after any change:

```
npm i @netlify/blobs @simplewebauthn/server esbuild
npx esbuild vcode.src.js --bundle --platform=node --target=node18 --format=cjs \
  --external:./_stripe --external:./products.json --outfile=../../functions/vcode.js
```

Secrets live only in Netlify environment variables, never here: `LIBRARY_HASH_SECRET`, `ADMIN_KEY`
(32+ characters), `RESEND_API_KEY`, `LIBRARY_EMAIL_FROM`, `STRIPE_WEBHOOK_SECRET`.

The library pages are built only when `VIDEO_CODES` is set. Library content is never stored in this repository.

## Video details in index.json (optional)

Each entry in `videos` needs `id`, `ch`, `chname`, `k` and `name`. These extra fields turn on more of the lesson view
in `/library/`, and the function passes them through unchanged:

- `dur`: length in seconds, shown on the topic card before the video loads.
- `parts`: `[[seconds, "Title"], ...]`, the "In this video" list. Students tap a part to jump there.
- `hook`: a one-line memory hook, shown in a card under the video.
- `about`: a short description.
- `qs`: how many practice questions are inside the video.
- `wide`: `true` for 16:9 videos, so the player is the right shape before the video loads (it also adjusts once it loads).

Watch progress (where each video stopped, and whether it was finished) stays on the student's device, like practice progress.
