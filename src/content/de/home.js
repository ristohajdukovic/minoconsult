import { CONSULTATION_LANGUAGE_LABELS, CONTACT_EMAIL, formatMeetingHours, MOBILE_PHONE, OFFICE_ADDRESS, OFFICE_CITY, OFFICE_DISTRICT, OFFICE_PHONE, OFFICE_POSTAL_CODE } from '../../config/site.js';
import { formatClosureNote } from '../../config/austrianClosures.js';
import { verifiedBusinessFacts } from '../../config/verifiedBusinessFacts.js';

const home = {
  language: 'de',
  pageTitle: 'Bilanzbuchhaltung Wien | MINO Consulting KG',
  metaDescription: 'Bilanzbuchhaltung in 1170 Wien für Selbständige und Unternehmen. Arbeitnehmerveranlagung für Privatpersonen. Deutsch und Kroatisch (BKS).',
  meta: {
    languageLabel: 'Sprache',
    menuLabel: 'Navigation umschalten',
    appointmentAria: 'Erstgespräch bei MINO Consulting KG anfragen',
    skipLink: 'Zum Hauptinhalt springen',
    primaryNavigationLabel: 'Hauptnavigation',
    stickyNavigationLabel: 'Fixierte Hauptnavigation',
    mobileNavigationLabel: 'Mobile Navigation',
    serviceMenuLabel: 'Weitere Leistungen',
    newWindow: 'öffnet in einem neuen Tab',
  },
  nav: [
    { label: 'Leistungen', href: '#services' },
    { label: 'Über uns', href: '#about' },
    { label: 'Kontakt', href: '#contact' },
  ],
  cta: {
    book: 'Erstgespräch anfragen', mobileBook: 'Anfragen', call: 'Anrufen', learnMore: 'Mehr erfahren',
    callAria: 'MINO Consulting anrufen',
  },
  hero: {
    title: 'Bilanzbuchhaltung in Wien',
    body: 'Wir führen Buchhaltung und Lohnverrechnung für Selbständige und Unternehmen aus allen Branchen. Privatpersonen unterstützen wir bei der Arbeitnehmerveranlagung. Tomislav Siketic spricht Deutsch und Kroatisch (BKS).',
    note: 'Erstgespräch kostenlos, 30–60 Minuten.',
    languages: 'Beratung auf ' + CONSULTATION_LANGUAGE_LABELS.de,
  },
  reviews: {
    title: 'Bewertungen', rating: '{rating} auf Google · {count} Bewertungen', stars: '{rating} von 5 Sternen',
    all: 'Alle Bewertungen auf Google', source: 'Bewertungen aus dem Google-Unternehmensprofil, Stand {updatedAt}',
  },
  footer: { description: 'Bilanzbuchhaltung in Wien · Tomislav Siketic', mapLink: 'In Google Maps öffnen' },
  mobileAction: { label: 'Kontakt aufnehmen', book: 'Erstgespräch anfragen' },
  servicesIntro: {
    title: 'Leistungen',
  },
  services: [
    {
      id: 'bookkeeping-payroll', title: 'Buchhaltung', subtitle: 'Belege, Bankbewegungen und UVA',
      body: 'Wir führen Ihre laufende Buchhaltung und bereiten die Umsatzsteuervoranmeldung (UVA) nach den gesetzlichen Vorgaben vor.',
    },
    {
      id: 'business-consulting', title: 'Unternehmensberatung', subtitle: 'Rechtsform, Rechnungen und Buchhaltung',
      body: 'Wir besprechen Ihr Anliegen zur Unternehmensberatung.',
    },
    {
      id: 'payroll', title: 'Lohnverrechnung', subtitle: 'Stammdaten und Monatsänderungen',
      body: 'Wir melden Beschäftigte bei der ÖGK an und ab und erstellen monatlich Lohn- und Gehaltsabrechnungen.',
    },
    {
      id: 'employee-tax', title: 'Arbeitnehmerveranlagung', subtitle: 'Formular L1 für Arbeitnehmer',
      body: 'Wir beraten Sie zur Arbeitnehmerveranlagung und bereiten das Formular L1 vor.',
    },
    {
      id: 'annual-accounts', title: 'Jahresabschluss', subtitle: 'Belege und Konten',
      body: 'Wir erstellen die Einnahmen-Ausgaben-Rechnung für Einzelunternehmer und Selbständige.',
    },
    {
      id: 'company-formation', title: 'Unternehmensgründung', subtitle: 'Gründung und Buchhaltung',
      body: 'Wir beraten vor der Gründung, melden Ihre Selbständigkeit mit Vollmacht beim Finanzamt an und beantragen Ihre UID-Nummer.',
    },
  ],
  about: {
    principalName: 'Tomislav Siketic',
    principalRole: 'Geschäftsführer',
    summary: 'Er ist Geschäftsführer der MINO Consulting KG.',
    legalLinkLabel: 'Berufs- und Unternehmensangaben im Impressum',
  },
  faq: {
    title: 'Häufige Fragen',
    body: 'Unterlagen und Gespräche.',
    items: [
      { question: 'Welche Unterlagen brauche ich für die Buchhaltung?', answer: 'Bringen Sie Ein- und Ausgangsrechnungen, Kontoauszüge, ein Kassabuch (falls vorhanden) und Verträge mit.' },
      { question: 'Was passiert nach meiner Terminanfrage?', answer: 'Sie prüfen die vorbereitete E-Mail und senden sie aus Ihrem E-Mail-Programm.' },
      { question: 'Wie finden Gespräche statt?', answer: 'Telefonisch oder persönlich im Büro.' },
      { question: 'Was kostet die Betreuung?', answer: 'Die Kosten besprechen wir im kostenlosen Erstgespräch.' },
      { question: 'Wie lange dauert das Erstgespräch?', answer: 'Das kostenlose Erstgespräch dauert 30 bis 60 Minuten.' },
      { question: 'In welchen Sprachen berät Tomislav Siketic?', answer: 'Die Gespräche finden auf ' + CONSULTATION_LANGUAGE_LABELS.de + ' statt.' },
      { question: 'Wann finden Gespräche statt?', answer: 'Gesprächstermine finden statt: ' + formatMeetingHours('de') + '.' },
      { question: 'Nehmen Sie neue Klientinnen und Klienten an?', answer: verifiedBusinessFacts.acceptsNewClients ? 'Ja.' : 'TODO_CLIENT' },
      { question: 'Kann ich von meiner bisherigen Kanzlei wechseln?', answer: verifiedBusinessFacts.acceptsClientsChangingOffice ? 'Ja. Wir übernehmen Klientinnen und Klienten, die ihre Kanzlei wechseln.' : 'TODO_CLIENT' },
      { question: 'Wie übermittle ich meine Unterlagen?', answer: 'Persönlich im Büro oder per E-Mail.' },
      { question: 'Wann erhalte ich eine Antwort?', answer: 'Wir lesen E-Mails täglich und antworten so rasch wie möglich.' },
    ],
  },
  contact: {
    title: 'Besprechen wir Ihr Anliegen',
    body: `Unser Büro liegt im Wiener Gemeindebezirk ${OFFICE_DISTRICT} (${OFFICE_POSTAL_CODE} ${OFFICE_CITY}). Nennen Sie Thema und Terminwunsch.`,
    hoursLabel: 'Sprechzeiten', languagesLabel: 'Sprachen', officePhoneLabel: 'Festnetz', whatsappLabel: 'WhatsApp',
    cards: [
      { icon: 'mail', label: 'E-Mail', value: CONTACT_EMAIL },
      { icon: 'phone', label: 'Büro', value: OFFICE_PHONE },
      { icon: 'smartphone', label: 'Mobil', value: MOBILE_PHONE },
      { icon: 'map', label: 'Adresse', value: OFFICE_ADDRESS },
    ],
    mapLink: 'Adresse in Google Maps öffnen',
    legalLinks: { imprint: 'Impressum', privacy: 'Datenschutz' },
  },
  mapConsent: {
    title: 'Standort in Wien',
    explanation: 'Beim Laden der Karte wird eine Verbindung zu Google hergestellt. Dabei kann Google technische Daten wie Ihre IP-Adresse erhalten.',
    load: 'Google Maps laden',
    enabled: 'Google Maps ist aktiviert.',
    disable: 'Google Maps deaktivieren',
    loading: 'Google Maps wird geladen …',
    error: 'Die Karte konnte nicht geladen werden. Versuchen Sie es erneut oder öffnen Sie die Adresse über den Google-Maps-Link.',
    retry: 'Karte erneut laden',
  },
  privacySettings: {
    button: 'Datenschutzeinstellungen', title: 'Datenschutzeinstellungen',
    intro: 'Sie entscheiden, ob Google Maps geladen wird.',
    googleMapsLabel: 'Google Maps', enabled: 'Aktiviert', disabled: 'Deaktiviert', save: 'Auswahl speichern', close: 'Ohne Änderung schließen',
  },
  booking: {
    datePlaceholder: 'Datum auswählen', timePlaceholder: 'Uhrzeit auswählen', invalidDate: 'Wählen Sie einen angebotenen Tag.', invalidTime: 'Wählen Sie eine angebotene Uhrzeit.',
    title: 'Erstgespräch anfragen', intro: 'Nennen Sie uns kurz Ihr Anliegen. Wir bereiten eine E-Mail vor, die Sie vor dem Senden prüfen können.',
    serviceLabel: 'Beratungsthema', modeLabel: 'Gesprächsformat', dateLabel: 'Wunschtermin (optional)', timeLabel: 'Wunschzeit (optional)', nameLabel: 'Name', companyLabel: 'Unternehmen (optional)', emailLabel: 'E-Mail', phoneLabel: 'Telefon (optional)', messageLabel: 'Nachricht (optional)',
    messagePlaceholder: 'Beschreiben Sie kurz Ihr Anliegen.', submit: 'Anfrage prüfen', sendEmail: 'E-Mail-Anfrage öffnen', callOffice: 'Anrufen', copySummary: 'Zusammenfassung kopieren', editRequest: 'Angaben bearbeiten', newRequest: 'Neue Anfrage', close: 'Schließen',
    copySuccess: 'Zusammenfassung kopiert.', copyFailure: 'Die Zusammenfassung wurde nicht kopiert. Markieren und kopieren Sie die Angaben oben oder verwenden Sie die E-Mail-Adresse.',
    emailFallback: 'Wenn sich Ihr E-Mail-Programm nicht öffnet, bleibt die Zusammenfassung hier sichtbar. Sie können sie kopieren oder direkt an diese Adresse senden:',
    disclaimer: 'Datum und Zeitraum sind unverbindliche Wünsche. Der Termin ist erst nach einer Bestätigung durch MINO Consulting KG verbindlich.',
    securityText: 'Datenschutzhinweise zur Terminanfrage',
    required: 'Dieses Feld ist erforderlich.', invalidEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    errorSummary: 'Bitte überprüfen Sie die markierten Felder.', successTitle: 'Ihr Anfrageentwurf ist bereit',
    successBody: 'Prüfen Sie Ihre Angaben und öffnen Sie anschließend die vorbereitete E-Mail.',
    modeLabels: { online: 'Online', inPerson: 'Persönlich im Büro', phone: 'Telefonisch' },
    closureNote: formatClosureNote('de'),
    generalServiceLabel: 'Allgemeines Erstgespräch',
  },
  servicePageUi: {
    book: 'Erstgespräch anfragen', contact: 'Kontakt aufnehmen',
    faq: 'Häufige Fragen',
    related: 'Weitere passende Themen', home: 'Zur Startseite',
    relatedLabel: 'Verwandte Leistungen', legal: 'Rechtliches',
    provides: 'Was Sie bereitstellen', limits: 'Wichtige Hinweise',
  },
};

export default home;
