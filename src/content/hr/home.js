import { CONTACT_EMAIL, MOBILE_PHONE, OFFICE_ADDRESS, OFFICE_PHONE } from '../../config/site.js';

const home = {
  language: 'hr',
  pageTitle: 'MINO Consulting KG | Knjigovodstvo i porezno savjetovanje u Beču',
  metaDescription: 'Knjigovodstvo, obračun plaća i porezno savjetovanje u Beču. Informirajte se o uslugama i zatražite prvi razgovor s MINO Consulting KG.',
  meta: {
    languageLabel: 'Jezik', menuLabel: 'Otvori navigaciju',
    appointmentAria: 'Zatražite prvi razgovor s MINO Consulting KG',
    skipLink: 'Preskoči na glavni sadržaj',
    primaryNavigationLabel: 'Glavna navigacija',
    stickyNavigationLabel: 'Fiksna glavna navigacija',
    mobileNavigationLabel: 'Mobilna navigacija',
    newWindow: 'otvara se u novoj kartici',
  },
  nav: [
    { label: 'Usluge', href: '#services' },
    { label: 'O nama', href: '#about' },
    { label: 'Kontakt', href: '#contact' },
  ],
  cta: {
    book: 'Zatražite prvi razgovor', mobileBook: 'Upit', call: 'Nazovite nas', learnMore: 'Saznajte više',
    callAria: 'Nazovite MINO Consulting',
  },
  hero: {
    title: 'Porezno savjetovanje i knjigovodstvo u Beču',
    body: 'MINO Consulting KG pruža podršku poduzećima pri tekućem knjigovodstvu, obračunu plaća, godišnjem obračunu i konkretnim poreznim pitanjima. Na prvom razgovoru utvrđujemo potrebe i potrebnu dokumentaciju.',
  },
  servicesIntro: {
    title: 'Usluge za redovite obveze i konkretna pitanja',
    body: 'Pregledi pokazuju gdje MINO može pružiti podršku. Stvarni opseg dogovara se prema vašoj dokumentaciji i poslovnoj situaciji.',
  },
  services: [
    { id: 'bookkeeping-payroll', title: 'Knjigovodstvo', subtitle: 'Tekući poslovni događaji', body: 'Knjiženje tekućih poslovnih događaja, organizacija dokumentacije i usklađivanje otvorenih pitanja.', path: '/hr/knjigovodstvo-bec' },
    { id: 'tax-advice', title: 'Porezno savjetovanje i zastupanje', subtitle: 'Finanzamt i prijave', body: 'Razmatramo porezna pitanja, pripremamo prijave i komuniciramo s austrijskom poreznom upravom (Finanzamt).', path: '/hr/porezni-savjetnik-bec' },
    { id: 'payroll', title: 'Obračun plaća', subtitle: 'Podaci o zaposlenicima i obračun', body: 'Priprema redovitih obračuna plaća na temelju pravodobno dostavljenih matičnih podataka i mjesečnih promjena.', path: '/hr/obracun-placa-bec' },
    { id: 'annual-accounts', title: 'Godišnji obračun i izvještavanje', subtitle: 'Završni račun i rezultat', body: 'Usklađivanje dokumentacije, razjašnjenje otvorenih knjigovodstvenih pitanja te razgovor o rezultatima i sljedećim obvezama.', path: '/hr/godisnji-obracun-bec' },
    { id: 'company-formation', title: 'Osnivanje tvrtke', subtitle: 'Početak u Austriji', body: 'Porezno razmatranje i uspostava knjigovodstvenih postupaka prije ili nakon početka. Pravne i javnobilježničke usluge nisu dio ovog opisa.', path: '/hr/osnivanje-tvrtke-bec' },
  ],
  about: {
    principalName: 'Mag. Tomislav Siketic',
    principalRole: 'Porezni savjetnik',
    summary: 'MINO Consulting KG pruža podršku pri knjigovodstvu, obračunu plaća, godišnjem obračunu te konkretnim poreznim pitanjima ili pitanjima pri osnivanju.',
    legalLinkLabel: 'Strukovni podaci i podaci o društvu u impresumu',
  },
  faq: {
    title: 'Česta pitanja',
    body: 'Odgovori o dokumentaciji, upitu za termin i opsegu usluga.',
    items: [
      { question: 'Koju dokumentaciju MINO Consulting KG treba za tekuće knjigovodstvo?', answer: 'Najčešće su potrebni izlazni i ulazni računi, bankovni izvodi, blagajnički podaci i relevantni ugovori. Na prvom razgovoru dogovaramo konkretan opseg.' },
      { question: 'Je li upit za termin ujedno i rezervacija?', answer: 'Nije. Datum, razdoblje i oblik razgovora želje su koje navodite u upitu.' },
      { question: 'Mogu li poslati upit za promjenu dosadašnjeg poreznog savjetnika?', answer: 'Možete navesti planiranu primopredaju kao temu. Može li i kada MINO preuzeti angažman te koja je dokumentacija potrebna, utvrđuje se zasebno.' },
      { question: 'Održava li se razgovor putem interneta, telefonom ili u Beču?', answer: 'U obrascu možete navesti želite li razgovor putem interneta, telefonom ili u uredu.' },
      { question: 'Kako se određuje cijena usluge?', answer: 'Opseg rada ovisi, među ostalim, o vrsti usluge, dokumentaciji i redovitom potrebnom radu.' },
      { question: 'Prima li ured trenutačno nove klijente?', answer: 'Upit za termin još nije prihvat angažmana. MINO Consulting KG pregledava upit i odgovara zasebno.' },
    ],
  },
  contact: {
    title: 'Razgovarajmo o podršci koja vam je potrebna',
    body: 'Navedite temu, oblik razgovora i željeni termin. Pregledajte pripremljenu e-poruku prije slanja ili nazovite izravno.',
    hoursLabel: 'Vrijeme za sastanke', languagesLabel: 'Jezici',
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
    explanation: 'Učitavanjem karte uspostavlja se veza s Googleom. Pritom se Googleu mogu prenijeti podaci kao što je vaša IP adresa.',
    load: 'Učitaj Google Maps',
    enabled: 'Google Maps je omogućen.',
    disable: 'Onemogući Google Maps',
    loading: 'Google Maps se učitava …',
    error: 'Kartu nije bilo moguće učitati. Pokušajte ponovno ili otvorite adresu putem vanjske poveznice Google Mapsa.',
    retry: 'Ponovno učitaj kartu',
  },
  privacySettings: {
    button: 'Postavke privatnosti', title: 'Postavke privatnosti',
    intro: 'Vi odlučujete hoćete li učitati opcionalnu kartu Google Maps.',
    googleMapsLabel: 'Google Maps', enabled: 'Omogućeno', disabled: 'Onemogućeno', save: 'Spremi odabir', close: 'Zatvori bez promjene',
  },
  booking: {
    title: 'Zatražite prvi razgovor', intro: 'Ukratko nam opišite svoj upit. Pripremit ćemo e-poruku koju možete provjeriti prije slanja.',
    serviceLabel: 'Tema savjetovanja', modeLabel: 'Željeni oblik razgovora', dateLabel: 'Željeni datum (neobavezno)', timeLabel: 'Željeno razdoblje (neobavezno)', nameLabel: 'Ime i prezime', companyLabel: 'Tvrtka (neobavezno)', emailLabel: 'E-pošta', phoneLabel: 'Telefon (neobavezno)', messageLabel: 'Poruka (neobavezno)',
    messagePlaceholder: 'Ukratko opišite gdje vam je potrebna podrška.', submit: 'Pregledajte upit', sendEmail: 'Otvori upit u e-pošti', callOffice: 'Nazovite sada', copySummary: 'Kopiraj sažetak', editRequest: 'Uredi podatke', newRequest: 'Novi upit', close: 'Zatvori',
    copySuccess: 'Sažetak je kopiran.', copyFailure: 'Sažetak se nije mogao automatski kopirati. Označite i kopirajte gore navedene podatke ili upotrijebite adresu e-pošte.',
    emailFallback: 'Ako se program za e-poštu ne otvori, sažetak ostaje vidljiv ovdje. Možete ga kopirati ili poslati izravno na sljedeću adresu:',
    disclaimer: 'Datum i razdoblje samo su neobvezujuće želje. Željeni termin postaje obvezujući tek nakon potvrde društva MINO Consulting KG.',
    securityText: 'Informacije o privatnosti za upit za termin',
    required: 'Ovo je polje obvezno.', invalidEmail: 'Unesite valjanu adresu e-pošte.',
    errorSummary: 'Provjerite označena polja.', successTitle: 'Vaš upit za termin je pripremljen.',
    successBody: 'Provjerite svoje podatke i zatim otvorite pripremljenu e-poruku.',
    modes: ['Online', 'U uredu', 'Telefonski'],
    periods: ['08:00–10:00', '10:00–12:00', '12:00–14:00', '14:00–16:00', 'Vrijeme je fleksibilno'],
    services: ['Opći prvi razgovor', 'Knjigovodstvo', 'Obračun plaća', 'Porezno savjetovanje', 'Godišnji obračun', 'Porezna pitanja pri osnivanju'],
  },
};

export default home;
