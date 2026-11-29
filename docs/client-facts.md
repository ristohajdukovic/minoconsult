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

### Meeting hours

Monday, Wednesday and Friday, 09:00–18:00.

Runtime source: `src/config/site.js` `MEETING_HOURS`, referenced by `verifiedBusinessFacts.officeHours`. Rendered via `formatMeetingHours()` in the hero contact card and the footer.

### Languages

- Deutsch
- Hrvatski/BKS

Runtime source: `verifiedBusinessFacts.consultationLanguages` (codes `de`, `hr`, also used for JSON-LD `availableLanguage`); display text from `src/config/site.js` `CONSULTATION_LANGUAGE_LABELS`.

### Adviser

Mag. Tomislav Siketic, Steuerberater.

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

## Unconfirmed: keep behind a flag

Render these services only after the client confirms them:

- Lohnverrechnung
- Jahresabschluss
- Unternehmensgründung

## Open questions for the client

- Are Lohnverrechnung, Jahresabschluss and Unternehmensgründung still offered?
- Are phone and email answered on Tuesday and Thursday?
- Published price or range for Arbeitnehmerveranlagung? Billing model for the rest?
- Response time for enquiries? Are new mandates accepted?
- Bio, KSW profile URL, photos, client portal, Google Business Profile access.
