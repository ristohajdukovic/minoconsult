# MINO-05.2 — Client-review release

Released 2026-12-12 to the existing GitHub Pages review site. `www.mino.co.at` remains inactive. No DNS, mail records, WordPress files or external accounts were changed.

## Release commits and workflow

| Role | Branch | Commit |
| --- | --- | --- |
| MINO-01–05.1 release source | `main` | `cac3130b8cba0b25a96bdc6ed3464f7f71606569` — `Complete MINO client content, multilingual SEO and machine-readable content release` |
| Markdown delivery correction | `main` | `51a152fe937d519d258b4334d2e76a1bfe4ce0bf` — `Fix GitHub Pages delivery of generated Markdown` |
| Final site deployment | `gh-pages` | `d09a4f205ab10a30b63ee869bdfdcedfe48b33e0` (`d09a4f2`, “Updates”) |

Both `main` commits were pushed normally; no force push or history rewrite was used. `npm run deploy` passed its branch guard (`main` was clean and equalled `origin/main`), ran the production build and complete postbuild chain, then published through `gh-pages`. The final deploy used `gh-pages -d dist --nojekyll`; `.nojekyll` is present in the published tree. No CNAME is present.

## Live website

Review site: <https://ristohajdukovic.github.io/minoconsult/>. The active origin and `/minoconsult/` base remain unchanged. The production domain is not in the live canonical, sitemap or generated content.

All 18 public HTML routes returned HTTP 200 in the live browser. Direct fresh HTTP requests without query parameters also returned 200 for all 18 HTML routes, all 18 Markdown routes, `robots.txt`, `sitemap.xml`, `llms.txt` and `llms-full.txt` (40 URLs total).

| German route | Croatian route |
| --- | --- |
| `/` | `/hr/` |
| `/buchhaltung-wien/` | `/hr/knjigovodstvo-bec/` |
| `/unternehmensberatung-wien/` | `/hr/poslovno-savjetovanje-bec/` |
| `/lohnverrechnung-wien/` | `/hr/obracun-placa-bec/` |
| `/arbeitnehmerveranlagung-wien/` | `/hr/godisnji-obracun-poreza-zaposleni-bec/` |
| `/jahresabschluss-wien/` | `/hr/godisnji-obracun-bec/` |
| `/unternehmensgruendung-wien/` | `/hr/osnivanje-tvrtke-bec/` |
| `/impressum/` | `/hr/impressum/` |
| `/datenschutzerklaerung/` | `/hr/pravila-privatnosti/` |

For each route, the live browser checked rendered H1, title, description, language, canonical, Open Graph URL, robots policy, reciprocal `de-AT`/`hr`/`x-default` alternates and valid WebPage JSON-LD. It also checked the confirmed address, email and meeting hours, absence of `TODO_CLIENT` and unsupported personal titles, service navigation/footer links, and 390 px horizontal overflow. All checks passed.

The German and Croatian Impressum pages returned 200 and include the confirmed Bilanzbuchhalter authorization, authority address, BiBuG 2014, legal representatives, responsible manager and Firmenbuch entry. Neither renders `TODO_CLIENT` or an unsupported professional title.

On both homepages, the mobile menu opened, the footer privacy-settings button opened its dialog, and the Maps link was available before consent. No iframe or Google Maps request occurred before consent. Telephone, mobile, email and WhatsApp links were present with the configured targets. Browser console errors, failed network requests and HTTP error responses: zero.

The appointment dialog worked in German and Croatian on the live site: it opened from the mobile menu and focused its title; a date and time could be selected; submitting the form produced the summary and a `mailto:office@mino.co.at` link containing the localized selected date and time. No email was sent.

`robots.txt` allows crawling and references the GitHub Pages sitemap. The live sitemap contains 18 project-origin URLs. The 18 HTML pages use the GitHub Pages origin and reciprocal language metadata. No `www.mino.co.at` activation or CNAME was detected.

## Machine-readable URLs

All files below returned HTTP 200; Markdown routes returned `text/markdown`:

- <https://ristohajdukovic.github.io/minoconsult/llms.txt>
- <https://ristohajdukovic.github.io/minoconsult/llms-full.txt>
- <https://ristohajdukovic.github.io/minoconsult/index.md>
- <https://ristohajdukovic.github.io/minoconsult/hr/index.md>
- <https://ristohajdukovic.github.io/minoconsult/buchhaltung-wien/index.md>
- <https://ristohajdukovic.github.io/minoconsult/hr/knjigovodstvo-bec/index.md>
- <https://ristohajdukovic.github.io/minoconsult/unternehmensberatung-wien/index.md>
- <https://ristohajdukovic.github.io/minoconsult/hr/poslovno-savjetovanje-bec/index.md>
- <https://ristohajdukovic.github.io/minoconsult/lohnverrechnung-wien/index.md>
- <https://ristohajdukovic.github.io/minoconsult/hr/obracun-placa-bec/index.md>
- <https://ristohajdukovic.github.io/minoconsult/arbeitnehmerveranlagung-wien/index.md>
- <https://ristohajdukovic.github.io/minoconsult/hr/godisnji-obracun-poreza-zaposleni-bec/index.md>
- <https://ristohajdukovic.github.io/minoconsult/jahresabschluss-wien/index.md>
- <https://ristohajdukovic.github.io/minoconsult/hr/godisnji-obracun-bec/index.md>
- <https://ristohajdukovic.github.io/minoconsult/unternehmensgruendung-wien/index.md>
- <https://ristohajdukovic.github.io/minoconsult/hr/osnivanje-tvrtke-bec/index.md>
- <https://ristohajdukovic.github.io/minoconsult/impressum/index.md>
- <https://ristohajdukovic.github.io/minoconsult/hr/impressum/index.md>
- <https://ristohajdukovic.github.io/minoconsult/datenschutzerklaerung/index.md>
- <https://ristohajdukovic.github.io/minoconsult/hr/pravila-privatnosti/index.md>

`llms.txt` and `llms-full.txt` cover the published DE/HR services and use the GitHub Pages base. Generated Markdown contains the corresponding page copy and no `TODO_CLIENT` markers.

## Build and validation

The final deploy’s guarded `npm run build` passed: React DOM Server prerendered 18 routes; metadata, hreflang, JSON-LD, sitemap, robots, internal-link and content validators passed; machine-readable validation passed 945 checks; performance budgets passed. The largest gzipped HTML page was 6,623 bytes. Before release, `npm run test:prerender` passed 2,209 checks and `npm run test:a11y` passed 332 checks. The integrated MINO-05.1 report records the full test suite and screenshot review.

## Deployment discrepancy found and fixed

The first publish (`d508293`) included the Markdown files in the Git branch, but GitHub Pages returned 404 for raw `.md` paths because the deploy omitted `.nojekyll`. The files were present locally, so the local build alone had not exposed the hosting behavior. I changed the existing deploy command in `package.json` to include `--nojekyll`, pushed that one-line fix as `51a152f`, and redeployed. The final publish (`d09a4f2`) contains `.nojekyll`; all 18 Markdown URLs then returned HTTP 200 without cache-busting parameters. The first 404s were also briefly cached by the CDN; final verification was repeated after cache expiry.

No HTML, canonical, sitemap or other content difference remains between the final local build and the deployed release. The final live deployment includes the delivery fix.

## Remaining client decisions

These remain open; the release does not imply client approval:

- BusySpot integration, replacement of TimeTree and two-way calendar availability synchronization.
- Written confirmation of the exact Unternehmensberatung scope and any cooperation with 3Partner Steuerberatung OG.
- Client direction on handling Einkommensteuererklärungen.
- Approved portrait and professional biography.
- Google Business Profile setup or verification.
- Commercial hosting provider/plan, DNS authority and account access; confirmation the chosen host supports static routes, redirects and rollback.
- Approval to replace the WordPress site currently served on the target domain.
- Final legal, route-name and DE/HR copy approval, including the Arbeitnehmerveranlagung page.
- Confirmation of service catchment area before adding `areaServed` to structured data.
- Confirmation that the assumed Christmas closure period (24 December through 6 January inclusive) is exact.

## Rollback

The pre-release `main` baseline was `06481bbebecd34dde13498f918fb89453586c7a1`; the prior `gh-pages` deployment was `4da5b58957441197795403574d2f9d2708c824bb`. To roll the review site back without rewriting history, fetch and inspect `main`, then create normal revert commits for the deployment fix followed by the release source, push `main`, and run the guarded deploy:

```powershell
git switch main
git pull --ff-only origin main
git revert --no-edit 51a152fe937d519d258b4334d2e76a1bfe4ce0bf
git revert --no-edit cac3130b8cba0b25a96bdc6ed3464f7f71606569
git push origin main
npm run deploy
```

The generated review report itself is documentation-only and is committed after deployment; it does not change the published site. Both recovery stashes are preserved: final-candidate `ad0f0c7da5cf852c02162f674ce65c76d3f78b52` and pre-correction `52a4dc8dbdc69732dd3bd5f6aadadae1f01e7aca`.
