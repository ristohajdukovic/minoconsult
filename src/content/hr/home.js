import { CONSULTATION_LANGUAGE_LABELS, CONSULTATION_LANGUAGE_PHRASES, CONTACT_EMAIL, formatMeetingHours, MOBILE_PHONE, OFFICE_ADDRESS, OFFICE_PHONE } from '../../config/site.js';
import { verifiedBusinessFacts } from '../../config/verifiedBusinessFacts.js';

const home = {
  language: 'hr',
  pageTitle: 'MINO Consulting KG | Porezno savjetovanje i knjigovodstvo u Beču',
  metaDescription: 'Porezno savjetovanje, Arbeitnehmerveranlagung, porezne prijave i knjigovodstvo u Beču. Mag. Tomislav Siketic savjetuje na ' + CONSULTATION_LANGUAGE_PHRASES.hr + '.',
  meta: {
    languageLabel: 'Jezik', menuLabel: 'Otvori navigaciju',
    appointmentAria: 'Zatražite prvi razgovor s MINO Consulting KG',
    skipLink: 'Preskočite na glavni sadržaj',
    primaryNavigationLabel: 'Glavna navigacija',
    stickyNavigationLabel: 'Fiksna glavna navigacija',
    mobileNavigationLabel: 'Mobilna navigacija',
    serviceMenuLabel: 'Ostale usluge',
    newWindow: 'otvara se u novoj kartici',
  },
  nav: [
    { label: 'Usluge', href: '#services' },
    { label: 'O nama', href: '#about' },
    { label: 'Kontakt', href: '#contact' },
  ],
  cta: {
    book: 'Zatražite prvi razgovor', mobileBook: 'Pošaljite upit', call: 'Nazovite', learnMore: 'Saznajte više',
    callAria: 'Nazovite MINO Consulting',
  },
  hero: {
    title: 'Porezno savjetovanje i knjigovodstvo u Beču',
    body: 'Pripremamo Arbeitnehmerveranlagung (godišnji obračun poreza za zaposlene), porezne prijave i vodimo knjigovodstvo.',
    languages: 'Savjetovanje na ' + CONSULTATION_LANGUAGE_PHRASES.hr,
  },
  reviews: {
    title: 'Recenzije', rating: '{rating} na Googleu · {count} recenzija', stars: '{rating} od 5 zvjezdica',
    all: 'Sve recenzije na Googleu', source: 'Recenzije s Google poslovnog profila, stanje na dan {updatedAt}',
  },
  footer: { description: 'Porezno savjetovanje i knjigovodstvo u Beču', mapLink: 'Otvori u Google Mapsu' },
  mobileAction: { label: 'Kontaktirajte nas', book: 'Zatražite prvi razgovor' },
  servicesIntro: {
    title: 'Usluge',
  },
  services: [
    {
      id: 'bookkeeping-payroll', title: 'Knjigovodstvo', subtitle: 'Dokumenti, bankovne transakcije i UVA',
      body: `Knjižimo Vaše dokumente, usklađujemo bankovne transakcije i ${verifiedBusinessFacts.confirmedServiceScope.bookkeepingPreparesUva ? 'pripremamo prijavu UVA-e (austrijsku prijavu PDV-a).' : 'knjižimo račune.'}`,
    },
    {
      id: 'tax-advice', title: 'Porezne prijave', subtitle: 'Porez na dohodak i Arbeitnehmerveranlagung',
      body: `Pripremamo prijavu poreza na dohodak ili Arbeitnehmerveranlagung${verifiedBusinessFacts.confirmedServiceScope.taxDeclarationsIncludeFinanzamtContact ? ' i preuzimamo komunikaciju s Finanzamtom (austrijskom poreznom upravom).' : '.'}`,
    },
    {
      id: 'payroll', title: 'Obračun plaća', subtitle: 'Matični podaci i mjesečne promjene',
      body: 'Pripremamo obračune plaća prema matičnim podacima i mjesečnim promjenama.',
    },
    {
      id: 'annual-accounts', title: 'Godišnji financijski izvještaji (Jahresabschluss)', subtitle: 'Dokumentacija i konta',
      body: 'Pripremamo završnu dokumentaciju na temelju knjigovodstvenih dokumenata i konta.',
    },
    {
      id: 'company-formation', title: 'Osnivanje poduzeća', subtitle: 'Porezna pitanja i dokumentacija',
      body: 'Razgovaramo o poreznim pitanjima prije i nakon početka poslovanja te organiziramo dokumentaciju za knjigovodstvo.',
    },
  ],
  about: {
    principalName: 'Mag. Tomislav Siketic',
    principalRole: 'Steuerberater (porezni savjetnik)',
    summary: 'Savjetuje privatne osobe i poduzeća o knjigovodstvu i poreznim pitanjima.',
    legalLinkLabel: 'Strukovni i poslovni podaci u impresumu',
  },
  faq: {
    title: 'Česta pitanja',
    body: 'Odgovori o dokumentima, upitima za termin i jezicima savjetovanja.',
    items: [
      { question: 'Koji su mi dokumenti potrebni za knjigovodstvo?', answer: 'Ponesite ulazne i izlazne račune, bankovne izvode, blagajničku knjigu (ako je vodite) i ugovore.' },
      { question: 'Što se događa nakon upita za termin?', answer: 'Provjerite pripremljenu e-poruku i pošaljite je iz svojeg programa za e-poštu.' },
      { question: 'Mogu li zatražiti razgovor putem interneta ili telefonom?', answer: 'TODO_CLIENT' },
      { question: 'Na kojim jezicima savjetuje Mag. Tomislav Siketic?', answer: 'Savjetovanje je na ' + CONSULTATION_LANGUAGE_PHRASES.hr + '.'},
      { question: 'Kada se održavaju razgovori?', answer: 'Termini za razgovor: ' + formatMeetingHours('hr') + '.' },
      { question: 'Koliko stoji Arbeitnehmerveranlagung?', answer: 'TODO_CLIENT' },
      { question: 'Prima li MINO Consulting KG nove klijente?', answer: 'TODO_CLIENT' },
    ],
  },
  contact: {
    title: 'Razgovarajmo o Vašem upitu',
    body: 'Navedite temu i željeni termin. Prije slanja provjerite pripremljenu e-poruku ili nas nazovite.',
    hoursLabel: 'Vrijeme za sastanke', languagesLabel: 'Jezici', officePhoneLabel: 'Fiksni telefon',
    cards: [
      { icon: 'mail', label: 'E-pošta', value: CONTACT_EMAIL },
      { icon: 'phone', label: 'Ured', value: OFFICE_PHONE },
      { icon: 'smartphone', label: 'Mobilni telefon', value: MOBILE_PHONE },
      { icon: 'map', label: 'Adresa', value: OFFICE_ADDRESS },
    ],
    mapLink: 'Otvori adresu u Google Mapsu',
    legalLinks: { imprint: 'Impresum', privacy: 'Pravila privatnosti' },
  },
  mapConsent: {
    title: 'Lokacija u Beču',
    explanation: 'Učitavanjem karte uspostavlja se veza s Googleom. Google pritom može primiti tehničke podatke poput Vaše IP adrese.',
    load: 'Učitaj Google Maps',
    enabled: 'Google Maps je omogućen.',
    disable: 'Onemogući Google Maps',
    loading: 'Google Maps se učitava …',
    error: 'Kartu nije moguće učitati. Pokušajte ponovno ili otvorite adresu putem poveznice Google Maps.',
    retry: 'Ponovno učitaj kartu',
  },
  privacySettings: {
    button: 'Postavke privatnosti', title: 'Postavke privatnosti',
    intro: 'Vi odlučujete želite li učitati kartu Google Maps.',
    googleMapsLabel: 'Google Maps', enabled: 'Omogućeno', disabled: 'Onemogućeno', save: 'Spremite odabir', close: 'Zatvorite bez promjene',
  },
  booking: {
    datePlaceholder: 'Odaberite datum', timePlaceholder: 'Odaberite vrijeme', invalidDate: 'Odaberite ponuđeni datum.', invalidTime: 'Odaberite ponuđeno vrijeme.',
    title: 'Zatražite prvi razgovor', intro: 'Ukratko nam opišite svoj upit. Pripremit ćemo e-poruku koju možete provjeriti prije slanja.',
    serviceLabel: 'Tema savjetovanja', modeLabel: 'Oblik razgovora', dateLabel: 'Željeni datum (neobavezno)', timeLabel: 'Željeno vrijeme (neobavezno)', nameLabel: 'Ime i prezime', companyLabel: 'Poduzeće (neobavezno)', emailLabel: 'E-pošta', phoneLabel: 'Telefon (neobavezno)', messageLabel: 'Poruka (neobavezno)',
    messagePlaceholder: 'Ukratko opišite svoj upit.', submit: 'Pregledajte upit', sendEmail: 'Otvori upit u e-pošti', callOffice: 'Nazovite', copySummary: 'Kopirajte sažetak', editRequest: 'Uredite podatke', newRequest: 'Novi upit', close: 'Zatvorite',
    copySuccess: 'Sažetak je kopiran.', copyFailure: 'Sažetak nije kopiran. Označite i kopirajte podatke iznad ili upotrijebite adresu e-pošte.',
    emailFallback: 'Ako se program za e-poštu ne otvori, sažetak ostaje ovdje. Kopirajte ga ili pošaljite na ovu adresu:',
    disclaimer: 'Datum i vrijeme neobvezujuće su želje. Termin vrijedi tek nakon potvrde društva MINO Consulting KG.',
    securityText: 'Informacije o privatnosti za upit za termin',
    required: 'Ovo je obvezno polje.', invalidEmail: 'Unesite valjanu adresu e-pošte.',
    errorSummary: 'Provjerite označena polja.', successTitle: 'Vaš upit je spreman',
    successBody: 'Provjerite podatke i zatim otvorite pripremljenu e-poruku.',
    modeLabels: { online: 'Putem interneta', inPerson: 'U uredu', phone: 'Telefonom' },
    generalServiceLabel: 'Opći prvi razgovor',
  },
  servicePageUi: {
    book: 'Zatražite prvi razgovor', contact: 'Kontaktirajte nas',
    faq: 'Česta pitanja',
    related: 'Povezane teme', home: 'Početna',
    relatedLabel: 'Povezane usluge', legal: 'Pravne informacije',
    provides: 'Što trebate dostaviti', limits: 'Važne informacije',
  },
};

export default home;
