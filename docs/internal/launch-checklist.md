# Launch checklist

## Open client questions

| Question | Detail |
| --- | --- |
| World4You DNS timing | Confirm when DNS can point to GitHub Pages. Keep GitHub Pages as the production host until DNS and HTTPS are ready. |
| Unternehmensberatung | Confirm the scope before expanding its copy or Service schema. |
| Holiday closure | Confirm whether 24 December–6 January inclusive is the exact Christmas closure. Austrian statutory public holidays are already excluded. |
| Text approval | Obtain approval for the revised German and Croatian content. |
| Top client questions | Confirm whether the home FAQ covers the questions clients most often ask. |
| Income-tax returns | Confirm how the client handles Einkommensteuererklärungen, which Bilanzbuchhalter may not prepare. |
| Portrait | Provide an approved portrait and bilingual alt text. |

## Technical launch items

| Item | Check |
| --- | --- |
| Domain and DNS | At World4You, configure GitHub Pages' required DNS records for `www.mino.co.at`; add the matching `CNAME` file; enable and verify HTTPS; redirect the apex `mino.co.at` to `www.mino.co.at`. Keep `SITE_BASE_URL` on GitHub Pages until all four checks pass. |
| URL migration | After switching `SITE_BASE_URL`, update the privacy-text address and verify canonical URLs, sitemap, JSON-LD and hreflang all follow it. Add redirects from old `ristohajdukovic.github.io/minoconsult/` URLs where hosting permits; document any routes that cannot redirect. |
| Search profiles | Set up Google Business Profile and Bing. |
| Reviews | Publish only approved review data. Never add Review or aggregateRating schema for the firm's own reviews. |
| Language alternates | Check reciprocal hreflang on all routes. |
| Indexing | Remove any launch-blocking `noindex` directive, if present. |
