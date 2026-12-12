# MINO-04 — Arbeitnehmerveranlagung service page

Implemented and reviewed on `p9-conversion`, 12 December 2026. This is a draft for client review; it does not authorize publication or deployment.

## Professional scope research

- The WKO Bilanzbuchhaltungsbehörde lists advice on Arbeitnehmerveranlagung and preparation and transmission of that declaration to federal tax authorities as a messenger. The permission excludes representation before those authorities. The page therefore describes support with Formular L1, transmission only with the client's authorization, and no representation. It does not claim Steuerberater authorization or unrestricted tax representation. [WKO: Berechtigungsumfang Bilanzbuchhalter/in](https://www.wko.at/bilanzbuchhaltungsbehoerde/berechtigungsumfang-bilanzbuchhalter) (page dated 4 November 2026).
- The federal information page describes Arbeitnehmerveranlagung as a recalculation of wage tax for the year. It may result in a credit or a repayment. It distinguishes Formular L1 from an Einkommensteuererklärung (Formular E1) for other income, including self-employed income. It says the employer or pension-paying body sends the Lohnzettel directly and that supporting receipts should be retained for seven years rather than attached to the application. No current threshold or refund estimate is copied into the page. [oesterreich.gv.at: Allgemeines zur Arbeitnehmerveranlagung](https://www.oesterreich.gv.at/de/themen/arbeit_beruf_und_pension/arbeitnehmerveranlagung/Seite.340000) (last updated 1 January 2026).
- The client-facts record already confirms MINO's Arbeitnehmerveranlagung advice and preparation scope, authorized Finanzamt contact, free first consultation, its 30–60 minute duration, phone and in-person formats, German and Croatian/BKS, and the office in 1170 Wien. These operational statements are rendered from `src/config/site.js` and `src/config/verifiedBusinessFacts.js`.

## Routes and naming

| Language | Route | H1 |
| --- | --- | --- |
| German | `/arbeitnehmerveranlagung-wien/` | Arbeitnehmerveranlagung in Wien |
| Croatian | `/hr/godisnji-obracun-poreza-zaposleni-bec/` | Godišnji obračun poreza za zaposlene u Beču |

The Croatian route keeps the proposed descriptive wording. Its ASCII spelling follows existing route slugs; `zaposleni` makes the employee-specific service clear and avoids suggesting that MINO handles every private tax situation. The Croatian H1 uses natural Croatian and the intro explains the Austrian term *Arbeitnehmerveranlagung* on first mention.

## Proposed page copy

The page copy remains subject to client approval.

### German

**H1:** Arbeitnehmerveranlagung in Wien

**Intro:** Bei der Arbeitnehmerveranlagung (Formular L1) berechnet das Finanzamt die Lohnsteuer für das vergangene Jahr neu. Das Ergebnis kann eine Gutschrift oder eine Nachzahlung sein. Wir beraten Sie, bereiten Formular L1 vor und übermitteln es mit Ihrer Vollmacht als Bote.

The page is for people with wage-taxed employment income or a pension. It explains the documents to prepare, support with reviewing the L1, and the free first consultation by phone or in person at the 1170 Wien office. It states that MINO does not represent clients before federal tax authorities, does not prepare Einkommensteuererklärungen (Formular E1), and does not guarantee a tax credit.

### Croatian

**H1:** Godišnji obračun poreza za zaposlene u Beču

**Intro:** U Austriji se godišnji obračun poreza na dohodak za zaposlene zove Arbeitnehmerveranlagung i provodi se obrascem L1. Finanzamt (austrijska porezna uprava) ponovno obračunava porez na plaću za proteklu godinu; rezultat može biti povrat ili doplata. Savjetujemo Vas, pripremamo obrazac L1 i uz Vašu punomoć šaljemo ga Finanzamtu.

The page limits the service to employees and wage-taxed pension income. It explains the Lohnzettel and supporting receipts, and says the first consultation is free, lasts 30–60 minutes, and can take place by phone or in person in 1170 Wien in German or Croatian (BKS). It excludes representation before federal tax authorities and preparation of Formular E1, and makes no refund promise.

### FAQ topics on both routes

Both language versions have five matching items:

1. What Arbeitnehmerveranlagung means and that recalculation may produce a credit or repayment.
2. Which supporting receipts to prepare, that the employer sends the Lohnzettel, and the seven-year retention period.
3. Whether the first consultation can be in Croatian.
4. The cost and duration of the first consultation.
5. How Formular L1 differs from Formular E1, including the exclusion of E1 preparation.

## Registry and route integration

- Added `employee-tax` to the published services registry with `scopeConfirmed: true` and `schemaService: true`. Its localized route, home-card key, navigation/footer labels, booking topic, and related service IDs live in the registry.
- Added German and Croatian home-card copy and dedicated service-page content. The registry now supplies six homepage cards. At widths of 1024 px and above they form two rows of three; the existing two-column and single-column layouts remain at tablet and mobile widths. Odd future counts that leave a pair use the centered-pair layout.
- Routes, language alternates, canonical URLs, sitemap entries, navigation, footer, related links, the booking topic, JSON-LD, `llms.txt`, `llms-full.txt`, and route Markdown are generated from the existing registry and route architecture. The build generated 18 route pages and found no broken internal links.
- Added a distinct receipt icon. The German H1 includes a soft break between the compound's parts for mobile and desktop readability.
- The six home cards and registry-driven links increased raw home HTML to 33,917 bytes (German) and 34,050 bytes (Croatian). The per-page raw HTML budget is now 34,500 bytes; the gzip budget remains 8,000 bytes. The final largest gzipped route was 6,642 bytes.

## Professional limitations and safeguards

- The page only offers advice and preparation for Arbeitnehmerveranlagung (L1), with transmission as a messenger and a client authorization.
- It explicitly excludes representation before federal tax authorities and preparation of Einkommensteuererklärungen (E1), including self-employed and other income-tax cases.
- Eligibility is not guaranteed, and a refund is not promised; the copy notes that a recalculation can result in a repayment.
- No refund amount, service price, processing time, response-time promise, or claim about handling every private tax situation was added.
- Official legal guidance is recorded in `docs/client-facts.md` before it is used in page copy. The new page's wording and route still need the client's approval.

## Verification

| Command or review | Result |
| --- | --- |
| `npm run build` | Passed. Postbuild prerendered 18 routes, validated metadata, hreflang, JSON-LD, sitemap, robots, internal links, content and performance budgets. |
| `npm run test:content` | Passed 255 checks, including DE/HR route, parity, L1 scope, messenger-only transmission, E1 exclusion, and refund safeguards. |
| `npm run test:navigation` | Passed 272 checks. The browser visited home, all six service pages, and legal pages in DE and HR at desktop and mobile widths. |
| `npm run test:booking` | Passed 113 schedule, localization, fixture, timezone and tamper checks. The new service appears as a topic from the registry. |
| `npm run test:a11y` | Passed 332 accessibility and responsive checks. One earlier attempt timed out waiting for an opened FAQ answer; two subsequent runs passed against the final build. No accessibility assertion was removed or weakened. |
| `npm run test:prerender` | Passed 2,066 prerender, JSON-LD, crawl-file and hydration checks across 18 routes. |
| `npm run test:home` | Passed 351 home layout, image, reviews, footer and mobile-action checks in DE/HR at 390, 1024 and 1440 px. The six cards rendered in registry order and formed the expected desktop rows. |
| Direct screenshot review | Captured both service routes at 390 and 1440 px and both homepage service sections at 390, 1024 and 1440 px. No horizontal overflow; the homepage cards fit the six-card layout. Files are in ignored `artifacts/mino-04/`. |

## Approval and publication

Client approval remains outstanding for the German and Croatian page copy, the Croatian slug, and the visual presentation of the new service card and page. Do not publish until the client approves the copy. No deployment was performed.
