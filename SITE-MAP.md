# Site map: every URL

Every address on nina-moore.com and where each button sends people. Updated 24 Dec 2026.
Keep this file in step with the site: a new page or a changed link updates it in the same commit.
Prices and checkout links live in `offers.json` (see README → Offers), not here.

## Her pages (nina-moore.com): home and Explore (24 Dec 2026; hero and menu revised in revision-07)
| URL | what it is |
|---|---|
| https://nina-moore.com | home: authorship, creativity, Territories of Being, the nature of the work |
| https://nina-moore.com/explore/ | three ways to work: #ways · #twelve-weeks · #four-weeks · #membership |
| https://nina-moore.com/about/ | about |
| https://nina-moore.com/writing/ | writing (Substack posts) |
| https://nina-moore.com/links/ | link in bio |

**Founding price, twelve weeks (26 Dec 2026):** 3 × €620 (€1,860) instead of 3 × €800 (€2,400) for the first four people. Written in two places in `site/explore/index.html`; a comment beside each says what to put back when the four places are taken.

## Old pages that now redirect (stub pages, set in `redirects.json`)
/territories-of-being, /portal-poem, /she-who-becomes → /explore/ · mentorship and journey → #twelve-weeks · circles and membership → #membership ·
/sittings → #four-weeks · /threshold, /topics/* → home #stories (writing-through-change → #creativity).

## Short links (built from offers.json)
| URL | goes to |
|---|---|
| https://nina-moore.com/go/first-conversation | Calendly, Territories of Being, 90 minutes, €150 |
| https://nina-moore.com/go/four-weeks | Calendly package, 4 × 75 minutes, €450: pay, then book each session (the four weeks button) |
| https://nina-moore.com/go/call | Calendly, Connection Call, 30 minutes (the discovery call button at the end of the home page) |
| https://nina-moore.com/go/membership | NOT CONNECTED YET (26 Dec 2026): goes to /explore/#membership, and the button is off the page. To connect: `offers.json` → membership → delete `"connected": false`, put the new link in `url`, and remove the two "Opens in February" lines in `site/explore/index.html` (and in its share text). Was the Kajabi checkout, €33/month |
| /go/she-who-becomes, /go/free-monday, /go/sitting, /go/journey, /go/portal-poem | legacy: linked nowhere on the site, kept so links already sent still work |

## Where they land
- https://shewhobecomes.nina-moore.com/offers/JicjMvXT/checkout — She Who Becomes
- https://shewhobecomes.nina-moore.com/offers/BfVJFP2a/checkout — She Who Becomes, 7 days free
- https://shewhobecomes.nina-moore.com/offers/kcUZF3p6/checkout — a sitting
- https://shewhobecomes.nina-moore.com/offers/TX52BXP2/checkout — The Journey
- https://calendly.com/ninamoorerising/free-discovery — free call
- https://shewhobecomes.nina-moore.com/portal-poem — Portal Poem

## Kajabi (shewhobecomes.nina-moore.com)
| URL | state |
|---|---|
| https://shewhobecomes.nina-moore.com/login | members log in here (the bare subdomain shows this too) |
| https://shewhobecomes.nina-moore.com/privacy | privacy policy, linked in footers |
| https://shewhobecomes.nina-moore.com/she-who-becomes | old sales page, no longer linked from the site |
| https://shewhobecomes.nina-moore.com/work-with-me | old sessions page, not mobile-friendly, no longer linked |

## Elsewhere
- https://portalpoem.com, https://portalpoem.com/join — Portal Poem writing circle, its own site
- https://ninamoore.substack.com — Letters from the Threshold
- https://www.instagram.com/byninamoore — her Instagram (the site linked the old @nina__eterna until 11 Nov)

## How the site is wired
- Hosting: GitHub Pages from `inner-ascend/nina-moore`, branch `main` → `gh-pages` by the
  Deploy workflow. DNS at Bluehost (A records → GitHub Pages).
- Every "buy" button links `/go/<id>`; the build swaps in the real URL from `offers.json`.
- Each `/go/<id>` page carries a share card (picture + title for WhatsApp, Instagram DMs), set by `share` in `offers.json`. Cards for short links live in `public/go-cards/`.
- CI fails on a dead link or an unknown offer id.
