# Nina Moore

The website at nina-moore.com.

Every URL on the site, and where each button goes: `SITE-MAP.md`.

The site is the static folder `site/` (copied from the design folder with `node scripts/sync-site.mjs`). Old URLs that moved are listed in `redirects.json`; the build writes a redirect stub page for each. `/go/*` short links come from `offers.json`.

## Offers — one list, every button

Every offer lives in `offers.json` (name, price, where it goes). Pages never hard-code a
checkout: they link to `/go/<id>`, e.g. `<a href="/go/first-conversation">`.

- The build swaps each `/go/<id>` for the real URL, so buttons go **straight to the Kajabi
  checkout** — no redirect hop.
- It also publishes `nina-moore.com/go/<id>` as a short link for Instagram, Stories, DMs and
  emails (`/go/first-conversation`, `/go/four-conversations`, `/go/gatherings`; older ones are marked `legacy`).
- A typo'd id fails the build, and CI's link check fails on a dead checkout.

**New offer or new price in Kajabi?** Change `offers.json`, push. Every button and short link follows.
