# Home layout implementation

Branch: `p6-home-layout`. No merge or push to main.

## Changes

| Change | Files |
| --- | --- |
| Approved design exceptions | `AGENTS.md` |
| Home hero, trust row, services boxes, footer and mobile action bar | `src/App.jsx`, `src/index.css` |
| Shorter hero subline and bilingual labels | `src/content/de/home.js`, `src/content/hr/home.js` |
| Registry icon keys and short names for home cards | `src/config/services.js`, `src/config/routes.js` |
| One hero image record, responsive assets, removal of obsolete null hero configuration | `src/config/heroImage.js`, `src/config/customerContent.js`, `src/config/site.js`, `public/images/hero*.{jpg,webp}` |
| Static reviews, disabled until real data is approved | `src/config/reviews.js`, `src/components/Reviews.jsx` |
| Conditional desktop image preload, placeholder notice and rendition budgets | `scripts/prerender-pages.mjs`, `scripts/check-performance-budgets.mjs` |
| Updated assertions and added layout/fixture tests | `scripts/test-content-quality.mjs`, `scripts/test-production-quality.mjs`, `scripts/test-focused-refinements.mjs`, `scripts/test-spacing-layout.mjs`, `scripts/test-home-layout.mjs`, `package.json` |
| Launch and image handoff | `docs/internal/launch-checklist.md`, `docs/internal/IMAGE_ASSET_REQUIREMENTS.md`, this report |

## Assumptions and limits

- The owner subsequently approved `--color-surface-mint: #d8e6db` for the home hero and soft sections. The service band is white. Component fills use `--color-surface-mint-soft: #edf4ef`; button text retains independent `--color-on-accent: #f4f0e7`.
- The reference supplies layout patterns only. Existing MINO typography, button shapes, colors and spacing remain in use; the header/navigation was not redesigned.
- No `public/images/hero.jpg` existed. The supplied abstract artwork is explicitly a placeholder, not a photograph of the office or adviser. Replacing it remains a launch item.
- The unchanged H1s and one-sentence hero sublines name existing services. The Croatian subline retains a short explanation of Arbeitnehmerveranlagung. The meeting-hours note is one logical line that wraps naturally on narrow screens.
- Without reviews, the trust row shows adviser, languages and address. When real reviews are enabled, the rating comes first, followed by adviser and languages; the address remains in the footer and contact information.
- Google rating and count are the approved aggregate values in the data record, not an average of the three displayed quotes. Review quotations retain their supplied original text; UI labels and source dates are localized. Synthetic quotes exist only in the test fixture.
- Legal pages have no separate hero: their heading/intro block is the mobile bar's scroll threshold. The bar is also hidden for the privacy dialog, so neither dialog competes with the fixed actions.
- Mobile bottom space is reserved while JavaScript is active, including before the bar becomes visible. Its height follows its rendered size and safe-area padding; focus scrolling keeps footer controls above it.
- Service card text is retained as requested, including scope claims already recorded as pending client approval. Service and legal page body copy is unchanged.
- Service icons reuse the existing inline SVG set, with 24 px size and 1.5 stroke. No third-party icon paths or dependency were added; no additional icon license was needed.
- Reviews remain disabled and empty. No Google profile, real review data, real photograph, domain switch or deployment was invented or activated.

## Image provenance and sizes

Created with the built-in imagegen tool using the imagegen skill, then resized and encoded locally with Pillow. Final assets live in `public/images/`; no application path points outside the repository. The original source was saved by imagegen under the Codex generated-images directory.

Prompt: “Use case: stylized-concept. Asset type: neutral abstract placeholder for a tax adviser home hero, landscape 4:3. Create a quiet minimal geometric still life of layered rounded rectangles and restrained curved forms, elegant matte surfaces. Regenerated for the owner-approved palette: mint #d8e6db, pale green #edf4ef, forest #0a1c1a and white. No cream or beige; no people, text, letters, logos, charts or watermark. Balanced matte abstract architectural shapes, landscape 4:3.”

| Dimensions | WebP bytes | JPEG bytes |
| --- | ---: | ---: |
| 480 × 360 | 3,200 | 9,069 |
| 800 × 600 | 5,876 | 17,551 |
| 1200 × 900 | 10,054 | 29,454 |

The fallback `hero.jpg` is the same 29,454-byte largest JPEG. All renditions meet both the requested 120 KB limit and the existing stricter 100 KB budget.

## Verification

Run `npm run build` first, then each `test:*` command in `package.json` sequentially. Run `npm run check:spacing`. `node scripts/test-home-layout.mjs --screenshots` runs the new checks and writes captures and LCP observations to ignored `artifacts/p6/`.

Existing assertions were updated only for the approved layout changes: image presence replaces the old absent-hero-image assertion; full contact-card semantics/contact checks moved to DE/HR service pages; home stacking checks now measure the picture; services use compact mobile rows and desktop boxes; hero surface uses the owner-approved mint token. The target-size audit excludes controls inside hidden ancestors and the new suite tests both mobile action targets at 320/390 px. Accessibility/privacy assertions were not changed.

The first refinement run found stale expected hero text, which was corrected to the localized content source. The first spacing run measured desktop-hidden mobile bar controls as zero-height; the visibility correction above and explicit visible-bar checks preserve target-size coverage.

All browser suites ran one at a time in installed Microsoft Edge (Chromium).

| Check | Result |
| --- | --- |
| `npm run build` | Pass; 18 prerendered routes, metadata/link validators, content checks and performance budgets |
| `test:a11y` | 332 passed |
| `test:privacy` | 88 passed |
| `test:quality` | 264 passed |
| `test:spacing` | 490 passed across 11 viewports |
| `test:refinements` | 218 passed (previously 214; the contact-card checks were retained on service pages) |
| `test:navigation` | 102 passed |
| `test:booking` | 96 passed |
| `test:content` | 206 passed |
| `test:prerender` | 1,658 passed on 18 routes, including development-React hydration and the deliberate mismatch negative control |
| `test:dev` | DE/HR home and service smoke checks passed |
| `check:spacing` | 36 centralized tokens; passed |
| `test:home` / screenshot run | 343 passed after review fixes (265 before) |
| `git diff --check` | Passed |

The final initial JavaScript is 296,256 bytes raw; CSS is 55,056 bytes raw. The largest gzipped route is German privacy at 5,760 bytes, below the 8,000-byte budget. Largest raw HTML is the HR home at 26,001 bytes, below 32,000. The placeholder notice prints and the build succeeds. The existing non-failing outdated Browserslist database warning remains; no dependency update was included.

| Viewport | German LCP | Croatian LCP |
| --- | --- | --- |
| 390 × 844 | Hero image | H1 |
| 1024 × 900 | Hero image | Hero image |
| 1440 × 900 | Hero image | Hero image |

These are local browser observations, not field performance measurements. The hero preload is limited to home pages with `(min-width: 1024px)` and uses the same WebP `srcset`/`sizes` as the picture. Existing React-generated logo preloads are unchanged. Screenshot inspection confirmed the mobile CTA fit, five desktop service boxes, readable DE/HR content and stacked mobile footer. Footer-only captures hide fixed overlays; interactive overlap is tested separately.

## Screenshot paths

- `artifacts/p6/home-{de,hr}-{390,1024,1440}.png`: full home pages.
- `artifacts/p6/hero-{de,hr}-{390,1024,1440}.png`: first viewport.
- `artifacts/p6/footer-{de,hr}-{390,1024,1440}.png`: footer crops; fixed overlays are hidden for these isolated captures only.
- `artifacts/p6/service-de-1440.png`: full service page.
- `artifacts/p6/reviews-fixture-{de,hr}-390.png`: synthetic enabled fixture, never production content.
- `artifacts/p6/lcp.json`: browser-observed LCP elements.

## Follow-up review fixes (2026-12-01)

| Item | Change | Files |
| --- | --- | --- |
| 1 Colour | Added mint and pale tint tokens, moved the hero and soft sections to mint, kept services white, regenerated the abstract hero in the new palette and set theme-color | `src/index.css`, `tailwind.config.js`, `index.html`, `src/config/heroImage.js`, `public/images/hero*.{jpg,webp}` |
| 2 Hero | 1.2:1 columns at desktop, removed the forced home height, kept languages only in the trust row | `src/index.css`, `src/App.jsx` |
| 3 Service boxes | 1/2/3/5 columns by breakpoint; centered the last two at 1024; unique icons and 48 px mint badges; soft hyphen for German formation | `src/index.css`, `src/config/services.js`, `src/config/routes.js` |
| 4 Footer | Four desktop columns with one address in Kontakt; office phone label renamed | `src/App.jsx`, `src/index.css`, DE/HR home content |
| 5 Text | Body sized to 16 px in the requested hero, card, footer and contact elements | `src/index.css` |
| 6 Mobile bars | Hide redundant sticky booking control, match hero CTA label, use a named group and safe-area viewport | `src/App.jsx`, `src/index.css`, `index.html`, DE/HR home content |
| 7 Tests | Card-center navigation and negative control, rendered copy comparison, real build notice, lowercase-drive prerender root | `scripts/test-home-layout.mjs`, `scripts/test-prerender.mjs`, `scripts/test-focused-refinements.mjs` |
| 8 Facts | Documented placeholder and missing reviews; updated hours placement | `docs/client-facts.md`, `AGENTS.md` |
| 9 Nits | Review link opens safely with localized warning, 320 px header fits, Croatian role matches Impressum | `src/components/Reviews.jsx`, `src/index.css`, `src/content/hr/home.js` |

Contrast ratios against the two new fills (WCAG relative luminance):

| Foreground | Mint `#d8e6db` | Soft tint `#edf4ef` | Minimum |
| --- | ---: | ---: | ---: |
| Body `#1f2937` | 11.37:1 | 13.13:1 | 4.5:1 |
| Muted forest at 72% | 6.11:1 | 6.66:1 | 4.5:1 |
| Forest links `#0a1c1a` | 13.62:1 | 15.74:1 | 4.5:1 |
| Input border forest at 50% | 3.17:1 | 3.29:1 | 3:1 |
| Focus outline rose `#b86a64` | 3.08:1 | 3.56:1 | 3:1 |

The 18%-opacity hairlines are decorative dividers, not input boundaries; they are below 3:1 by design. The reviewer asked for input borders and focus outlines, which meet 3:1. H1 line counts at 1440 px: German 2, Croatian 2. At 1024 px: German 3, Croatian 4.

The home-card centre-click test fails when `.service-row a::after` is disabled with the `DISABLE_STRETCHED_LINK=1` test switch; the unmodified run passes. A separate ignored fixture build enabled synthetic reviews: both home HTML files rendered the fixture rating and quote, while no generated HTML contained `aggregateRating` or a `Review` schema node. `test:prerender` also passed from a lowercase `c:\` working directory. These fixtures were not copied into production config.
