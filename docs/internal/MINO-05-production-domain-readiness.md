# MINO-05 — Production-domain readiness

Checked 2026-12-12. This is a local preparation only. No DNS, registrar, host,
GitHub Pages setting, search account, or deployed file was changed.

## Current state

- `.env.production` still points to `https://ristohajdukovic.github.io/minoconsult`
  with `VITE_HOSTING_PROVIDER=GitHub Pages`. The public GitHub Pages build stays
  indexable (`index, follow`) and keeps its `/minoconsult/` base.
- `https://www.mino.co.at/` remains an inactive target. Its current response is
  WordPress 7.2 with the page title “Mein Blog”; confirm whether the client
  authorizes replacing that site before uploading or changing web DNS.
- Public DNS queried from the `easyname.eu` nameservers currently resolves
  `mino.co.at` and `www.mino.co.at` to A `185.51.8.64` and AAAA
  `2a01:aee0:0:102::11`. `www` has address records, not a CNAME. The apex
  redirects to `https://www.mino.co.at/` over HTTPS. Public delegation is to
  `ns1.easyname.eu` and `ns2.easyname.eu`; verify who controls that zone. A
  domain purchased at World4You does not establish that its DNS is managed
  there.
- Preserve the email records observed at the same time: MX priority 0
  `mino-co-at.mail.protection.outlook.com`; SPF
  `v=spf1 include:spf.protection.outlook.com -all`; Microsoft verification TXT
  `MS=ms90486538`; DMARC `v=DMARC1;p=none;`; DKIM CNAMEs
  `selector1._domainkey` →
  `selector1-mino-co-at._domainkey.kanzleifiala.w-v1.dkim.mail.microsoft` and
  `selector2._domainkey` →
  `selector2-mino-co-at._domainkey.kanzleifiala.w-v1.dkim.mail.microsoft`.
  These observations are a safety reference, not a substitute for exporting
  the authoritative zone immediately before a change.

## Indexing and URL behavior

`MINO_PROJECT_PREVIEW_BUILD=1` is the explicit project-preview switch. Vite
passes it to the React runtime; both React metadata and the static SEO
postbuild use `robotsDirective()` from `src/config/siteUrl.js`. Preview HTML
uses `noindex, nofollow`; preview `robots.txt` disallows crawling and does not
advertise a sitemap. Normal production uses `index, follow` and points
`robots.txt` at the production sitemap. `validate-dist` rejects a mismatch.
The prerender test checks static metadata with JavaScript disabled and checks
the hydrated metadata across all routes, so hydration cannot replace the
deployment policy with a different value.

URL generation now takes `VITE_SITE_URL` as its active source. Helpers in
`src/config/siteUrl.js` normalize a base URL, retain `/minoconsult` for the
GitHub Pages project site, and produce slash-terminated route URLs. Vite uses
the same URL path for asset and internal navigation bases. SEO generation
derives canonical, reciprocal hreflang, Open Graph, sitemap, robots sitemap
reference, JSON-LD IDs, `llms.txt`, `llms-full.txt`, and route Markdown from
that configured base. Social-image URLs use the same helper when an approved
image is configured; currently no social image is configured.

`PRODUCTION_SITE_BASE_URL` is reserved as `https://www.mino.co.at/`, derived
from the confirmed business domain. It is not selected implicitly. The normal
build continues to use the GitHub Pages URL in `.env.production`, which keeps
the existing public site indexable. The project-preview build uses the same
project URL and base but adds noindex. CNAME output is limited to root-based,
indexable GitHub Pages output; preview and non-GitHub hosts omit it. The deploy
guard also rejects `npm run deploy` when the configured provider is not GitHub
Pages.

The first hydration run found a test-fixture mismatch: the synthetic
development React bundle saw `localhost` while its static HTML contained the
configured production URL. The fixture now builds with the same
`VITE_SITE_URL` as its HTML. The production/runtime policy was not weakened.

## Hosting assessment

GitHub's current Pages limits state that free Pages hosting is not intended or
allowed for an online business or a site primarily directed at facilitating
commercial transactions. MINO's lead-generation site falls within that
description; a custom domain does not change the hosting terms. Do not select
GitHub Pages as the commercial production host. The live GitHub Pages site was
not deindexed by this work, but migration to an approved commercial host should
be treated as a launch requirement.

World4You offers paid web hosting and documents DNS management, but public
product information does not verify the client's plan, account, active DNS
control, static route-file support, redirects, backups, or support terms. Get
written confirmation for the selected plan. Another commercial host is also
acceptable if it meets those needs.

## Migration checklist

1. Obtain client approval to replace the current WordPress site. Confirm who
   manages the live DNS zone and choose a commercial host whose terms permit
   this business site. Confirm support for static file uploads, route-folder
   `index.html` files, a custom document root, 404 handling, redirects, HTTPS,
   and backup/restore.
2. Back up the current WordPress files/database and export the complete DNS
   zone, including TTLs and all A, AAAA, CNAME, MX, TXT and CAA records. Test
   restoring the site and email. Use the export as the cutover/rollback
   baseline.
3. Configure the new host and stage the `dist/` output without replacing the
   live document root. Verify all 18 routes, direct navigation, slash
   normalization, 404 behavior, contact links, consent behavior, sitemap,
   hreflang, JSON-LD and machine-readable files.
4. Verify domain ownership with the chosen host or a search service using an
   additive TXT record. Keep existing TXT records. Use only the selected
   host's documented web records for `www` and the apex. Preserve MX, SPF,
   DKIM, DMARC, Microsoft verification and unrelated records. Configure
   `mino.co.at` to redirect to HTTPS `www.mino.co.at` if the host supports it.
5. Before final build activation, confirm that the certificate is issued and
   HTTPS works. Use a staging hostname or a local hosts-file override to test
   the intended host before public DNS points there.
6. For the approved cutover, edit `.env.production`:

   ```dotenv
   VITE_SITE_URL=https://www.mino.co.at
   VITE_HOSTING_PROVIDER=<the selected commercial host>
   ```

   Then run `npm run build`. Confirm that all canonical, hreflang, Open Graph,
   sitemap, JSON-LD, `robots.txt`, `llms.txt`, and Markdown URLs use
   `https://www.mino.co.at/`; root production uses `index, follow`; there is
   no `/minoconsult/` leakage and no GitHub Pages CNAME. Upload with the
   selected host's deployment method. `npm run deploy` publishes to the
   `gh-pages` branch and is not the deployment command for another provider.
7. Change only the web DNS records to the values supplied by the selected
   host. Do not change nameservers or mail records as part of the website
   migration. Recheck A/AAAA/CNAME, apex redirect, HTTPS and email delivery.
8. Rollback: restore only the pre-cutover web records and apex redirect from
   the saved DNS export, or restore the backed-up website. Leave all mail,
   verification and unrelated records intact. Revert `.env.production` to
   the current GitHub Pages base if a replacement build must be prepared.

## Search handoff

- Verify the `mino.co.at` domain property in Google Search Console with an
  additive TXT record; submit `https://www.mino.co.at/sitemap.xml` after
  cutover. Review selected canonicals, coverage, crawl errors and both
  languages. Use Change of Address only if Google's eligibility checks allow
  the project-path-to-domain move.
- Verify the new site in Bing Webmaster Tools and submit its sitemap.
- After the destination is live, change the Google Business Profile website
  URL to `https://www.mino.co.at/`.
- Monitor old and new URL indexing, broken links, sitemap processing, 404s,
  redirects and Search Console/Bing crawl errors. Do not keep duplicate old
  content indexable.
- GitHub Pages project hosting cannot issue route-level HTTP 301 redirects
  from the old project URL. A static redirect page is not a permanent HTTP
  redirect. Decide whether to retain a static handoff page or let old paths
  return 404; do not promise 301 behavior that the host cannot provide.

No Search Console, Bing, Google Business Profile, registrar, DNS or hosting
account was created or changed.

## Validation performed

All builds were local. The custom-domain build was an environment-only
simulation; `.env.production` was not changed to activate it. `dist/` was
restored to the currently configured GitHub Pages production build.

| Configuration | Result |
| --- | --- |
| Current production (`ristohajdukovic.github.io/minoconsult`) | `npm run build` passed. Postbuild validated 18 routes, metadata/hreflang/JSON-LD/sitemap/robots, 262 content checks, 942 machine-readable checks and performance budgets. `npm run test:prerender` passed 2,209 checks; `npm run test:a11y` passed 332 checks. Robots remained `index, follow`. |
| Project preview (`MINO_PROJECT_PREVIEW_BUILD=1`) | `npm run build:project-preview` passed with full postbuild. `npm run test:prerender` passed 2,209 checks and `npm run test:a11y` passed 332 checks. Robots stayed `noindex, nofollow` after hydration; `robots.txt` disallowed crawling and omitted the sitemap. URLs retained `/minoconsult/`. |
| Reserved production origin (local-only env: `https://www.mino.co.at`, provider label `World4You Webhosting`) | `npm run build` and `npm run test:prerender` passed (2,209 checks). Generated routes, metadata, sitemap, JSON-LD and llms links used the root production origin; internal route navigation used the root base; no GitHub Pages CNAME was generated. No DNS or deploy occurred. |

The prerender matrix directly visited all 18 routes, checked both slash forms
for unknown routes, static and hydrated indexing metadata, reciprocal
hreflang, canonical and Open Graph URLs, sitemap URLs, navigation links and
language switching. The preview and custom-root configurations both passed.

## Remaining approvals and activation requirements

- Written approval to replace the live WordPress site and confirmation of who
  controls the authoritative DNS zone.
- Selection and plan-level confirmation of a commercial host, including its
  web-record values, static route support, redirects, HTTPS, backups, support
  and permitted commercial use.
- A current DNS export and verified website/email backup before cutover.
- Approval for the exact cutover window and the final domain-based build.
- Search Console, Bing and Google Business Profile access/approval for the
  handoff steps.

## Sources checked 2026-12-12

- [GitHub Pages usage limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [GitHub Pages domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- [World4You DNS instructions](https://faq.world4you.com/de/articles/4402-wo-und-wie-kann-ich-dns-eintraege-dns-records-setzen-und-aendern)
- [World4You Webhosting](https://www.world4you.com/hosting) and [World4You terms](https://www.world4you.com/unternehmen/agb)
- [Google Search Console domain verification](https://support.google.com/webmasters/answer/9008080), [Search Console property settings](https://support.google.com/webmasters/answer/7687465), [Bing Webmaster Tools verification](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b), [Bing sitemap setup](https://www.bing.com/webmasters/help/getting-started-checklist-66a806de), and [Google Business Profile website editing](https://support.google.com/business/answer/3039617)
