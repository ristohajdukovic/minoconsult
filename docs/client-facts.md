# Client facts

Public business facts come only from this file and `src/config/`. Unknown claims stay marked `TODO_CLIENT` and must not render.

## Confirmed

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

- Buchhaltung is confirmed. It includes preparing the Umsatzsteuervoranmeldung (UVA).
- Lohnverrechnung, Jahresabschluss, Unternehmensgründung and Gründungsberatung were reported as offered verbally to Risto on 2026-11-30. Their exact scope awaits written confirmation.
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
| Email | office@mino-consulting.at | `site.js` `CONTACT_EMAIL` |
| Firmenbuch | FN 157894y, Handelsgericht Wien | `verifiedBusinessFacts.js` `commercialRegisterNumber`, `commercialRegisterCourt` |
| Registered business activity | Unternehmensberatung | `verifiedBusinessFacts.js` `registeredBusinessActivity`; client note and Firmenbuch |
| Registered since | 14 June 1997 | `verifiedBusinessFacts.js` `registeredSince`; Firmenbuch entry |
| Principal | Tomislav Siketic, Geschäftsführer | Client note dated 2026-12-01 |

### Languages and hours

- Consultation languages: German and Croatian/BKS. Runtime language codes are `de` and `hr` in `src/config/site.js`; display labels also come from that file.
- Meeting hours: Monday, Wednesday and Friday, 09:00–18:00. Runtime source: `MEETING_HOURS` in `src/config/site.js`.

## Open questions

- Confirm the competent trade authority for Unternehmensberatung and the Kammer/Fachgruppe details required in the Impressum.
- Confirm the exact scope of Unternehmensberatung, Gründungsberatung, Lohnverrechnung, Jahresabschluss and Unternehmensgründung.
- Which consultation formats are offered: in person, phone or online?
- Confirm target audiences: private persons and small companies mentioned in hero text and metadata.
- Are phone and email answered on Tuesday and Thursday?
- Published price or range for Arbeitnehmerveranlagung? Billing model for the rest?
- Response time for enquiries? Are new mandates accepted?
- Bio, photos, client portal and Google Business Profile access.

## Copy pending client approval

These are scope claims in public copy that go beyond the confirmed facts. This record identifies them for review; it does not confirm the claims.

| Page | Claim types pending approval |
| --- | --- |
| DE `/` and HR `/hr/` | Audience groups; Lohnverrechnung tasks; business-consulting topics and actions. |
| DE `/buchhaltung-wien` and HR `/hr/knjigovodstvo-bec` | No service-scope claim beyond the confirmed bookkeeping and UVA work. |
| DE `/unternehmensberatung-wien` and HR `/hr/poslovno-savjetovanje-bec` | Support about legal form, invoices, FinanzOnline and bookkeeping. |
| DE `/lohnverrechnung-wien` and HR `/hr/obracun-placa-bec` | Payroll tasks, data required and steps before engagement. |
| DE `/jahresabschluss-wien` and HR `/hr/godisnji-obracun-bec` | Annual-statement tasks, document review and work sequence. |
| DE `/gruendungsberatung-wien` and HR `/hr/savjetovanje-osnivaci-bec` | Start-up questions, including legal form, invoices, FinanzOnline and bookkeeping. |
| DE `/unternehmensgruendung-wien` and HR `/hr/osnivanje-tvrtke-bec` | Formation-related tasks, document review and next steps. |
| DE `/impressum` and HR `/hr/impressum` | Unternehmensberatung trade authority and Kammer/Fachgruppe details remain `TODO_CLIENT` and do not render. Bilanzbuchhaltung authorization, authority and BiBuG 2014 details are confirmed in the register check above. |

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
- Website URL: www.mino-consulting.at.
