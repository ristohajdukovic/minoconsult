# Font asset review

Updated 29 November 2026 after switching the display family to Source Serif 4.

## Active families

- Source Serif 4 variable WOFF2: display headings, weights 200–900, normal style.
- Figtree variable WOFF2: body copy, navigation and controls, weights 300–900, normal style.
- Both families are served locally. The application registers only normal-style faces and makes no font CDN requests.

## Shipped assets and delivery

- Each family has Latin and Latin Extended WOFF2 subsets in `src/assets/fonts/`.
- The production build emits four font files, approximately 123.6 kB in total; the largest file is approximately 50.9 kB.
- The Latin Source Serif 4 subset is preloaded for display headings. The other subsets load when the page uses their character ranges.
- `font-display: swap` remains enabled. The fallback stacks use Georgia/Times for display text and system sans-serif for body text.
- H1 and H2 use weight 600. The screenshot review kept this weight because it is less heavy while retaining clear emphasis.
- Font license files remain with the supplied font assets.

Older delivery measurements are retained in `PERFORMANCE_BASELINE.md` as historical measurements; their font inventory does not describe current production assets.
