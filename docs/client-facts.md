# Client facts

Public business facts come only from this file and `src/config/`. Unknown claims stay marked `TODO_CLIENT` and must not render.

## Confirmed

### Client questionnaire (2026-12-02)

- Email: `office@mino.co.at`.
- Website domain: `www.mino.co.at`. The public site remains on GitHub Pages until DNS is set; `SITE_BASE_URL` must not change yet.
- WhatsApp Business uses the approved mobile number: `https://wa.me/436602199444`.
- Clients include all industries, self-employed people, companies and private individuals seeking Arbeitnehmerveranlagung.
- Meetings are by phone or in person at the office. The first meeting is free and lasts 30–60 minutes.
- The office closes on Austrian statutory public holidays and over Christmas. The 24 December–6 January closure is an implementation assumption pending confirmation.
- The completed questionnaire gives the UID number `ATU10543606`. This is a client-confirmed value, but an official EU VIES check returned `INVALID` on 2026-12-12; do not publish it until this conflict is resolved (see Official-source checks).
- Lohnverrechnung includes ÖGK registrations and deregistrations, monthly payroll statements, and support during ÖGK or Finanzamt audits (GPLB).
- Bookkeeping includes ongoing bookkeeping and preparing the Umsatzsteuervoranmeldung (UVA). With the client's authorization, MINO submits the UVA to the Finanzamt and receives correspondence about that filing. Documents are accepted at the office or by email. Filing periods follow the current official rules below; the questionnaire's simplified €100,000 statement is not accurate for every business.
- Unternehmensgründung includes pre-start advice, support during formation under authorization, registration of self-employment with the Finanzamt, and applying for a UID number. Legal and notarial work is excluded.
- Jahresabschluss is limited to Einnahmen-Ausgaben-Rechnung for sole proprietors and self-employed people. MINO does not prepare balance sheets for GmbHs or Einkommensteuererklärungen. How the client handles income-tax returns remains an open question. Arbeitnehmerveranlagung remains allowed.
- Emails are read daily and answered as soon as possible. No specific response-time promise is approved.
- MINO accepts new clients and takes over clients changing from another accounting office.

### Client note (2026-12-01)

- Use the home headline “Bilanzbuchhaltung in Wien”.
- Mention Buchhaltung and Lohnverrechnung in the home subline.
- Use “Tomislav Siketic, Geschäftsführer”. Do not use an academic title.
- The registered business activity is Unternehmensberatung.
- The client does not hold the withdrawn professional title “Steuerberater” and does not use an academic title.

### WKO Bilanzbuchhaltungsbehörde register (checked 2026-12-02)

- Register entry: “MINO Consulting KG, BIBU, Geblergasse 95/8, 1170 Wien; Gesetzliche Vertreter: Tomislav Siketic, Rulas GmbH; Gewerberechtlicher Geschäftsführer: Laura Bolehradski”.
- The company is recognized for Bilanzbuchhaltung under the Bilanzbuchhaltungsgesetz 2014 (BiBuG 2014).
- Competent authority for Bilanzbuchhaltung: Präsident der Wirtschaftskammer Österreich, Geschäftsstelle Bilanzbuchhaltungsbehörde, Wiedner Hauptstraße 63, 1045 Wien.
- Berufsrecht: BiBuG 2014, current consolidated text at <https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008571>.

Historical correction (2026-12-01): the earlier public wording “Mag. Tomislav Siketic, Steuerberater” and its Croatian rendering “Steuerberater (porezni savjetnik)” were wrong and are withdrawn.

### Services

- Buchhaltung, Lohnverrechnung, Jahresabschluss and Unternehmensgründung are confirmed with the scope recorded in the 2026-12-02 questionnaire.
- Unternehmensberatung is the registered business activity. The service scope is not confirmed.
- Arbeitnehmerveranlagung advice and preparation are within the confirmed Bilanzbuchhalter authorization. Do not claim preparation of other income or corporate tax returns.
- Contact with the Finanzamt is confirmed for UVA and Arbeitnehmerveranlagung matters within the professional authorization.

### Company and contact

Values are maintained in `src/config/site.js` and `src/config/verifiedBusinessFacts.js`.

| Fact | Value | Source |
| --- | --- | --- |
| Company | MINO Consulting KG | `site.js` `SITE_NAME` |
| Legal form | Kommanditgesellschaft | `verifiedBusinessFacts.js` `legalForm` |
| Address | Geblergasse 95/8, 1170 Wien | `site.js` `OFFICE_ADDRESS` |
| Office phone | +43 1 90 680 200 | `site.js` `OFFICE_PHONE` |
| Mobile phone | +43 660 21 99 444 | `site.js` `MOBILE_PHONE` |
| Email | office@mino.co.at | `site.js` `CONTACT_EMAIL` |
| Firmenbuch | FN 157894y, Handelsgericht Wien | `verifiedBusinessFacts.js` `commercialRegisterNumber`, `commercialRegisterCourt` |
| Registered business activity | Unternehmensberatung | `verifiedBusinessFacts.js` `registeredBusinessActivity`; client note and Firmenbuch |
| Registered since | 14 June 1997 | `verifiedBusinessFacts.js` `registeredSince`; Firmenbuch entry |
| Principal | Tomislav Siketic, Geschäftsführer | Client note dated 2026-12-01 |

### Languages and hours

- Consultation languages: German and Croatian/BKS. Runtime language codes are `de` and `hr` in `src/config/site.js`; display labels also come from that file.
- Meeting hours: Monday–Thursday, 09:00–18:00; Friday, 09:00–15:00. Runtime source: `MEETING_HOURS` in `src/config/site.js`.
- Formats: phone and in person at the office; no online consultation.

## Official-source checks

- **Office district:** Statistics Austria's municipality, locality, street and postal-code directory, created 2026-12-10, lists Geblergasse under Wien,Hernals with postal code 1170. This verifies the district for the confirmed office address only; it does not define the geographic area in which MINO serves clients. See [Statistics Austria directory, Vienna section](https://www.statistik.at/verzeichnis/strassenliste/gemplzstr_9.pdf#page=146).

- **UID:** The client supplied `ATU10543606` in the questionnaire received 2026-12-02. An independent request to the European Commission's official VIES service on 2026-12-12 returned `isValid: false` and `userError: INVALID`; it returned no company name or address. This contradicts the supplied number. The USP describes UID confirmation through FinanzOnline and the EU server ([UID-Bestätigungsverfahren](https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/umsaetze-mit-auslandsbezug/umsatzsteuer-identifikationsnummer/uid-bestaetigungsverfahren.html)). Keep `verifiedBusinessFacts.uidNumber` null and the Impressum section filtered until the client supplies an official FinanzOnline confirmation or corrects the number. The VIES request was `https://ec.europa.eu/taxation_customs/vies/rest-api/ms/AT/vat/10543606`.
- **UVA filing periods:** The official USP page, maintained by the Federal Ministry of Finance and updated 2026-01-01, says the period is based on the previous calendar year's turnover: over €100,000 means monthly; over €55,000 through €100,000 means quarterly. A business in the quarterly category may choose monthly filing by timely filing for the first calendar month. At or below €55,000, filing is generally required only if the Finanzamt instructs the business; exceptions also apply, including excess-credit/late-payment cases. Businesses with only non-taxable exempt sales and no advance payment or credit are also exempt. See [Umsatzsteuervoranmeldung](https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/entstehen-der-steuerschuld-und-pflichten/umsatzsteuervoranmeldung.html). Public copy therefore says monthly or quarterly as required, without repeating a threshold that could mislead exempt businesses.

- **Arbeitnehmerveranlagung scope:** The WKO Bilanzbuchhaltungsbehörde lists advice on Arbeitnehmerveranlagung and preparation and transmission of that declaration to federal tax authorities as a messenger, excluding representation. The official government explanation distinguishes Formular L1 from an Einkommensteuererklärung (Formular E1) for other income. MINO's confirmed scope is advice and preparation of Arbeitnehmerveranlagung; do not imply authority to prepare E1 or to represent clients before federal tax authorities. See [WKO: Berechtigungsumfang Bilanzbuchhalter/in](https://www.wko.at/bilanzbuchhaltungsbehoerde/berechtigungsumfang-bilanzbuchhalter) and [oesterreich.gv.at: Allgemeines zur Arbeitnehmerveranlagung](https://www.oesterreich.gv.at/de/themen/arbeit_beruf_und_pension/arbeitnehmerveranlagung/Seite.340000).

## Open questions

- Resolve the UID conflict: confirm `ATU10543606` through FinanzOnline or provide the correct UID before it is added to public content.
- Confirm the competent trade authority for Unternehmensberatung and the Kammer/Fachgruppe details required in the Impressum.
- Confirm the exact scope of Unternehmensberatung.
- Confirm whether and how MINO cooperates with 3Partner Steuerberatung OG.
- Confirm MINO's geographic service area before adding an `areaServed` claim to structured data or copy.
- How does the client handle Einkommensteuererklärungen, which Bilanzbuchhalter are not permitted to prepare?
- Confirm Tomislav Siketic's personal qualifications and professional biography; do not infer them from the company's authorization.
- Confirm team size and provide an approved portrait with bilingual alt text.
- Confirm whether the assumed Christmas closure period (24 December–6 January inclusive) is exact.
- Confirm whether BusySpot is used and what it does; confirm whether any calendar synchronization is offered.
- Approve any Google review data and provide access to the Google Business Profile; no reviews or rating are currently approved for publication.
- Confirm the World4You DNS setup before switching `SITE_BASE_URL` to the new domain.
- Are these the most important client questions for the home FAQ?
- Approve the German and Croatian copy before launch.
- Confirm whether a client portal exists.

The client has already been contacted about outstanding questions. That contact is not evidence that any question has been answered; record a written answer here before changing the status or publishing the fact.

## Copy pending client approval

These are scope claims in public copy that go beyond the confirmed facts. This record identifies them for review; it does not confirm the claims.

| Page | Claim types pending approval |
| --- | --- |
| DE `/` and HR `/hr/` | Unternehmensberatung is listed, but its exact scope remains unconfirmed. The home card stays general. |
| DE `/buchhaltung-wien` and HR `/hr/knjigovodstvo-bec` | No service-scope copy is pending. UVA filing periods follow the official guidance recorded above; the client-confirmed service is preparation and submission with authorization. |
| DE `/unternehmensberatung-wien` and HR `/hr/poslovno-savjetovanje-bec` | The general copy does not name specific business-consulting topics or actions; exact scope remains unconfirmed. |
| DE `/lohnverrechnung-wien` and HR `/hr/obracun-placa-bec` | No service-scope copy is pending; the published payroll tasks are in the confirmed questionnaire above. |
| DE `/jahresabschluss-wien` and HR `/hr/godisnji-obracun-bec` | No service-scope copy is pending; the limited annual-accounts scope and exclusions are in the confirmed questionnaire above. |
| DE `/unternehmensgruendung-wien` and HR `/hr/osnivanje-tvrtke-bec` | No service-scope copy is pending; the formation tasks and legal/notarial exclusion are in the confirmed questionnaire above. |
| DE `/arbeitnehmerveranlagung-wien` and HR `/hr/godisnji-obracun-poreza-zaposleni-bec` | Proposed page wording and FAQs await client approval. Service scope remains limited to Arbeitnehmerveranlagung (L1), with no E1 preparation or representation before federal tax authorities. |
| DE `/impressum` and HR `/hr/impressum` | Unternehmensberatung trade authority and Kammer/Fachgruppe details remain `TODO_CLIENT` and do not render. Bilanzbuchhaltung authorization, authority and BiBuG 2014 details are confirmed in the register check above. |
| DE `/datenschutzerklaerung` and HR `/hr/pravila-privatnosti` | Hosting-provider and server-log retention details carried over from earlier text still need factual review. |

## Carried over from the original imprint — verify

These statements were copied from earlier imprint or privacy text. They are not confirmed client facts and are not represented as approved professional details.

- Former professional-body address: Schönbrunner Straße 222-228 / Stiege 1 / 6. OG, 1120 Wien.
- Former professional-body URL: www.ksw.or.at.
- GitHub Pages serves the site at `ristohajdukovic.github.io/minoconsult`.
- Connection and server-log statements, including the data recorded and the hosting provider's processing and retention.
- Booking-form data stays in browser state, is not stored in local storage or a site database, and is sent only if the visitor sends the prepared email.
- Google Maps may receive technical data such as an IP address after consent; the preference is stored as `googleMaps: true` under `mino_privacy_preferences_v1`.
- Source Serif 4, Figtree and images load locally without Google Fonts, Unsplash or another external asset CDN.
- Former website URL: www.mino-consulting.at.
