# MINO-03 — Local SEO, multilingual discoverability and structured data

Research and implementation review completed 2026-12-12. This records the state on `p9-conversion`; it does not authorize or perform a deployment.

## Research findings

- Google recommends accurate LocalBusiness data and the most specific applicable business type. `AccountingService` is a Schema.org subtype of `Organization`, `LocalBusiness` and `FinancialService. Structured data can help Google understand an entity, but Google does not promise a rich result. Validate against Google tools after the site is publicly crawlable. [Google Local Business](https://developers.google.com/search/docs/appearance/structured-data/local-business), [Google Organization](https://developers.google.com/search/docs/appearance/structured-data/organization), [Schema.org AccountingService](https://schema.org/AccountingService).
- Schema.org models contact languages on `ContactPoint.availableLanguage`, appointment/contact availability on `ContactPoint.hoursAvailable`, and a person's language knowledge on `knowsLanguage`. `Service` supports `provider`, `areaServed`, `url` and `mainEntityOfPage`. `Organization.hasCredential` can reference an `EducationalOccupationalCredential`, which can describe an occupational authorization. These are Schema.org semantics; their presence alone does not make a Google rich result eligible. [Schema.org ContactPoint](https://schema.org/ContactPoint), [Schema.org knowsLanguage](https://schema.org/knowsLanguage), [Schema.org Service](https://schema.org/Service), [Schema.org hasCredential](https://schema.org/hasCredential), [Schema.org EducationalOccupationalCredential](https://schema.org/EducationalOccupationalCredential).
- Google recommends reciprocal, fully qualified language alternates and a self-reference on each version. The site uses `de-AT`, `hr` and `x-default`; the German home route is the fallback. Google says it detects page language algorithmically rather than relying on `hreflang` or `html lang`. [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions).
- Google's AI Search guide calls for useful, accurate, people-first content and says generative AI Search requires no special schema. It also says `llms.txt` does not affect Google Search visibility or rankings; the generated files are a separate machine-readable interface, not a ranking claim. [Google AI Search guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
- Google recommends using the most specific available Business Profile category and only a few categories that describe the core business. Profile category labels must be checked in the current UI; a category cannot be invented. [Google category guidance](https://support.google.com/business/answer/7249669), [Business Profile representation rules](https://support.google.com/business/answer/3038177).

## Metadata audit

Only the two home descriptions changed to put the confirmed office district/postal locality in a concise local context. Titles remain unchanged. The other fourteen descriptions remain as supplied by the existing route content. All 16 titles and all 16 descriptions are unique; descriptions are 120–160 characters (shortest 122, longest 158).

| Route | Previous description | Final description |
| --- | --- | --- |
| `/` | Bilanzbuchhaltung in Wien für Selbständige und Unternehmen aller Branchen sowie Arbeitnehmerveranlagung für Privatpersonen. Deutsch und Kroatisch (BKS). | Bilanzbuchhaltung in 1170 Wien für Selbständige und Unternehmen. Arbeitnehmerveranlagung für Privatpersonen. Deutsch und Kroatisch (BKS). |
| `/hr/` | Knjigovodstvo u Beču za samozaposlene i poduzeća svih djelatnosti te Arbeitnehmerveranlagung za privatne osobe. Njemački i hrvatski (BKS). | Knjigovodstvo u bečkom okrugu Hernals (1170 Wien) za samozaposlene i poduzeća. Arbeitnehmerveranlagung za privatne osobe. Njemački i hrvatski (BKS). |
| `/buchhaltung-wien` | Buchhaltung Wien: Wir buchen Belege, gleichen Bankbewegungen ab und bereiten die UVA vor. Tomislav Siketic, Geschäftsführer. Deutsch und Kroatisch (BKS). | unchanged |
| `/hr/knjigovodstvo-bec` | Knjigovodstvo u Beču: knjižimo račune, usklađujemo izvatke i pripremamo UVA-u. Tomislav Siketic, direktor (Geschäftsführer). Njemački i hrvatski (BKS). | unchanged |
| `/unternehmensberatung-wien` | Unternehmensberatung in Wien: Besprechen Sie Ihr Anliegen mit Tomislav Siketic. Gespräche auf Deutsch und Kroatisch (BKS). | unchanged |
| `/hr/poslovno-savjetovanje-bec` | Poslovno savjetovanje u Beču: Razgovarajte s Tomislavom Siketicem o Vašem upitu. Razgovori na njemačkom i hrvatskom (BKS). | unchanged |
| `/lohnverrechnung-wien` | Lohnverrechnung Wien: Besprechen Sie mit Tomislav Siketic, Geschäftsführer, welche Aufgaben anstehen. Gespräche auf Deutsch und Kroatisch (BKS). | unchanged |
| `/hr/obracun-placa-bec` | Obračun plaća u Beču: Tomislav Siketic, direktor (Geschäftsführer), razgovara o potrebnim zadacima. Razgovaramo na njemačkom i hrvatskom (BKS). | unchanged |
| `/jahresabschluss-wien` | Jahresabschluss Wien: Tomislav Siketic, Geschäftsführer, bespricht mit Ihnen Unterlagen. Gespräche auf Deutsch und Kroatisch (BKS). | unchanged |
| `/hr/godisnji-obracun-bec` | Godišnji financijski izvještaji u Beču: Tomislav Siketic, direktor (Geschäftsführer), razgovara o dokumentaciji i postupku. Njemački i hrvatski (BKS). | unchanged |
| `/unternehmensgruendung-wien` | Unternehmensgründung Wien: Besprechen Sie Ihren Plan und Fragen zu Unterlagen und Buchhaltung. Tomislav Siketic, Geschäftsführer. Deutsch und Kroatisch (BKS). | unchanged |
| `/hr/osnivanje-tvrtke-bec` | Osnivanje tvrtke u Beču: plan, dokumenti i knjigovodstvo. Tomislav Siketic, direktor (Geschäftsführer). Njemački i hrvatski (BKS). | unchanged |
| `/impressum` | Impressum in Wien: Unternehmensangaben der MINO Consulting KG, Firmenbuchnummer FN 157894y, Handelsgericht Wien. Tomislav Siketic, Geschäftsführer. | unchanged |
| `/hr/impressum` | Impresum u Beču: MINO Consulting KG, FN 157894y, Handelsgericht Wien. Tomislav Siketic, direktor (Geschäftsführer). U Austriji. | unchanged |
| `/datenschutzerklaerung` | Datenschutz bei MINO Consulting KG in Wien: Kontakt, E-Mail-Anfragen und Datenschutzeinstellungen. Informationen für Besucher auf Deutsch und Kroatisch (BKS). | unchanged |
| `/hr/pravila-privatnosti` | Pravila privatnosti društva MINO Consulting KG u Beču: kontakt, upiti e-poštom i postavke privatnosti. Informacije na njemačkom i hrvatskom (BKS). | unchanged |

Titles, unchanged and unique:

- DE: `Bilanzbuchhaltung Wien | MINO Consulting KG`; `Buchhaltung Wien | MINO Consulting KG`; `Unternehmensberatung Wien | MINO Consulting KG`; `Lohnverrechnung Wien | MINO Consulting KG`; `Jahresabschluss Wien | MINO Consulting KG`; `Unternehmensgründung Wien | MINO Consulting KG`; `Impressum | MINO Consulting KG`; `Datenschutzerklärung | MINO Consulting KG`.
- HR: `Računovodstvo u Beču | MINO Consulting KG`; `Knjigovodstvo u Beču | MINO Consulting KG`; `Poslovno savjetovanje u Beču | MINO Consulting KG`; `Obračun plaća u Beču | MINO Consulting KG`; `Godišnji financijski izvještaji (Jahresabschluss) u Beču | MINO Consulting KG`; `Osnivanje tvrtke u Beču | MINO Consulting KG`; `Impresum | MINO Consulting KG`; `Pravila privatnosti | MINO Consulting KG`.

All pages keep their existing route-local canonical, reciprocal `de-AT`/`hr` alternates and `x-default`. `html lang` and WebPage `inLanguage` remain `de-AT` or `hr`; Open Graph locale pairs remain `de_AT`/`hr_HR`. The `SITE_BASE_URL` remains `https://ristohajdukovic.github.io/minoconsult`; the reserved `www.mino.co.at` domain is not active in canonical metadata yet.

## Search intent and local information

| Search intent candidate | Existing page coverage and decision |
| --- | --- |
| Bilanzbuchhaltung Wien; Buchhaltung Wien | DE home title/H1 and bookkeeping route title, H1 and description. Keep the existing natural wording. |
| Buchhaltung 1170 Wien; office in Hernals | DE home description now names `1170 Wien`; the visible contact section names Wien-Hernals. The full street address remains visible. HR home description and contact copy name Hernals and 1170 Wien. |
| Buchhaltung für Selbständige Wien | Home copy identifies self-employed clients; bookkeeping pages explain the work. No district pages were added. |
| Kroatischsprachige Buchhaltung Wien; Buchhaltung auf Deutsch und Kroatisch | Home copy names German and Croatian (BKS); route content and localized page pairs make the language and service connection clear without repeated keyword strings. |
| Lohnverrechnung Wien; Unterstützung bei Unternehmensgründung Wien | Dedicated DE/HR service pairs use the service term and Vienna locality in their route metadata and page headings. |
| Knjigovodstvo u Beču; Računovodstvo u Beču | HR home and bookkeeping route use these established terms naturally. |
| Knjigovođa u Beču | Not added as an exact phrase: it frames the search around an individual practitioner, while the verified entity and public role are MINO Consulting KG and Tomislav Siketic, Geschäftsführer. |
| Obračun plaća u Austriji; otvaranje firme u Austriji; bookkeeping for self-employed people in Austria; annual employee tax settlement in Austria | Pages explain Austrian processes and official terms where useful. No client service-area statement or national coverage claim is made. |

The office district was checked against Statistics Austria's municipality, locality, street and postal-code directory (created 2026-12-10), which lists Geblergasse, PLZ 1170, under Wien,Hernals. This maps the office address; it does not prove a separate client catchment area. JSON-LD retains Wien as the office's `addressLocality` and omits `areaServed` until the client confirms the geographic service area. No national coverage, parking, transit or other office is claimed. [Statistics Austria directory](https://www.statistik.at/verzeichnis/strassenliste/gemplzstr_9.pdf#page=146).

## Structured-data changes

- The Organization/AccountingService identity remains `${SITE_BASE_URL}/#organization`, with `name`, canonical home `url`, Austrian `PostalAddress`, primary telephone, email, and the existing Tomislav `employee` relationship. `areaServed` is omitted because the client has not confirmed a geographic catchment area. The real public SVG logo is now emitted as an absolute URL. No `sameAs`, review, rating, UID, VAT ID or unverified personal professional title was added.
- The linked logo's SVG viewBox is 343.55×142.81. Both dimensions exceed Google's 112 px minimum, but its URL must still be crawlable/indexable and the horizontal artwork should be checked on a white background after publication. [Google logo guidance](https://developers.google.com/search/docs/appearance/structured-data/organization).
- When `PROFESSION.bibuVerified` is true, the Organization description remains localized and the company-level BiBuG 2014 authorization is represented with `hasCredential` / `EducationalOccupationalCredential`, localized credential name and category, and the confirmed Bilanzbuchhaltungsbehörde/WKO recognizer. It is not attributed to Tomislav personally or to Laura Bolehradski.
- `Organization.availableLanguage` and `Organization.openingHoursSpecification` were removed. The confirmed Monday–Friday consultation schedule and `de`/`hr` availability are attached to a stable `ContactPoint` using `hoursAvailable` and `availableLanguage`; the Person node uses `knowsLanguage`. Thus the recurring schedule is not presented as general walk-in business opening hours. Public-holiday and Christmas exceptions are enforced in the booking options but are not encoded as date-specific ContactPoint exceptions.
- Confirmed Service nodes keep their configured short name and visible page intro; each has a route canonical `url`, the Organization provider, and a `mainEntityOfPage` link to the corresponding WebPage. The WebPage still points back through `mainEntity`. No `areaServed` value is emitted until the client confirms it. The service registry safeguard excludes unpublished services and the unconfirmed-scope Unternehmensberatung page.
- Google recommends LocalBusiness/Organization data on the home or one organization page; this implementation keeps the project's existing graph on every prerendered route so its references stay local and verifiable. The local validator checks JSON syntax, identifiers, relationships, and facts. It does not certify Google rich-result eligibility. The Rich Results Test and Search Console URL Inspection remain post-publication checks.

The full per-route graph is checked by `scripts/validate-dist.mjs` and `scripts/test-prerender.mjs`. Each generated HTML route is checked against route metadata, `SITE_BASE_URL`, reciprocal alternates, localized OG data, configured contact values and hours, professional authorization, Service/WebPage relationships and visible service scope. Generated `llms.txt`, `llms-full.txt` and per-route Markdown are checked against the same source config, including the verified address and office district.

## Google Business Profile readiness checklist

This is a preparation sheet only. No profile was created, claimed, edited or linked.

| Field | Client-confirmed value or action |
| --- | --- |
| Business name | MINO Consulting KG. Use the real-world name as shown in the register; do not add keywords. |
| Address | Geblergasse 95/8, Hernals, 1170 Wien, Austria. Confirm the building entry and profile pin in the account before publishing. |
| Contact numbers | Office `+43 1 90 680 200`; mobile `+43 660 21 99 444`. Email `office@mino.co.at`. |
| Website | Current canonical site: `https://ristohajdukovic.github.io/minoconsult/`. Planned domain: `https://www.mino.co.at/`, only after DNS/HTTPS is ready and `SITE_BASE_URL` is switched. |
| Category candidates | Check the current profile UI for the closest category to **bookkeeping service**; consider a payroll category only if available and accurate. Use the fewest relevant choices. Do not select a tax-adviser category or invent a category label. |
| Services | Confirmed: bookkeeping including UVA preparation/submission with authorization; payroll; limited Einnahmen-Ausgaben-Rechnung; company-formation support. Do not publish specific Unternehmensberatung services until its scope is approved. |
| Hours | Confirmed consultation availability: Monday–Thursday 09:00–18:00; Friday 09:00–15:00. Confirm how to represent appointment-only availability in the profile; do not imply walk-in access. Austrian public holidays and 24 December–6 January are closed. |
| Languages | German and Croatian. The site labels its bilingual service “Deutsch und Kroatisch (BKS)” / “njemački i hrvatski (BKS)”; do not add separate Serbian or Bosnian service claims. |
| Business description draft | DE: “MINO Consulting KG bietet Buchhaltung mit UVA-Vorbereitung und -Abgabe, Lohnverrechnung, Einnahmen-Ausgaben-Rechnung und Unterstützung bei Unternehmensgründungen. Gespräche finden telefonisch oder im Büro in 1170 Wien statt. Wir sprechen Deutsch und Kroatisch (BKS).” HR: “MINO Consulting KG pruža knjigovodstvo uz pripremu i podnošenje austrijske prijave PDV-a (UVA), obračun plaća, obračun prihoda i rashoda te podršku pri osnivanju poduzeća. Razgovori se održavaju telefonom ili u uredu u bečkom okrugu Hernals (1170 Wien). Razgovaramo na njemačkom i hrvatskom (BKS).” These are fact-based drafts; obtain copy approval before adding them to a profile. |
| Photographs | Use only authentic, approved images of the real office/exterior, interior and business materials. Google recommends JPG/PNG, 10 KB–5 MB, 720×720 px; minimum 250×250 px; photos should be in focus, well lit and not significantly altered. Do not use a generated office photo. [Google photo guidance](https://support.google.com/business/answer/6103862). |

Google says profile categories should be selected from its current list, should accurately describe the core business and should be few in number. The candidates above are concepts, not claims that a particular category label is currently available. [Google category guidance](https://support.google.com/business/answer/7249669).

## Validation and pending decisions

Validation on the local production build:

- `npm run build`: passed; prerendered 16 routes; validated metadata, hreflang, JSON-LD, sitemap, robots, internal links, 229 bilingual content/trust checks, and 823 machine-readable checks.
- `npm run test:prerender`: passed 1,814 checks across 16 routes, including all route graphs and development-React hydration.
- `npm run test:a11y`: passed 314 accessibility and responsive browser checks.
- `npm run test:quality`: passed 236 production route, image, resilience, 404 and no-JavaScript checks.
- `node scripts/check-performance-budgets.mjs`: passed; largest gzipped route was `hr/index.html` at 6,536 bytes. Largest raw HTML was `hr/index.html` at 32,776 bytes. The raw page ceiling is now 33,000 bytes (from 32,100) to cover the added organization/contact/service metadata; gzip remains capped at 8,000 bytes.
- `git diff --check`: passed. No external Google Rich Results Test or Search Console inspection was run because this work has not been deployed.

Pending before a live profile or domain switch:

- Confirm DNS and HTTPS, then switch `SITE_BASE_URL`; update canonical, sitemap, JSON-LD, hreflang and the published address consistently.
- Confirm which Google Business Profile exists, who controls it, and which category names are available in its current UI.
- Confirm that appointment hours—not walk-in hours—are appropriate for the profile's hours field.
- Approve the proposed profile descriptions and choose real, authorized photographs.
- Add `sameAs` only after official profile URLs are confirmed. Keep reviews and ratings absent until supported by approved data.
- Resolve the existing UID verification conflict and the open scope questions recorded in `docs/client-facts.md` before publishing those facts.
