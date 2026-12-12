import { CONSULTATION_LANGUAGE_LABELS, CONSULTATION_LANGUAGE_PHRASES, CONTACT_EMAIL, formatMeetingHours, MOBILE_PHONE, OFFICE_ADDRESS, OFFICE_CITY, OFFICE_DISTRICT, OFFICE_PHONE, OFFICE_POSTAL_CODE } from '../../config/site.js';
import { formatClosureNote } from '../../config/austrianClosures.js';
import { verifiedBusinessFacts } from '../../config/verifiedBusinessFacts.js';

const home = {
  language: 'hr',
  pageTitle: 'Računovodstvo u Beču | MINO Consulting KG',
  metaDescription: 'Knjigovodstvo u bečkom okrugu Hernals (1170 Wien) za samozaposlene i poduzeća. Arbeitnehmerveranlagung za privatne osobe. Njemački i hrvatski (BKS).',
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
    title: 'Računovodstvo u Beču',
    body: 'Vodimo knjigovodstvo i obračun plaća za samozaposlene osobe i poduzeća iz svih djelatnosti. Privatnim osobama pomažemo pri Arbeitnehmerveranlagung, austrijskom godišnjem obračunu poreza na dohodak za zaposlene. Tomislav Siketic razgovara s Vama na njemačkom i hrvatskom (BKS).',
    note: 'Prvi razgovor je besplatan i traje 30–60 minuta.',
    languages: 'Savjetovanje na ' + CONSULTATION_LANGUAGE_PHRASES.hr,
  },
  reviews: {
    title: 'Recenzije', rating: '{rating} na Googleu · {count} recenzija', stars: '{rating} od 5 zvjezdica',
    all: 'Sve recenzije na Googleu', source: 'Recenzije s Google poslovnog profila, stanje na dan {updatedAt}',
  },
  footer: { description: 'Knjigovodstvo u Beču · Tomislav Siketic', mapLink: 'Otvori u Google Mapsu' },
  mobileAction: { label: 'Kontaktirajte nas', book: 'Zatražite prvi razgovor' },
  servicesIntro: {
    title: 'Usluge',
  },
  services: [
    {
      id: 'bookkeeping-payroll', title: 'Knjigovodstvo', subtitle: 'Dokumenti, bankovne transakcije i UVA',
      body: 'Vodimo Vaše tekuće knjigovodstvo i pripremamo UVA-u (austrijsku prijavu PDV-a) prema zakonskim pravilima.',
    },
    {
      id: 'business-consulting', title: 'Poslovno savjetovanje', subtitle: 'Pravni oblik, računi i knjigovodstvo',
      body: 'Razgovaramo o Vašem upitu u vezi s poslovnim savjetovanjem.',
    },
    {
      id: 'payroll', title: 'Obračun plaća', subtitle: 'Matični podaci i mjesečne promjene',
      body: 'Prijavljujemo i odjavljujemo zaposlenike kod ÖGK-a te svaki mjesec izrađujemo obračune plaća.',
    },
    {
      id: 'employee-tax', title: 'Godišnji obračun poreza za zaposlene', subtitle: 'Obrazac L1 za zaposlene',
      body: 'Savjetujemo Vas o postupku Arbeitnehmerveranlagung i pripremamo obrazac L1.',
    },
    {
      id: 'annual-accounts', title: 'Godišnji financijski izvještaji (Jahresabschluss)', subtitle: 'Dokumentacija i konta',
      body: 'Izrađujemo obračun prihoda i rashoda (Einnahmen-Ausgaben-Rechnung) za samostalne poduzetnike i samozaposlene osobe.',
    },
    {
      id: 'company-formation', title: 'Osnivanje poduzeća', subtitle: 'Osnivanje i knjigovodstvo',
      body: 'Savjetujemo prije osnivanja, uz punomoć prijavljujemo samostalnu djelatnost Finanzamtu i podnosimo zahtjev za UID broj.',
    },
  ],
  about: {
    principalName: 'Tomislav Siketic',
    principalRole: 'direktor (Geschäftsführer)',
    summary: 'Direktor je društva MINO Consulting KG.',
    legalLinkLabel: 'Strukovni i poslovni podaci u impresumu',
  },
  faq: {
    title: 'Česta pitanja',
    body: 'Dokumenti i razgovori.',
    items: [
      { question: 'Koji su mi dokumenti potrebni za knjigovodstvo?', answer: 'Ponesite ulazne i izlazne račune, bankovne izvode, blagajničku knjigu (ako je vodite) i ugovore.' },
      { question: 'Što se događa nakon upita za termin?', answer: 'Provjerite pripremljenu e-poruku i pošaljite je iz svojeg programa za e-poštu.' },
      { question: 'Kako se održavaju razgovori?', answer: 'Telefonom ili osobno u uredu.' },
      { question: 'Koliko košta suradnja?', answer: 'O cijeni razgovaramo na besplatnom prvom sastanku.' },
      { question: 'Koliko traje prvi razgovor?', answer: 'Besplatni prvi razgovor traje od 30 do 60 minuta.' },
      { question: 'Na kojim jezicima razgovara Tomislav Siketic?', answer: 'Razgovori su na ' + CONSULTATION_LANGUAGE_PHRASES.hr + '.'},
      { question: 'Kada se održavaju razgovori?', answer: 'Termini za razgovor: ' + formatMeetingHours('hr') + '.' },
      { question: 'Primate li nove klijente?', answer: verifiedBusinessFacts.acceptsNewClients ? 'Da.' : 'TODO_CLIENT' },
      { question: 'Mogu li prijeći iz dosadašnjeg računovodstvenog ureda?', answer: verifiedBusinessFacts.acceptsClientsChangingOffice ? 'Da. Preuzimamo klijente koji mijenjaju računovodstveni ured.' : 'TODO_CLIENT' },
      { question: 'Kako mogu dostaviti dokumente?', answer: 'Osobno u uredu ili e-poštom.' },
      { question: 'Kada ću dobiti odgovor?', answer: 'E-poštu čitamo svaki dan i odgovaramo što prije.' },
    ],
  },
  contact: {
    title: 'Razgovarajmo o Vašem upitu',
    body: `Naš se ured nalazi u bečkom okrugu ${OFFICE_DISTRICT} (${OFFICE_POSTAL_CODE} ${OFFICE_CITY}). Navedite temu i željeni termin.`,
    hoursLabel: 'Vrijeme za sastanke', languagesLabel: 'Jezici', officePhoneLabel: 'Fiksni telefon', whatsappLabel: 'WhatsApp',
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
    modeLabels: { online: 'Putem interneta', inPerson: 'Osobno u uredu', phone: 'Telefonom' },
    closureNote: formatClosureNote('hr'),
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
