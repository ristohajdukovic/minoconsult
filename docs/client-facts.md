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
- Lohnverrechnung includes ÖGK registrations and deregistrations, monthly payroll statements, and support during ÖGK or Finanzamt audits (GPLB).
- Bookkeeping includes ongoing bookkeeping. UVA is monthly above €100,000 annual turnover and quarterly up to €100,000. With the client's authorization, MINO registers the UVA with the Finanzamt and receives its correspondence. Documents are accepted at the office or by email.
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

## Open questions

- Confirm the competent trade authority for Unternehmensberatung and the Kammer/Fachgruppe details required in the Impressum.
- Confirm the exact scope of Unternehmensberatung.
- How does the client handle Einkommensteuererklärungen, which Bilanzbuchhalter are not permitted to prepare?
- Confirm whether the assumed Christmas closure period (24 December–6 January inclusive) is exact.
- Confirm the World4You DNS setup before switching `SITE_BASE_URL` to the new domain.
- Are these the most important client questions for the home FAQ?
- Approve the German and Croatian copy before launch.
- Provide an approved portrait; confirm whether there is a client portal and provide Google Business Profile access.

## Copy pending client approval

These are scope claims in public copy that go beyond the confirmed facts. This record identifies them for review; it does not confirm the claims.

| Page | Claim types pending approval |
| --- | --- |
| DE `/` and HR `/hr/` | Unternehmensberatung is listed, but its exact scope remains unconfirmed. The home card stays general. |
| DE `/buchhaltung-wien` and HR `/hr/knjigovodstvo-bec` | No service-scope copy is pending; the published tasks and thresholds are in the confirmed questionnaire above. |
| DE `/unternehmensberatung-wien` and HR `/hr/poslovno-savjetovanje-bec` | The general copy does not name specific business-consulting topics or actions; exact scope remains unconfirmed. |
| DE `/lohnverrechnung-wien` and HR `/hr/obracun-placa-bec` | No service-scope copy is pending; the published payroll tasks are in the confirmed questionnaire above. |
| DE `/jahresabschluss-wien` and HR `/hr/godisnji-obracun-bec` | No service-scope copy is pending; the limited annual-accounts scope and exclusions are in the confirmed questionnaire above. |
| DE `/unternehmensgruendung-wien` and HR `/hr/osnivanje-tvrtke-bec` | No service-scope copy is pending; the formation tasks and legal/notarial exclusion are in the confirmed questionnaire above. |
| DE `/impressum` and HR `/hr/impressum` | Unternehmensberatung trade authority and Kammer/Fachgruppe details remain `TODO_CLIENT` and do not render. Bilanzbuchhaltung authorization, authority and BiBuG 2014 details are confirmed in the register check above. |
| DE `/datenschutzerklaerung` and HR `/hr/pravila-privatnosti` | Hosting-provider and server-log retention details carried over from earlier text still need factual review. |

## Carried over from the original imprint — verify

These statements were copied from earlier imprint or privacy text. They are not confirmed client facts and are not represented as approved professional details.

- UID number: ATU10543606 remains unverified, marked `TODO_CLIENT`, and does not render.
- Former professional-body address: Schönbrunner Straße 222-228 / Stiege 1 / 6. OG, 1120 Wien.
- Former professional-body URL: www.ksw.or.at.
- GitHub Pages serves the site at `ristohajdukovic.github.io/minoconsult`.
- Connection and server-log statements, including the data recorded and the hosting provider's processing and retention.
- Booking-form data stays in browser state, is not stored in local storage or a site database, and is sent only if the visitor sends the prepared email.
- Google Maps may receive technical data such as an IP address after consent; the preference is stored as `googleMaps: true` under `mino_privacy_preferences_v1`.
- Source Serif 4, Figtree and images load locally without Google Fonts, Unsplash or another external asset CDN.
- Former website URL: www.mino-consulting.at.
