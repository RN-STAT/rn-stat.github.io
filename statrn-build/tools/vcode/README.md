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
