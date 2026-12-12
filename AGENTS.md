# AGENTS.md

Single instruction file for Claude Code and Codex. Do not add a CLAUDE.md.

## Project

Bilingual (German/Croatian) marketing site for MINO Consulting KG, a bookkeeping and business consulting office in 1170 Wien. It is a Vite + React site deployed to GitHub Pages under `/minoconsult/`. The postbuild chain renders all 18 routes to HTML with React DOM Server, then adds route metadata, canonical, hreflang, one linked JSON-LD graph and a short `<noscript>` note. The browser hydrates that markup. Its job is to turn local search visitors into appointment requests, using only verified facts. Make scoped, incremental changes; do not rebuild the site from scratch. Internal audits and review notes are in `docs/internal/`.

## Commands

- Install: `npm install`
- Dev server: `npm run dev` (http://127.0.0.1:5173)
- Build: `npm run build`. `postbuild` then runs automatically: `prerender-pages`, `copy-seo-routes`, `generate-machine-readable-content`, `validate-dist`, `validate-internal-links`, `test-content-quality`, `test-machine-readable-content` and `check-performance-budgets`. A failing validator fails the build.
- Project-path preview: `npm run build:project-preview`. This runs the full build and postbuild chain with `/minoconsult/` assets and non-indexable preview metadata.
- Accessibility: `npm run test:a11y`
- Content quality: `npm run test:content` (also part of `postbuild`)
- Prerender, JSON-LD and hydration checks: `npm run test:prerender`
- Spacing and layout: `npm run test:spacing`
- Screenshots: `node scripts/capture-layout-screenshots.mjs [outDir]` (default `artifacts/spacing/current`, git-ignored)

Browser tests and screenshots run against the built `dist/` and need a local Edge or Chrome, or `PLAYWRIGHT_EXECUTABLE_PATH`. Run `npm run build` first.

Windows: Vite's HTML inline-CSS proxy compares file IDs case-sensitively. A lowercase `c:\` current directory can conflict with the canonical `C:\` path used for `index.html`, causing the `html-proxy&inline-css` module lookup to fail. `vite.config.js` resolves the project root to its canonical filesystem path, so npm commands work from either drive-letter casing.

After each task, list the changed files and say how to test them.

## Design direction

The current UI still has some of the patterns banned below. Remove them in scoped tasks and never add new ones.

- No italic accent words in headings. Headings are sentence case.
- No uppercase letter-spaced eyebrow labels, except footer column labels.
- No marquee or ticker, no oversized wordmark, no grid of three equal cards (the home services icon row is exempt), no pill badges.
- No scroll-reveal animation. Use motion only for state changes such as open/close and submit.
- A real image in the home hero is allowed, including the owner-approved neutral abstract placeholder. Never render an empty image frame. Other image slots require an approved real image.
- Reviews may appear only with real data recorded in `docs/client-facts.md`; disabled or empty reviews render nothing.
- Primary buttons use forest `#0a1c1a`. Use rose only for focus and hover. Use at most two section background colours. A section background colour is the full-width background of a top-level `<section>`; cards, inputs and the footer don't count.
- Keep the existing typography, colour and spacing tokens unless the task requires a change (see `docs/internal/SPACING_SYSTEM.md`).
- Use semantic HTML, accessible buttons, visible focus states, correct heading order and responsive images.

## Copy rules

- Never write about "the website" or the page itself.
- State the appointment-confirmation caveat once, in the booking form only.
- No hedging qualifiers ("im vereinbarten Umfang", "kann sinnvoll sein"). Use verbs, not nominal style: "Verbuchung laufender Geschäftsfälle" → "Wir buchen Ihre laufenden Belege".
- Source of truth: `docs/client-facts.md` is the approval record; `src/config/` is the runtime source. Add a fact to config only after it appears in `docs/client-facts.md`, and render facts only from config. Mark unknowns `TODO_CLIENT` and make sure they do not render.
- German uses Austrian terms. Croatian uses standard Croatian, never Serbian ekavian forms.

## Trust rules

- Do not invent reviews, ratings, client numbers, certifications, awards or any other claim that cannot be verified.
- Where trust data is missing, render nothing (conditional rendering). Never show a visible placeholder.
- Show ratings, testimonials, logos, response times, prices and free-consultation claims only once they are confirmed in `docs/client-facts.md` or `src/config/`.
- The 1997 Firmenbuch entry is a register fact for the imprint, not an experience claim.

## Code Review Rules

A reviewer must check every change for:

- None of the design bans above: italic accent words, eyebrow labels, marquee, oversized wordmark, three equal cards outside the home services icon row, pill badges, scroll reveal, empty image frames, rose on primary buttons, more than two section backgrounds. Reviews require real, approved data.
- None of the copy bans above: talk about the website, a repeated confirmation caveat, hedging qualifiers and nominal style, and `TODO_CLIENT` values that reach rendered output.
- Every copy change in German has the matching change in Croatian, and the reverse.
- Every route keeps its DE/HR pair in `src/config/routes.js` and its reciprocal hreflang alternates.
- No new runtime dependency over 20 KB gzip unless the PR gives a written reason.
- `npm run build` and `npm run test:a11y` pass.
- Source of truth: every rendered fact comes from `src/config/`, and every fact in `src/config/` was recorded in `docs/client-facts.md` first. Contact data (address, phones, email) and hours come only from `src/config/site.js`; nothing is hard-coded in components or content files.
- No browser-only API (`window`, `document`, `localStorage`, `matchMedia`, `IntersectionObserver`) at module scope. Build scripts import these modules in Node.
