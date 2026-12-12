# Production-domain deployment

## Status and hosting decision

The active build configuration remains the GitHub Pages project site at
`https://ristohajdukovic.github.io/minoconsult/`. The intended canonical origin
is reserved as `PRODUCTION_SITE_BASE_URL` in `src/config/site.js`; it is not
active in `.env.production`. No DNS, GitHub Pages settings, host accounts or
deployed files were changed for this preparation.

Do not point `www.mino.co.at` at GitHub Pages as the production hosting plan.
GitHub's published Pages limits say it is not intended or allowed as free
hosting for an online business or a site primarily directed at facilitating
commercial transactions. MINO's lead-generation site falls within that use
description. A custom domain does not change the host's terms.

World4You paid Webhosting is a candidate, not an approved or configured target.
Its current web-hosting offering lists webspace and Let's Encrypt SSL; the
World4You AGB apply to business customers and put responsibility for lawful
content, an imprint and security on the customer. Before buying or changing a
plan, confirm with World4You that the exact plan supports uploading a static
Vite build, serving route-folder `index.html` files, a custom document root,
apex-to-`www` redirects, HTTPS, backup/restore and the required support level.
The general terms and public product page do not confirm a particular account
or hosting plan.

### Public-state checks on 2026-12-12

These are read-only DNS and HTTP observations; they do not prove which account
controls the domain:

- `mino.co.at` and `www.mino.co.at` resolve to A `185.51.8.64` and AAAA
  `2a01:aee0:0:102::11`; `www` currently has address records, not a CNAME.
- The authoritative nameservers returned by the zone are
  `ns1.easyname.eu` and `ns2.easyname.eu`. Confirm where the live zone is
  managed before editing anything; do not assume the World4You panel is
  authoritative.
- Apex mail records currently include MX priority 0
  `mino-co-at.mail.protection.outlook.com`, SPF
  `v=spf1 include:spf.protection.outlook.com -all`, Microsoft verification TXT
  `MS=ms90486538`, DMARC `v=DMARC1;p=none;`, and DKIM CNAMEs
  `selector1._domainkey` / `selector2._domainkey` targeting Microsoft's
  `kanzleifiala.w-v1.dkim.mail.microsoft` records. Preserve all of them.
- `https://mino.co.at/` currently returns a 301 to `https://www.mino.co.at/`.
  The `www` address returns HTTP 200 from Apache and serves WordPress 7.2 with
  the title “Mein Blog”. Confirm whether this is an intended site to replace
  before any upload or DNS cutover.
- The current GitHub Pages URL returns HTTP 200 from GitHub Pages.

### Hosting and DNS handoff

1. Confirm ownership and business approval for replacing the current WordPress
   content at `www.mino.co.at`. Confirm which provider account owns the active
   DNS zone and who can make changes.
2. Select a commercial host and plan. Obtain its current DNS values, document
   root, upload method, redirect support, HTTPS process, backup/restore process,
   terms and support details in the launch record. Do not copy GitHub Pages
   addresses into a World4You zone.
3. Back up the current WordPress site and export the complete current DNS zone.
   Record TTLs and all A, AAAA, CNAME, MX, TXT and CAA records. Test restoring
   both the website and email before scheduling cutover.
4. Build and validate `dist/` locally for the chosen host. Upload it to a
   staging host or a host-provided preview, not to the existing live document
   root. This app includes route-folder `index.html` files and a bilingual
   `404.html`; test direct route loads and unknown paths on the chosen host.
5. Before DNS changes, verify the production domain with the selected host.
   Keep the host-specific verification record. Add only the requested web
   records for `www` and the apex. Preserve MX, SPF, DKIM, DMARC, existing
   verification TXT records, nameservers and unrelated records. If the
   provider supports an apex redirect, configure `mino.co.at` → HTTPS
   `www.mino.co.at`; do not replace apex records needed by the selected host.
6. Wait for the selected host's certificate to be issued, enforce HTTPS, and
   test the apex redirect, canonical `www` URL, all 18 language routes,
   trailing-slash paths, `robots.txt`, sitemap, hreflang, JSON-LD, llms files,
   contact links and the 404 page. Use a hosts-file override or provider
   staging hostname to test the new origin before public DNS points there.
7. Only for the approved cutover, change `VITE_SITE_URL` in
   `.env.production` to `https://www.mino.co.at` (the value of
   `PRODUCTION_SITE_BASE_URL`) and `VITE_HOSTING_PROVIDER` to the actual host.
   Run `npm run build`, inspect every generated origin and upload that build
   using the selected host's approved deployment method. Do not use
   `npm run deploy` for a non-GitHub host; it publishes to the `gh-pages`
   branch.
8. Keep the GitHub Pages project URL available during the search handoff if
   doing so remains permitted and safe. GitHub Pages cannot configure
   server-side 301 redirects for this project path. A static redirect document
   can point old paths to the new site, but it is not an HTTP 301; do not keep
   the old content indexable as a duplicate. If old-path handling is required,
   choose a host that can issue route-level permanent redirects or accept that
   the old project URLs will eventually return 404.

### Email safety and rollback

The website migration does not require changing email DNS. Never replace the
current MX, SPF, DKIM, DMARC, Microsoft verification TXT, or nameserver records
as part of a web cutover. Add a new verification TXT record alongside existing
TXT records; do not replace the record set with a single copied value.

For rollback, restore only the pre-cutover web A/AAAA/CNAME values and any
apex redirect records captured in the DNS snapshot. Leave the mail and
verification records intact. If the host upload or certificate fails, keep the
current production configuration and do not change public DNS.

## Search-engine handoff

After the production domain is verified, available over HTTPS, and returns the
approved site:

1. Verify the `mino.co.at` Domain property in Google Search Console using the
   TXT record Google supplies. Keep existing TXT values and add this value.
2. Submit `https://www.mino.co.at/sitemap.xml` in Search Console. Review
   canonical selection, coverage, crawl errors and indexing for both languages.
   Use Search Console's Change of Address tool only if the old and new verified
   properties are eligible for the project-path-to-domain move.
3. Verify `https://www.mino.co.at/` in Bing Webmaster Tools and submit the
   sitemap. Check crawl and sitemap status after processing.
4. Update the Google Business Profile website field to
   `https://www.mino.co.at/` after the destination is live and accessible.
5. Track broken links, old GitHub Pages impressions, new-domain indexing,
   redirects and 404s through the first migration period. Keep the old URL
   discoverable only as long as needed for supported route migration.

No Google or Bing properties have been created or modified.

## Code and URL behavior

`VITE_SITE_URL` in `.env.production` is the only active site-base setting.
`src/config/siteUrl.js` normalizes route and asset URLs while preserving a
non-root project base. Vite derives its asset base from the same configured
URL. The production URL remains a separate, inactive constant for review.

The build derives canonical, reciprocal hreflang, Open Graph, JSON-LD entity
IDs, sitemap, robots sitemap reference, `llms.txt`, `llms-full.txt` and route
Markdown from that base. Browser navigation uses Vite's `BASE_URL`. Social
image URLs use the same helper if an approved social image is configured; no
social image is currently configured. CNAME generation is limited to
indexable, root-based GitHub Pages builds. Preview builds and non-GitHub hosts
omit it.

`npm run build:project-preview` builds the existing GitHub project-path
preview with `noindex, nofollow` in both prerendered and hydrated metadata.
Normal production builds preserve `index, follow` for the currently active
public GitHub Pages site.

## Sources checked 2026-12-12

- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits): commercial-use restrictions.
- [GitHub custom-domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site): domain verification, DNS records, CNAME, apex and HTTPS behavior. This is reference information only; GitHub Pages is not the selected commercial host.
- [World4You DNS instructions](https://faq.world4you.com/de/articles/4402-wo-und-wie-kann-ich-dns-eintraege-dns-records-setzen-und-aendern).
- [World4You Webhosting](https://www.world4you.com/hosting) and [World4You AGB](https://www.world4you.com/unternehmen/agb): products and general terms; confirm the selected plan and account-specific terms before purchase or cutover.
- [Google Search Console domain verification](https://support.google.com/webmasters/answer/9008080), [Search Console property settings](https://support.google.com/webmasters/answer/7687465), [Bing Webmaster Tools verification](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b), and [Google Business Profile website editing](https://support.google.com/business/answer/3039617).
