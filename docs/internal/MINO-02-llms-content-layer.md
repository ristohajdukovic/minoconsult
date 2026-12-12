# MINO-02: machine-readable public content

## What the build generates

After prerendering and route metadata, the production build writes `dist/llms.txt`, `dist/llms-full.txt`, and one Markdown file for each published HTML route. Route examples are `dist/index.md`, `dist/buchhaltung-wien/index.md`, and `dist/hr/knjigovodstvo-bec/index.md`. Each page's `<head>` links to `llms.txt` with `rel="describedby"` and to its Markdown copy with `rel="alternate" type="text/markdown"`.

`llms.txt` is a concise bilingual index. `llms-full.txt` combines the same generated page representations, so it has no separate copy to maintain. Both use `SITE_BASE_URL`; GitHub Pages therefore retains `/minoconsult/`, and changing the configured canonical base after domain migration updates the generated links automatically. Preview builds still use `robots.txt` disallow and `noindex, nofollow`; the machine-readable test checks those safeguards.

Each HTML route now has two compact, route-relative discovery links. The raw HTML ceiling was raised by 100 bytes, from 32,000 to 32,100 bytes per page, to account for those links on the largest pages; the gzip budget is unchanged.

## Sources and accuracy

The generator reads the filtered `allPages` and `routePairs` from `src/config/routes.js`, the published service registry, and public facts in `src/config/`. It does not read or export `docs/client-facts.md`. `allPages` filters `TODO_CLIENT` values and unpublished services before generation. Contact values and meeting hours come from `src/config/site.js`; professional authorization and the Geschäftsführer role come from their existing configuration. The legal-page wording is copied from the approved, filtered content model without simplifying it.

Update the existing German or Croatian content/configuration and run `npm run build`; the prerender, SEO, and machine-readable stages then regenerate the corresponding Markdown page and bilingual indexes. No route list or duplicate copy needs manual editing. The machine-readable test compares every generated page to that current model, checks route coverage and discovery links, and rejects internal placeholders, withdrawn titles, the unresolved UID, and references to internal records. The project-preview command runs the same generator and checks that its output remains non-indexable.

## Search guidance

The current [llms.txt proposal](https://llmstxt.org/) and [change log](https://llmstxt.org/changes.html) describe an optional convention for publishing concise Markdown context for language models; they do not promise that systems will fetch or use the files. Google's [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says no special AI text file or markup is required for Google Search features. This implementation makes public content easier to consume; it does not claim better rankings, citations, or AI recommendations. Reviewed 2026-12-12.
