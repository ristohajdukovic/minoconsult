# Launch checklist

## Open client questions

| Question | Detail |
| --- | --- |
| Which consultation formats are offered? | In person, phone, or online. |
| Which remaining professional details need confirmation? | Confirm the Unternehmensberatung trade authority and Kammer/Fachgruppe lines. Bilanzbuchhaltung authorization and authority were checked in the WKO register on 2026-12-02. |
| Exact scope of each service? | Unternehmensberatung, Gründungsberatung, Lohnverrechnung, Jahresabschluss and Unternehmensgründung. |
| Which carried-over imprint details are correct? | UID, former professional-body address and URL, and other unverified imprint details in `docs/client-facts.md`. |
| Who are the target audiences? | Confirm private persons and small companies mentioned in the hero and metadata. |

## Technical launch items

| Item | Check |
| --- | --- |
| Domain switch | Set `SITE_BASE_URL` in one place; verify canonical URLs, sitemap URLs, and JSON-LD follow it; update the privacy-text address; add redirects from the GitHub Pages address if possible. |
| LAUNCH BLOCKER: remaining Impressum details | Confirm the UID, Unternehmensberatung trade authority, and Kammer/Fachgruppe lines before launch. The confirmed Bilanzbuchhaltung details are rendered in both Impressum pages. |
| Search profiles | Set up Google Business Profile and Bing. |
| Hero image | Replace hero placeholder image; update `src/config/heroImage.js`, bilingual alt text and all WebP/JPEG renditions. |
| Reviews | Create/claim Google Business Profile, then fill `src/config/reviews.js` with approved static data and enable it. Never add Review or aggregateRating schema for the firm's own reviews. |
| Language alternates | Check reciprocal `hreflang` on all routes. |
| Indexing | Remove any launch-blocking `noindex` directive, if present. |
