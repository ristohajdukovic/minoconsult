# Launch checklist

## Open client questions

| Question | Detail |
| --- | --- |
| Which consultation formats are offered? | In person, phone, or online. |
| Exact scope of each service? | Lohnverrechnung, Jahresabschluss, and Unternehmensgründung / Gründer advice. |
| Which carried-over imprint details are correct? | UID, Rulas GmbH status, KSW address and profile, and other unverified imprint details in `docs/client-facts.md`. |
| Who are the target audiences? | Confirm private persons and small companies mentioned in the hero and metadata. |

## Technical launch items

| Item | Check |
| --- | --- |
| Domain switch | Set `SITE_BASE_URL` in one place; verify canonical URLs, sitemap URLs, and JSON-LD follow it; update the privacy-text address; add redirects from the GitHub Pages address if possible. |
| Search profiles | Set up Google Business Profile and Bing. |
| Hero image | Replace hero placeholder image; update `src/config/heroImage.js`, bilingual alt text and all WebP/JPEG renditions. |
| Reviews | Create/claim Google Business Profile, then fill `src/config/reviews.js` with approved static data and enable it. Never add Review or aggregateRating schema for the firm's own reviews. |
| Language alternates | Check reciprocal `hreflang` on all routes. |
| Indexing | Remove any launch-blocking `noindex` directive, if present. |
