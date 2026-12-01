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

- The current CSS/Tailwind theme contains no light mint or blue background token. The hero and services band use the existing `--color-surface-soft` (`#f4f0e7`, also Tailwind `cream`). No new color token was added.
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

Prompt: “Use case: stylized-concept. Asset type: neutral abstract placeholder for a tax adviser home hero, landscape 4:3. Create a quiet minimal geometric still life of layered rounded rectangles and restrained curved forms, elegant matte surfaces. Strict palette only warm cream #f4f0e7, dark forest #0a1c1a, taupe #dcd8ce, white #ffffff and subtle shading of those colors. Balanced airy composition, no obvious charts or money symbols. No people, no faces, no text, no numbers, no logos, no watermark. This is a clearly abstract temporary illustration, not a photograph of an office. Output landscape 4:3.”

| Dimensions | WebP bytes | JPEG bytes |
| --- | ---: | ---: |
| 480 × 360 | 2,570 | 7,649 |
| 800 × 600 | 4,858 | 14,742 |
| 1200 × 900 | 8,358 | 25,780 |

The fallback `hero.jpg` is the same 25,780-byte largest JPEG. All renditions meet both the requested 120 KB limit and the existing stricter 100 KB budget.

## Verification

Run `npm run build` first, then each `test:*` command in `package.json` sequentially. Run `npm run check:spacing`. `node scripts/test-home-layout.mjs --screenshots` runs the new checks and writes captures and LCP observations to ignored `artifacts/p6/`.

Existing assertions were updated only for the approved layout changes: image presence replaces the old absent-hero-image assertion; full contact-card semantics/contact checks moved to DE/HR service pages; home stacking checks now measure the picture; services use compact mobile rows and desktop boxes; hero surface uses the existing soft token. The target-size audit excludes controls inside hidden ancestors and the new suite tests both mobile action targets at 320/390 px. Accessibility/privacy assertions were not changed.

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
| `test:home` / screenshot run | 265 passed |
| `git diff --check` | Passed |

The final initial JavaScript is 295.93 KB raw (90.29 KB gzip); CSS is 54.05 KB raw. The largest gzipped route is German privacy at 5,744 bytes, below the 8,000-byte budget. Largest raw HTML is the HR home at 25,976 bytes, below 32,000. The placeholder notice prints and the build succeeds. The existing non-failing outdated Browserslist database warning remains; no dependency update was included.

| Viewport | German LCP | Croatian LCP |
| --- | --- | --- |
| 390 × 844 | Hero image | H1 |
| 1440 × 900 | Hero image | Hero image |

These are local browser observations, not field performance measurements. The hero preload is limited to home pages with `(min-width: 1024px)` and uses the same WebP `srcset`/`sizes` as the picture. Existing React-generated logo preloads are unchanged. Screenshot inspection confirmed the mobile CTA fit, five desktop service boxes, readable DE/HR content and stacked mobile footer. Footer-only captures hide fixed overlays; interactive overlap is tested separately.

## Screenshot paths

- `artifacts/p6/home-{de,hr}-{390,1440}.png`: full home pages.
- `artifacts/p6/hero-{de,hr}-{390,1440}.png`: first viewport.
- `artifacts/p6/footer-{de,hr}-{390,1440}.png`: footer crops; fixed overlays are hidden for these isolated captures only.
- `artifacts/p6/reviews-fixture-{de,hr}-390.png`: synthetic enabled fixture, never production content.
- `artifacts/p6/lcp.json`: browser-observed LCP elements.
