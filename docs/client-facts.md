# Client facts

The only source for business facts in public copy, together with `src/config/`. Anything not listed under "Confirmed" is unknown: mark it `TODO_CLIENT` and do not render it.

## Confirmed

### Services

Confirmed by the client in a handwritten note dated 29 November 2026:

- Steuerberatung
- Buchhaltung
- Einkommensteuererklärung
- Arbeitnehmerveranlagung
- Steuererklärung
- Kleinunternehmer

Client-supplied service scope from the handwritten note:

- Buchhaltung includes preparing the Umsatzsteuervoranmeldung (UVA).
- Steuererklärungen include taking over contact with the Finanzamt.

### Structured-data services

The shared service registry and `Service` schema flags are in `src/config/services.js`. Only Buchhaltung/Knjigovodstvo and Steuerberatung/Porezno savjetovanje receive `Service` nodes; publication of a page does not confirm its scope.

### Meeting hours

Monday, Wednesday and Friday, 09:00–18:00.

Runtime source: `src/config/site.js` `MEETING_HOURS`, referenced by `verifiedBusinessFacts.officeHours`. Rendered via `formatMeetingHours()` in the home hero schedule line, service hero contact card, footer, and booking dialog.

### Publication assets awaiting replacement or approval

- Hero image: placeholder, owner-approved design element; replace with an approved photo before launch.
- Reviews: not yet supplied; record rating, count, profile URL and the selected quotes here before enabling.

### Languages

- Deutsch
- Hrvatski/BKS

Runtime source: `verifiedBusinessFacts.consultationLanguages` (codes `de`, `hr`, also used for JSON-LD `availableLanguage`); display text from `src/config/site.js` `CONSULTATION_LANGUAGE_LABELS`.

### Adviser

Mag. Tomislav Siketic, Steuerberater.
The Croatian Impressum displays this as "Steuerberater (porezni savjetnik)". JSON-LD uses the confirmed title "Steuerberater" in both languages.

### Company and contact

Values as held in `src/config/site.js` and `src/config/verifiedBusinessFacts.js`. Change them there first, then here.

| Fact | Value | Source |
| --- | --- | --- |
| Company | MINO Consulting KG | `site.js` `SITE_NAME` |
| Address | Geblergasse 95/8, 1170 Wien | `site.js` `OFFICE_ADDRESS` |
| Office phone | +43 1 90 680 200 | `site.js` `OFFICE_PHONE` |
| Mobile phone | +43 660 21 99 444 | `site.js` `MOBILE_PHONE` |
| Email | office@mino-consulting.at | `site.js` `CONTACT_EMAIL` |
| Firmenbuch | FN 157894y, Handelsgericht Wien | `verifiedBusinessFacts.js` `commercialRegisterNumber`, `commercialRegisterCourt` |

## Offered; exact scope awaits written confirmation

These services are offered — confirmed verbally by the client to Risto, reported 2026-11-30; exact scope awaiting written confirmation:

- Lohnverrechnung.
- Jahresabschluss.
- Unternehmensgründung and Gründer advice.

The verbal confirmation establishes that the services are offered. It does not confirm the specific tasks, deliverables, or exclusions stated in their page copy.

## Open questions for the client

- Which consultation formats are offered: in person, phone or online?
- Exact scope of each service?
- Are phone and email answered on Tuesday and Thursday?
- Published price or range for Arbeitnehmerveranlagung? Billing model for the rest?
- Response time for enquiries? Are new mandates accepted?
- Bio, KSW profile URL, photos, client portal, Google Business Profile access.
- Confirm target audiences: private persons, small companies (hero text and metas).

## Copy pending client approval

The following page claims describe specific service scope and are not confirmed by the facts above. Keep them marked for client review; this list does not approve or rewrite the page copy.

| Page | Scope claims pending approval |
| --- | --- |
| DE `/` | Target audiences (private persons and small companies); advice to private persons and companies; home-card claims about payroll tasks, annual-closing documents, and tax questions and document storage around a start-up. |
| HR `/hr/` | Target audiences (private persons and small companies); advice to private persons and companies; home-card claims about payroll tasks, annual financial statements, and tax questions and document storage around starting a business. |
| DE `/lohnverrechnung-wien` | Payroll and salary calculations; employee master data, working time, absences and monthly changes; payroll-to-accounting data transfer; employee registrations; suitability for small employers; labor-law service exclusions. |
| HR `/hr/obracun-placa-bec` | Payroll calculations; employee master data, working time, absences and monthly changes; payroll-to-accounting data transfer; employee registrations; suitability for small employers; labor-law service exclusions. |
| DE `/jahresabschluss-wien` | Sorting accounting records and accounts; reconciling open invoices and bank documents; preparing annual closing material; inventory and fixed-asset details; deadlines and handover for tax returns. |
| HR `/hr/godisnji-obracun-bec` | Preparing accounting records and accounts for annual statements; reconciling open invoices and bank documents; inventory and fixed-asset details; deadlines and handover for tax returns. |
| DE `/steuerberatung-gruender-wien` | Advice on taxes, invoices, VAT and FinanzOnline before a business starts; setting up bookkeeping and document storage; service boundaries for legal and notarial work. |
| HR `/hr/porezno-savjetovanje-poduzetnici-bec` | Advice on taxes, invoices, VAT and FinanzOnline before a business starts; setting up bookkeeping and document storage; service boundaries for legal and notarial work. |
| DE `/unternehmensgruendung-wien` | Tax and bookkeeping advice around company formation; invoice and VAT questions; setting up bookkeeping and document storage; service boundaries for legal and notarial work. |
| HR `/hr/osnivanje-tvrtke-bec` | Tax and bookkeeping advice around company formation; invoice and VAT questions; setting up bookkeeping and document storage; service boundaries for legal and notarial work. |

## Carried over from original imprint — verify

These items were present in the original imprint or privacy text. They have not been confirmed in the client facts and must not be treated as approved runtime facts:

- UID number: ATU10543606.
- Rulas GmbH is an unlimited-liability partner and was registered on 28 April 2022.
- KSW street address: Schönbrunner Straße 222-228 / Stiege 1 / 6. OG, 1120 Wien.
- GitHub Pages serves the site at `ristohajdukovic.github.io/minoconsult`.
- Connection and server-log statements, including the data recorded and the hosting provider's processing and retention.
- Booking-form data stays in browser state, is not stored in local storage or a site database, and is sent only if the visitor sends the prepared email.
- Google Maps receives or may receive technical data such as an IP address after consent; the consent preference is stored as `googleMaps: true` under `mino_privacy_preferences_v1`.
- Source Serif 4, Figtree and images load locally without Google Fonts, Unsplash or another external asset CDN.
- Website URL: www.mino-consulting.at.
- KSW URL: www.ksw.or.at.
