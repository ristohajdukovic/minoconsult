# MINO-05.1 — Integrated release review

Checked 2026-12-12 on `p9-conversion`. This is a local client-review candidate only. No merge, push, DNS change, external account update, or deployment was performed.

## 1. Starting repository state and preservation

- Branch: `p9-conversion`.
- Starting `HEAD`: `06481bbebecd34dde13498f918fb89453586c7a1`, equal to `origin/main`.
- `origin/gh-pages`: `4da5b58957441197795403574d2f9d2708c824bb`.
- The worktree already contained the uncommitted MINO-01–05 work: 32 tracked modifications and 10 untracked project files, with no staged changes. The changes were in the requested task areas; no unrelated work was identified.
- Before correcting anything, I preserved that exact state in stash `52a4dc8dbdc69732dd3bd5f6aadadae1f01e7aca` (`MINO-05.1 pre-corrections 2026-12-12`). It remains available.
- I kept the original uncommitted work, made only the scoped corrections below, and did not reset or discard files.

## 2. Completion assessment: MINO-01–05

| Task | Result |
| --- | --- |
| MINO-01 — business facts | VerifiedBusinessFacts and the client-facts record are the runtime/approval sources. The failed VIES UID check remains omitted from the public imprint. The imprint uses company-level BiBuG authorization without attributing that authorization as Tomislav's personal qualification. Contact, address and meeting hours render from config. DE and HR content includes the same scope limitations. |
| MINO-02 — machine-readable content | `llms.txt`, `llms-full.txt`, and Markdown for all 18 published routes are generated during postbuild from published route content. The files use the active site base, contain both languages and published services, and exclude internal documents and `TODO_CLIENT`. |
| MINO-03 — local SEO | Canonical, hreflang, Open Graph, sitemap, robots sitemap reference and JSON-LD URLs derive from the active `VITE_SITE_URL`. Organization, Person and confirmed Service relationships validate. `areaServed` is omitted pending confirmation of the service catchment area. No ratings or reviews are configured. |
| MINO-04 — Arbeitnehmerveranlagung | The German and Croatian routes are present in the service registry and flow through home cards, navigation, mobile navigation, footer, booking topics, related links, sitemap, hreflang, metadata, JSON-LD and machine-readable output. The pages distinguish Formular L1 from Formular E1, describe messenger-only transmission, and do not claim representation before federal tax authorities or guarantee a refund. The Croatian slug is retained as documented in the MINO-04 report. |
| MINO-05 — domain preparation | The current GitHub Pages build remains active and indexable with `/minoconsult/`. Project-preview builds are noindex before and after hydration. The root-domain build was simulated locally and tested without changing DNS, host settings or the active production URL. The target domain is not activated. |

## 3. Cross-task consistency findings and corrections

The integrated review found and corrected these inconsistencies:

1. Generated `llms.txt` and home Markdown had self-referential prose about the website. They now state the consultation languages directly; the machine-readable test rejects this self-reference.
2. Organization and Service JSON-LD asserted `areaServed: Wien`, but the client facts only verified the office address. I removed `areaServed` and recorded service-area confirmation as an open question. The verified Wien office address remains.
3. `customerContent.newMandates` duplicated the client acceptance fact in `verifiedBusinessFacts` and was unused. The duplicate was removed. An unused duplicate website-language fact was removed as well.
4. The spacing suite exposed a 320 px wrap in the German home-card title “Arbeitnehmerveranlagung”. The display title now has a soft break opportunity. The service name, route, schema and other copy are unchanged.

Other cross-task checks passed: all six published services appear in rendered routes, navigation, sitemap and machine-readable content; the five services with confirmed scope produce Service JSON-LD, while the published but scope-unconfirmed Unternehmensberatung route has WebPage data and no Service node. Email, phone, WhatsApp and map links remain present. No booking provider or calendar integration was enabled. `TODO_CLIENT` did not reach generated HTML, JSON-LD, metadata or machine-readable files.

## 4. Visual regression review

Artifacts are in ignored `artifacts/mino-05.1/screenshots/`; they are not part of the release manifest.

- Captured 108 full-page images: all 18 routes at 320, 390, 768, 1024, 1440 and 1920 px, for German and Croatian routes.
- Captured 12 open navigation states, 12 booking-dialog opening states and 6 booking-dialog bottom states.
- The full-page viewport metrics report zero horizontal overflow in all 108 route/width combinations. The spacing suite independently passed its overflow, alignment, reflow, target-size and dialog checks at all six widths.
- Reviewed homepages, all new employee-tax page language/viewport samples, legal pages, service pages, opened mobile menus, desktop service disclosure and booking dialog top/bottom states. No clipping or unintended layout regression was found. The booking panel scrolls internally on narrow screens; its bottom controls and privacy link remain reachable. No redesign was warranted.
- The home service grid displays six cards as two rows of three at desktop widths and a single column on narrow screens. The new card fits without horizontal overflow.

## 5. Version-control manifest

The release manifest is the complete project status below. `.env.production` contains only the public GitHub Pages base URL and provider name; it has no credentials. `dist/`, `node_modules/`, screenshots, metrics and temporary capture scripts are ignored. No private client correspondence or raw client questionnaire is included.

### Modified tracked files

- `.env.example`
- `.env.production`
- `AGENTS.md`
- `docs/client-facts.md`
- `docs/internal/CUSTOM_DOMAIN_DEPLOYMENT.md`
- `docs/internal/launch-checklist.md`
- `package.json`
- `scripts/capture-layout-screenshots.mjs`
- `scripts/check-deploy-branch.mjs`
- `scripts/check-performance-budgets.mjs`
- `scripts/copy-seo-routes.mjs`
- `scripts/performance-budgets.config.mjs`
- `scripts/prerender-pages.mjs`
- `scripts/test-content-quality.mjs`
- `scripts/test-home-layout.mjs`
- `scripts/test-prerender.mjs`
- `scripts/test-service-navigation.mjs`
- `scripts/validate-dist.mjs`
- `scripts/validate-internal-links.mjs`
- `src/App.jsx`
- `src/components/Icon.jsx`
- `src/config/customerContent.js`
- `src/config/profession.js`
- `src/config/routes.js`
- `src/config/services.js`
- `src/config/site.js`
- `src/config/verifiedBusinessFacts.js`
- `src/content/de/home.js`
- `src/content/de/services-and-legal.js`
- `src/content/hr/home.js`
- `src/content/hr/legal.js`
- `src/content/hr/services.js`
- `src/index.css`
- `vite.config.js`

### New project files

- `docs/internal/MINO-01-client-facts-reconciliation.md`
- `docs/internal/MINO-02-llms-content-layer.md`
- `docs/internal/MINO-03-local-multilingual-seo.md`
- `docs/internal/MINO-04-arbeitnehmerveranlagung.md`
- `docs/internal/MINO-05-production-domain-readiness.md`
- `docs/internal/MINO-05.1-integrated-release-review.md`
- `scripts/build-project-preview.mjs`
- `scripts/generate-machine-readable-content.mjs`
- `scripts/test-machine-readable-content.mjs`
- `src/config/machineReadableContent.js`
- `src/config/siteUrl.js`

Proposed commit message: `Consolidate MINO-01–05 client-review release candidate`.

## 6. Integrated test results

| Check | Result |
| --- | --- |
| `npm run build` — final GitHub Pages config | Passed. React DOM Server prerendered 18 routes; metadata, reciprocal hreflang, JSON-LD, sitemap, robots, internal links and content validations passed. Machine-readable validation passed 945 checks. Performance budgets passed: 3 JS chunks, 1 CSS file, 4 fonts and 19 HTML files; largest gzip HTML was 6,623 bytes. |
| `npm run build:project-preview` | Passed. Preview uses `/minoconsult/`, emits noindex HTML and blocking `robots.txt`; preview machine-readable validation passed 965 checks. |
| Preview hydration (`MINO_PROJECT_PREVIEW_BUILD=1 npm run test:prerender`) | Passed 2,209 checks across 18 routes; noindex survived hydration. |
| Root-domain simulation (`VITE_SITE_URL=https://www.mino.co.at/`, provider set to a local simulation value, `npm run build`) | Passed. Generated URLs used the root production origin, with no `/minoconsult/` prefix. `npm run test:prerender` passed 2,209 checks against that output. Environment overrides were removed afterward. |
| Final GitHub Pages `npm run test:prerender` | Passed 2,209 prerender, JSON-LD, crawl-file and hydration checks across 18 routes. |
| `npm run test:content` | Passed 263 bilingual content, trust, claim and service-structure checks. |
| `npm run test:quality` | Passed 264 production route, image, resilience, 404 and no-JavaScript checks. |
| `npm run test:a11y` | Passed 332 accessibility and responsive browser checks. An earlier Edge run had a timing timeout while waiting for an opened FAQ answer; focused browser repro and later complete runs passed. No assertion was removed or loosened. |
| `npm run test:privacy` | Passed 91 privacy, consent, appointment-request and project Pages checks. |
| `npm run test:navigation` | Passed 272 published-service navigation, active-page and responsive checks. |
| `npm run test:booking` | Passed 113 schedule, localization, fixture, timezone and tamper checks. |
| `npm run test:home` | Passed 351 home layout, image, reviews, footer and mobile action checks. |
| `npm run test:refinements` | Passed 219 hero, contact card, About, footer, service-page, language, metadata and responsive checks. |
| `npm run test:spacing` | Passed 683 spacing, overflow, alignment, reflow, target-size and dialog checks across six widths. |
| `npm run check:spacing` | Passed with 40 centralized spacing variables and no high-risk layout exceptions. |
| `npm run test:dev` | Passed German and Croatian home and service route smoke checks. |
| Postbuild internal links and performance budgets | Passed for all 18 routes. |
| `git diff --check` | Passed. |

The first spacing run before the soft-break correction found one 320 px home-card title wrap; after the correction, the full 683-check suite passed. No assertion was weakened to address it.

## 7. Route inventory

There are 18 rendered routes in 9 reciprocal DE/HR pairs:

| German | Croatian |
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

The sitemap and generated route directories contain these same route pairs. The final `dist/robots.txt` allows indexing and points at the GitHub Pages sitemap. Direct route, no-JavaScript, and 404 handling passed the production-quality and prerender checks.

## 8. Machine-readable inventory

The final build contains `dist/llms.txt`, `dist/llms-full.txt`, and 18 route Markdown files (`index.md` plus one `index.md` under each route directory). They use the active GitHub Pages origin and `/minoconsult/` base. The generated index and full file include the published services in both languages; the page Markdown files correspond one-to-one with the 18 rendered routes. Machine-readable validation passed 945 production checks. No unconfirmed service `Service` node, `areaServed`, internal-only note or `TODO_CLIENT` value is emitted.

## 9. Retained client decisions and approval gates

These remain pending and were not implemented speculatively:

- BusySpot integration, replacement of TimeTree, and two-way calendar availability synchronization.
- Written confirmation of the expanded Unternehmensberatung scope and of any additional cooperation with 3Partner Steuerberatung OG.
- Client direction on handling Einkommensteuererklärungen.
- Approved portrait and professional biography.
- Google Business Profile setup or verification.
- Commercial hosting provider and plan selection, DNS authority/account access, and confirmation the selected plan supports the generated static routes and redirects.
- Client approval to replace the WordPress site currently served on the target domain.
- Final legal, route naming and DE/HR content approval, including the Arbeitnehmerveranlagung page.
- Confirmation of service catchment area before adding `areaServed` to structured data.

The published but scope-unconfirmed Unternehmensberatung copy remains clearly marked in the client facts record and build notice. Its copy still requires client approval.

## 10. Deployment readiness and next approved release

This candidate is ready for client review, not for production cutover. `.env.production` remains `https://ristohajdukovic.github.io/minoconsult` with `VITE_HOSTING_PROVIDER=GitHub Pages`; the current GitHub Pages site remains indexable. `https://www.mino.co.at/` remains inactive in the build. The MINO-05 report records the public DNS and email observations and requires confirmation of DNS control plus a backup/rollback plan before any web-record change. Existing MX, SPF, DKIM, DMARC, Microsoft verification and unrelated DNS records must be preserved.

After client approval and after selecting a commercial host whose terms and capabilities are confirmed:

1. Back up the current WordPress site and export the authoritative DNS zone. Configure the new host off the live document root and validate all routes, redirects, 404 behavior, email/contact flows, privacy consent and metadata.
2. For the future root-domain build, set in `.env.production`:

   ```dotenv
   VITE_SITE_URL=https://www.mino.co.at
   VITE_HOSTING_PROVIDER=<confirmed-commercial-host>
   ```

3. Run `npm run build`; verify root-domain canonical, hreflang, sitemap, robots, JSON-LD and machine-readable URLs, with no GitHub Pages path or CNAME. Upload `dist/` using that host's documented method. Change only the approved web DNS records, preserve email DNS, activate HTTPS, and verify apex-to-www redirect.
4. Submit the sitemap to Google Search Console and Bing Webmaster Tools only after authorization; update the Google Business website URL only after approval. Monitor redirects, broken links and indexing.

For an explicitly approved GitHub Pages release while GitHub Pages remains the configured target, first merge the approved release through the normal review process. On a clean local `main` whose `HEAD` equals `origin/main`, run `npm run deploy`; its predeploy guard verifies the branch, clean worktree and remote equality before building. This report does not authorize that deployment. GitHub Pages hosting suitability for this commercial site remains an outstanding launch decision; a custom domain does not resolve that hosting-terms issue.

No merge, push or deployment was performed for MINO-05.1.
