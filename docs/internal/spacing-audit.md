# Spacing and typography inventory

Inventory for `p7-profession`, reviewed before the profession copy changes. CSS custom-property values are the maintained scale; repeated component declarations and Tailwind utility classes are recorded by role below. The source files are `src/index.css`, `tailwind.config.js`, and `className` values under `src/`.

## Shared role tokens

| Role | Token | Value |
| --- | --- | --- |
| H1 | `--type-h1-*` | `clamp(2.65rem, 6.5vw, 4.25rem)`, 600, line-height 1 |
| H2 | `--type-h2-*` | `clamp(2.125rem, 4.2vw, 3.25rem)`, 600, line-height 1.08 |
| H3 | `--type-h3-*` | `clamp(1.5rem, 2.2vw, 2rem)`, 600, line-height 1.16 |
| H4 | `--type-h4-*` | `clamp(1.25rem, 1.45vw, 1.5rem)`, 600, line-height 1.25 |
| Lead | `--type-lead-*` | `clamp(1.125rem, 1.35vw, 1.25rem)`, line-height 1.62 |
| Body | `--type-body-*` | 1.125rem, 400, line-height 1.7 |
| Small | `--type-small-*` | 0.875rem, line-height 1.5 |
| Label | `--type-label-*` | 0.8125rem, 500, letter spacing 0.1em |
| Editorial | `--type-editorial-*` | `clamp(2.35rem, 5.4vw, 4.25rem)`, line-height 1.02 |

The body measure is `--measure-copy: 44rem` (about 70 characters at the body font); legal/prose containers use 48rem. Body copy is 18px and no smaller than 16px. H1 letter spacing is -1.5px; editorial letter spacing is -0.035em.

## Layout and control tokens

| Role | Token | Value |
| --- | --- | --- |
| Spacing | `--space-0` … `--space-11` | 0, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160px |
| Page gutter | `--page-gutter-inline` | `clamp(1.25rem, 6.25vw, 5rem)` |
| Sections | `--section-space-compact/default/generous` | `clamp(3.5rem,6vw,6rem)` / `clamp(4.5rem,8vw,8.5rem)` / `clamp(5rem,9vw,9.5rem)` |
| Containers | `--container-wide/default/prose/narrow` | 84rem / 76rem / 48rem / 40rem |
| Heading/text and content gaps | `--heading-gap-h1…h4`, `--paragraph-gap`, `--list-item-gap` | 24/16/12/8px; 16px; 8px |
| Card and actions | `--card-padding`, `--button-height`, `--button-padding-inline`, `--input-height` | 24px; 44px; 24px; 44px |
| Icons | `--icon-size` | 24px |
| Radii | `--radius-control`, `--radius-panel` | 6px / 8px |
| Sizing roles | `--hero-min-block-size`, `--measure-*`, `--map-block-size-*`, `--brand-logo-*`, `--control-min-height`, `--input-height`, `--button-height*`, `--footer-*` | Named hero, copy, media, logo, control and footer geometry |
| Strokes and motion | `--border-width-*`, `--focus-outline-*`, `--header-backdrop-blur`, `--mobile-menu-motion-offset` | Shared stroke, focus, blur and state-transition values |

## One-off values and near-duplicates found

The initial inventory found type declarations at 12px, 0.75rem, 0.8125rem, 0.875rem, 0.95rem, 1rem, 1.125rem and 2rem, plus line heights 1.2, 1.35, 1.4, 1.45, 1.5 and 1.55. These now use shared type roles; body copy remains at least 16px. Raw spacing included 0.15rem, 0.3rem, 0.4rem, 0.45rem, 0.55rem, 0.65rem and 1.25rem, plus four different spacing clamps. Those declarations now use 4px-based tokens or named fluid role tokens; the former 1.25rem form-list indent now uses the 24px spacing token. The former 18/20/24rem map heights, 25/32/36/38/40/44rem measures, logo widths, 2.5/2.75/3.5rem controls, outline strokes, borders and header blur now use named sizing or stroke tokens.

Tailwind utilities use the default spacing scale and shared component classes. `tailwind.config.js` uses the CSS shadow token and extends colors and fonts. The validator rejects raw `px` or `rem` declarations outside `:root`, raw physical dimensions in arbitrary utilities, and unlisted media-query breakpoints. Default Tailwind utility classes remain subject to the computed-style checks across routes and viewport widths.

## Exceptions

No raw `px` or `rem` declarations remain outside token rules in `src/index.css` or the standalone 404 stylesheet. The only approved raw CSS dimensions are the seven `@media` breakpoints listed in `docs/internal/SPACING_TOKEN_EXCEPTIONS.md`; the validator checks them. Percentages, `auto`, `fit-content`, viewport units, safe-area insets, image aspect ratios and `ch` measures remain intrinsic layout values rather than spacing tokens.
