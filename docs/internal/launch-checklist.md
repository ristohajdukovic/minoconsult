# Launch checklist

## Open client questions

| Question | Detail |
| --- | --- |
| UID conflict | The client supplied `ATU10543606`, but the official EU VIES check returned `INVALID` on 2026-12-12. Obtain FinanzOnline confirmation or the corrected number before publishing it. |
| Production host and current domain site | Confirm the commercial hosting plan and whether the existing WordPress 7.2 site at `www.mino.co.at` (title `Mein Blog`, observed 2026-12-12) is an intended site to replace. The public DNS is delegated to `ns1.easyname.eu` / `ns2.easyname.eu`, so confirm who controls the active DNS zone. |
| Unternehmensberatung | Confirm the scope before expanding its copy or Service schema; confirm the competent trade authority and WKO chamber/Fachgruppe details for the Impressum. |
| Cooperation | Confirm whether and how MINO cooperates with 3Partner Steuerberatung OG. |
| Holiday closure | Confirm whether 24 December–6 January inclusive is the exact Christmas closure. Austrian statutory public holidays are already excluded. |
| Text approval | Obtain approval for the revised German and Croatian content. |
| Top client questions | Confirm whether the home FAQ covers the questions clients most often ask. |
| Income-tax returns | Confirm how the client handles Einkommensteuererklärungen, which Bilanzbuchhalter may not prepare. |
| Qualifications and team | Confirm Tomislav Siketic's personal qualifications and biography, team size, and an approved portrait with bilingual alt text. Do not infer individual qualifications from the company's authorization. |
| Appointment tooling | Confirm whether BusySpot is used and what it does, and whether calendar synchronization is offered. |
| Google reviews | Approve any review data and provide Google Business Profile access before publishing ratings or testimonials. |
| Client portal | Confirm whether a client portal exists. |

The client has been contacted about these questions; the sent message is not evidence of an answer. Record written answers in `docs/client-facts.md` before publishing them.

## Technical launch items

| Item | Check |
| --- | --- |
| Commercial hosting | GitHub Pages' published limits do not permit using its free hosting to run an online business or a website primarily directed at facilitating commercial transactions. Select a commercial host and verify the exact plan accepts this static React build, direct route files, fallback/redirect needs, HTTPS, backups and support before moving production. |
| Domain and DNS | Confirm the authoritative DNS control panel. Configure only the selected host's web records for `www.mino.co.at` and apex handling; preserve the existing Outlook MX, SPF, Microsoft DKIM, DMARC and verification TXT records. Verify HTTPS before cutover. |
| URL migration | Set the active `VITE_SITE_URL` in `.env.production` to `PRODUCTION_SITE_BASE_URL` only during the approved cutover, and set `VITE_HOSTING_PROVIDER` to the actual host. This updates canonical, sitemap, JSON-LD, hreflang, Open Graph, `llms.txt` and Markdown. Review the generated CNAME for the selected provider. |
| Search profiles | Verify the domain in Google Search Console and Bing Webmaster Tools, submit the new sitemap, then update the Google Business Profile website URL. |
| Reviews | Publish only approved review data. Never add Review or aggregateRating schema for the firm's own reviews. |
| Language alternates | Check reciprocal hreflang on all routes. |
| Indexing | Remove any launch-blocking `noindex` directive, if present. |
