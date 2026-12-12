# MINO-01 — Client facts reconciliation

Checked 2026-12-12 against the client questionnaire received 2026-12-02 and the current public pages, runtime configuration, structured data and generated HTML.

## Result

- **UID:** The client-confirmed value `ATU10543606` conflicts with the official EU VIES result from 2026-12-12 (`isValid: false`, `userError: INVALID`; no company name or address returned). I recorded the client confirmation and the independent result separately in `docs/client-facts.md`. The public UID remains withheld: `verifiedBusinessFacts.uidNumber` is `null`, and the conditional Impressum section is removed by the shared `TODO_CLIENT` filter. Do not publish the value until the client confirms it through FinanzOnline or provides a corrected number.
- **Professional positioning:** Public identity remains Tomislav Siketic, Geschäftsführer; Croatian copy uses direktor (Geschäftsführer). The Person JSON-LD reads the configured name and job title. The company's Bilanzbuchhaltung authorization remains in `src/config/profession.js`; no personal authorization or academic title is claimed.
- **UVA:** The prior copy treated every business up to €100,000 as quarterly. Current USP guidance uses previous-calendar-year turnover: over €100,000 monthly; over €55,000 through €100,000 quarterly; at or below €55,000 generally only when the Finanzamt requires filing, with exceptions. A business in the quarterly category can choose monthly filing by timely filing for the first calendar month. The service copy now describes monthly or quarterly preparation by the applicable rules and business situation. Both languages limit correspondence to the UVA filing made under authorization.

## Confirmed-fact cross-check

| Fact | Source and public use | Result |
| --- | --- | --- |
| Name and role | `verifiedBusinessFacts.js`; home About, Impressum and Person JSON-LD | Tomislav Siketic, Geschäftsführer; HR uses direktor (Geschäftsführer). No academic title or personal Steuerberater/Bilanzbuchhalter claim. |
| Languages | `SUPPORTED_LANGUAGES` and localized labels in `site.js`; contact copy and JSON-LD | German and Croatian (BKS); structured data uses `de` and `hr`. No additional language is advertised. |
| First meeting | `verifiedBusinessFacts.js`; home note, FAQ and booking flow | Free, 30–60 minutes. |
| Meeting formats | `consultationFormats` in `verifiedBusinessFacts.js`; home FAQ and booking options | Phone and in person at the office. No online option is offered. |
| Hours | `MEETING_HOURS` in `site.js`; contact card, FAQ, footer and OpeningHoursSpecification | Monday–Thursday 09:00–18:00; Friday 09:00–15:00. Public output matches the config. |
| New clients and office changes | `acceptsNewClients` and `acceptsClientsChangingOffice` in `verifiedBusinessFacts.js`; home FAQs | Both language versions follow the confirmed status; the customer-content status is checked against the shared fact. |
| Client groups | Questionnaire and home hero copy | Self-employed people, companies from all industries and private individuals seeking Arbeitnehmerveranlagung are represented in both languages. |
| Documents and email | Questionnaire; bookkeeping page and home FAQ | Documents can be delivered by email or in person. The FAQ says emails are read daily and answered as soon as possible; it promises no fixed response time. |
| Prices | Questionnaire; home FAQ | No service price is published. The FAQ says costs are discussed in the free first meeting. |
| Contact | `site.js`; contact sections, Impressum and Organization JSON-LD | `office@mino.co.at`, both configured phone numbers, address and the approved WhatsApp Business link are consistent. |
| UID in output | `verifiedBusinessFacts.uidNumber` and the shared content filter | The value and the UID section are absent from generated HTML pending resolution of the VIES conflict. |

No metadata, component or visual changes were needed. The build regenerated the route metadata and JSON-LD and validated both Impressum routes.

## Official sources consulted

- [USP: Umsatzsteuervoranmeldung](https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/entstehen-der-steuerschuld-und-pflichten/umsatzsteuervoranmeldung.html), content responsible: Bundesministerium für Finanzen; updated 2026-01-01. It specifies prior-year turnover bands, filing-period exceptions and the monthly-period option.
- [USP: UID-Bestätigungsverfahren](https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/umsaetze-mit-auslandsbezug/umsatzsteuer-identifikationsnummer/uid-bestaetigungsverfahren.html), content responsible: Bundesministerium für Finanzen; updated 2026-01-01. It describes FinanzOnline and the EU server as confirmation channels.
- [European Commission VIES request for AT 10543606](https://ec.europa.eu/taxation_customs/vies/rest-api/ms/AT/vat/10543606), checked 2026-12-12. The response was `{"isValid":false,"userError":"INVALID","name":"---","address":"---"}`. This is a negative independent result, not a confirmation of the client's supplied value.

## Open client decisions retained

The launch checklist and client-facts record keep the UID conflict, Unternehmensberatung scope, trade-authority and WKO chamber/Fachgruppe details, cooperation with 3Partner Steuerberatung OG, handling of Einkommensteuererklärungen, personal qualifications and biography, team size, approved portrait, exact Christmas closure, BusySpot and calendar synchronization, Google reviews, client-portal status, and launch-copy approval open. The client was contacted about these questions; that message is not an answer.

## Files changed

- `docs/client-facts.md` — record client confirmation separately from the VIES conflict; correct UVA rules; preserve open questions.
- `docs/internal/launch-checklist.md` — surface the UID conflict and outstanding client decisions.
- `src/config/verifiedBusinessFacts.js`, `src/config/customerContent.js` — keep the public UID field null and align the new-client status with the confirmed fact.
- `src/content/de/services-and-legal.js`, `src/content/hr/services.js`, `src/content/de/home.js`, `src/content/hr/home.js` — correct bilingual UVA copy and limit correspondence to the authorized UVA filing.
- `src/content/hr/legal.js` — make the UID section conditional on the verified config value, matching the German Impressum.
- `scripts/test-content-quality.mjs` — guard the withheld UID, UVA wording and client-acceptance FAQs in both languages.
- `docs/internal/MINO-01-client-facts-reconciliation.md` — this record.

## Verification

- `npm run build` — passed; prerendered 16 routes; postbuild route, metadata, hreflang, JSON-LD, internal-link, content-quality and performance checks passed. Content checks: 229. Largest gzipped HTML: 6,228 bytes.
- `npm run test:content` — passed, 229 checks.
- `npm run test:quality` — passed, 236 production route, image, resilience, 404 and no-JavaScript checks.
- `npm run test:prerender` — passed, 1,692 prerender, JSON-LD, crawl-file and hydration checks across 16 routes.
- `npm run test:privacy` — passed, 91 privacy, consent, appointment-request and GitHub Pages checks.
- Generated-output check — new email present; old email absent; configured hours present; the conflicting UID and both UID headings absent from German and Croatian Impressum output.
- No deployment or external-account changes were made.
