import { CONSULTATION_LANGUAGE_LABELS, CONTACT_EMAIL, formatMeetingHours, MOBILE_PHONE, OFFICE_ADDRESS, OFFICE_PHONE } from '../../config/site.js';
import { verifiedBusinessFacts } from '../../config/verifiedBusinessFacts.js';

const home = {
  language: 'de',
  pageTitle: 'MINO Consulting KG | Steuerberatung und Buchhaltung in Wien',
  metaDescription: 'Steuerberatung, Arbeitnehmerveranlagung, Steuererklärungen und Buchhaltung in Wien. Mag. Tomislav Siketic berät Sie auf ' + CONSULTATION_LANGUAGE_LABELS.de + '.',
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
    title: 'Steuerberatung und Buchhaltung in Wien',
    body: 'Wir übernehmen Ihre Arbeitnehmerveranlagung, Steuererklärung und Buchhaltung.',
    languages: 'Beratung auf ' + CONSULTATION_LANGUAGE_LABELS.de,
  },
  reviews: {
    title: 'Bewertungen', rating: '{rating} auf Google · {count} Bewertungen', stars: '{rating} von 5 Sternen',
    all: 'Alle Bewertungen auf Google', source: 'Bewertungen aus dem Google-Unternehmensprofil, Stand {updatedAt}',
  },
  footer: { description: 'Steuerberatung und Buchhaltung in Wien', mapLink: 'In Google Maps öffnen' },
  mobileAction: { label: 'Kontakt aufnehmen', book: 'Erstgespräch anfragen' },
  servicesIntro: {
    title: 'Leistungen',
  },
  services: [
    {
      id: 'bookkeeping-payroll', title: 'Buchhaltung', subtitle: 'Belege, Bankbewegungen und UVA',
      body: `Wir buchen Ihre Belege, gleichen Bankbewegungen ab und ${verifiedBusinessFacts.confirmedServiceScope.bookkeepingPreparesUva ? 'bereiten die UVA vor.' : 'verbuchen Ihre Belege.'}`,
    },
    {
      id: 'tax-advice', title: 'Steuererklärungen', subtitle: 'Einkommensteuer und Arbeitnehmerveranlagung',
      body: `Wir erstellen Ihre Einkommensteuererklärung oder Arbeitnehmerveranlagung${verifiedBusinessFacts.confirmedServiceScope.taxDeclarationsIncludeFinanzamtContact ? ' und übernehmen den Kontakt mit dem Finanzamt.' : '.'}`,
    },
    {
      id: 'payroll', title: 'Lohnverrechnung', subtitle: 'Stammdaten und Monatsänderungen',
      body: 'Wir bereiten Lohnabrechnungen anhand der Stammdaten und monatlichen Änderungen vor.',
    },
    {
      id: 'annual-accounts', title: 'Jahresabschluss', subtitle: 'Belege und Konten',
      body: 'Wir bereiten Ihre Abschlussunterlagen anhand der Belege und Konten vor.',
    },
    {
      id: 'company-formation', title: 'Unternehmensgründung', subtitle: 'Steuerfragen und Belegablage',
      body: 'Wir klären Steuerfragen vor und nach dem Start und richten die Belegablage ein.',
    },
  ],
  about: {
    principalName: 'Mag. Tomislav Siketic',
    principalRole: 'Steuerberater',
    summary: 'Er berät Privatpersonen und Unternehmen zu Buchhaltung und Steuerfragen.',
    legalLinkLabel: 'Berufs- und Unternehmensangaben im Impressum',
  },
  faq: {
    title: 'Häufige Fragen',
    body: 'Antworten zu Unterlagen, Terminanfragen und Beratungssprachen.',
    items: [
      { question: 'Welche Unterlagen brauche ich für die Buchhaltung?', answer: 'Bringen Sie Ein- und Ausgangsrechnungen, Kontoauszüge, ein Kassabuch (falls vorhanden) und Verträge mit.' },
      { question: 'Was passiert nach meiner Terminanfrage?', answer: 'Sie prüfen die vorbereitete E-Mail und senden sie aus Ihrem E-Mail-Programm.' },
      { question: 'Kann ich ein Online- oder Telefongespräch anfragen?', answer: 'TODO_CLIENT' },
      { question: 'In welchen Sprachen berät Mag. Tomislav Siketic?', answer: 'Die Beratung findet auf ' + CONSULTATION_LANGUAGE_LABELS.de + ' statt.' },
      { question: 'Wann finden Gespräche statt?', answer: 'Gesprächstermine finden statt: ' + formatMeetingHours('de') + '.' },
      { question: 'Was kostet die Arbeitnehmerveranlagung?', answer: 'TODO_CLIENT' },
      { question: 'Nimmt MINO Consulting KG neue Mandate an?', answer: 'TODO_CLIENT' },
    ],
  },
  contact: {
    title: 'Besprechen wir Ihr Anliegen',
    body: 'Nennen Sie Ihr Thema und Ihren Terminwunsch. Prüfen Sie die vorbereitete E-Mail vor dem Senden oder rufen Sie uns an.',
    hoursLabel: 'Sprechzeiten', languagesLabel: 'Sprachen', officePhoneLabel: 'Festnetz',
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
    modeLabels: { online: 'Online', inPerson: 'Vor Ort', phone: 'Telefonisch' },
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
