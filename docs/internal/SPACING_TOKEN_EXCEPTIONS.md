# Spacing token exceptions

Raw `px` and `rem` declarations are not allowed outside `:root` token definitions. Arbitrary Tailwind values with raw physical units are also not allowed.

| Location | Allowed value | Reason |
| --- | --- | --- |
| CSS `@media` queries | 359px, 639px, 640px, 700px, 767px, 1024px, 1280px | Media-query conditions cannot use CSS custom properties. The spacing validator checks this list; keep it aligned with responsive Tailwind classes. |

The standalone `public/404.html` keeps a small self-contained token set so the fallback page works without the app bundle. Keep its values synchronized with the shared roles in `SPACING_SYSTEM.md` when that page is edited.
