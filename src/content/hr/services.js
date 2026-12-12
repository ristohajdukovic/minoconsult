import { CONSULTATION_LANGUAGE_PHRASES, OFFICE_CITY, OFFICE_POSTAL_CODE } from '../../config/site.js';
import { verifiedBusinessFacts } from '../../config/verifiedBusinessFacts.js';

const consultationDuration = verifiedBusinessFacts.initialConsultationDurationMinutes;
const consultationFormatLabels = { phone: 'telefonom', inPerson: 'osobno u uredu' };
const consultationFormats = verifiedBusinessFacts.consultationFormats.map((format) => consultationFormatLabels[format]).filter(Boolean).join(' ili ');
const employeeTaxConsultationDetails = [
  verifiedBusinessFacts.freeInitialConsultation ? `Prvi razgovor je besplatan i traje od ${consultationDuration.minimum} do ${consultationDuration.maximum} minuta.` : null,
  consultationFormats ? `Razgovaramo ${consultationFormats} u ${OFFICE_POSTAL_CODE} Wien.` : null,
  verifiedBusinessFacts.consultationLanguages?.length ? `Savjetujemo na ${CONSULTATION_LANGUAGE_PHRASES.hr}.` : null,
].filter(Boolean).join(' ');

export const seoPages = [
  {
    "serviceId": "bookkeeping",
    "title": "Knjigovodstvo u Beču | MINO Consulting KG",
    "metaDescription": "Knjigovodstvo u Beču: knjižimo račune, usklađujemo izvatke i pripremamo UVA-u. Tomislav Siketic, direktor (Geschäftsführer). Njemački i hrvatski (BKS).",
    "h1": "Knjigovodstvo u Beču",
    "intro": "Vodimo Vaše tekuće knjigovodstvo i pripremamo UVA-u (austrijsku prijavu PDV-a) mjesečno ili tromjesečno, prema zakonskim propisima i Vašoj poslovnoj situaciji.",
    "whoForTitle": "Kome pomažemo",
    "whoFor": [
      "Želite redovito knjižiti dokumente.",
      "Bankovne transakcije treba uskladiti.",
      "Pripremate prijavu UVA-e.",
      "Želite prepustiti vođenje tekućeg knjigovodstva."
    ],
    "includedTitle": "Knjigovodstvo",
    "included": [
      "Ulazne račune knjižimo",
      "Izlazne račune knjižimo",
      "Usklađivanje bankovnih transakcija",
      "Priprema UVA-e prema zakonskim propisima"
    ],
    "clientProvides": [
      "Ulazne i izlazne račune",
      "Bankovne izvode i blagajničku knjigu, ako je vodite",
      "Ugovore"
    ],
    "limitations": [
      "Uz Vašu punomoć šaljemo prijavu UVA-e Finanzamtu i primamo korespondenciju o toj prijavi.",
      "Dokumente možete dostaviti osobno u uredu ili e-poštom."
    ],
    "processTitle": "Kako vodimo knjigovodstvo",
    "process": [
      {
        "title": "Predaja dokumentacije",
        "body": "Pripremite račune, bankovne izvode i ugovore."
      },
      {
        "title": "Knjiženje računa",
        "body": "Knjižimo račune i usklađujemo bankovne transakcije."
      },
      {
        "title": "Priprema UVA-e",
        "body": "Pripremamo prijavu UVA-e na temelju dokumentacije."
      }
    ],
    "faq": [
      {
        "question": "Koja mi je dokumentacija potrebna?",
        "answer": "Ulazni i izlazni računi, bankovni izvodi, blagajnički dnevnik (ako ga vodite) i ugovori."
      },
      {
        "question": "Koliko često podnosite UVA-u?",
        "answer": "O razdoblju odlučuju promet u prethodnoj kalendarskoj godini i zakonske iznimke. UVA se predaje mjesečno ili tromjesečno; u određenim slučajevima možete odabrati mjesečno razdoblje. Uz Vašu punomoć šaljemo je Finanzamtu."
      },
      {
        "question": "Koliko često knjižite dokumente?",
        "answer": "TODO_CLIENT"
      }
    ],
    "ctaTitle": "Razgovarajmo o knjigovodstvu",
    "ctaBody": "Navedite svoj upit i pripremite postojeću knjigovodstvenu dokumentaciju."
  },
  {
    "serviceId": "business-consulting",
    "title": "Poslovno savjetovanje u Beču | MINO Consulting KG",
    "metaDescription": "Poslovno savjetovanje u Beču: Razgovarajte s Tomislavom Siketicem o Vašem upitu. Razgovori na njemačkom i hrvatskom (BKS).",
    "h1": "Poslovno savjetovanje u Beču",
    "intro": "Razgovarajte s nama o Vašem upitu za poslovno savjetovanje.",
    "whoForTitle": "Kome pomažemo",
    "whoFor": [
      "Želite razgovarati o svojem upitu vezanom uz poslovno savjetovanje.",
      "Imate otvoreno pitanje o poslovanju.",
      "Otvorena pitanja traže odgovor.",
      "Postojeću dokumentaciju želite pokazati."
    ],
    "includedTitle": "Razgovor o upitu",
    "included": [
      "Opis upita",
      "Prikupljanje podataka",
      "Razjašnjenje otvorenih pitanja",
      "Razgovor o idućim koracima"
    ],
    "clientProvides": [
      "Opis Vašeg upita",
      "Postojeću dokumentaciju",
      "Otvorena pitanja"
    ],
    "limitations": [],
    "processTitle": "Kako radimo",
    "process": [
      {
        "title": "Opišite upit",
        "body": "Opišite svoj upit vezan uz poslovno savjetovanje."
      },
      {
        "title": "Razjašnjenje pitanja",
        "body": "Bilježimo Vaša otvorena pitanja."
      },
      {
        "title": "Razgovor o idućim koracima",
        "body": "Razgovaramo o koracima vezanima uz Vaš upit."
      }
    ],
    "faq": [
      {
        "question": "O čemu mogu razgovarati?",
        "answer": "O svojem upitu vezanom uz poslovno savjetovanje."
      },
      {
        "question": "Prihvaćate li nove klijente?",
        "answer": "Da."
      }
    ],
    "ctaTitle": "Razgovarajte o poslovnom savjetovanju",
    "ctaBody": "Opišite svoj upit i ponesite postojeću dokumentaciju."
  },
  {
    "serviceId": "payroll",
    "title": "Obračun plaća u Beču | MINO Consulting KG",
    "metaDescription": "Obračun plaća u Beču: Tomislav Siketic, direktor (Geschäftsführer), razgovara o potrebnim zadacima. Razgovaramo na njemačkom i hrvatskom (BKS).",
    "h1": "Obračun plaća u Beču",
    "intro": "Prijavljujemo i odjavljujemo zaposlenike kod ÖGK-a te svaki mjesec izrađujemo obračune plaća.",
    "whoForTitle": "Kome pomažemo",
    "whoFor": [
      "Trebate prijaviti ili odjaviti zaposlenike kod ÖGK-a.",
      "Mjesečne obračune plaća pripremamo redovito.",
      "Predstoji provjera koju provodi ÖGK ili Finanzamt.",
      "Želite podršku tijekom GPLB provjere."
    ],
    "includedTitle": "Obračun plaća",
    "included": [
      "Prijave zaposlenika kod ÖGK-a",
      "Odjave zaposlenika kod ÖGK-a",
      "Mjesečni obračuni plaća",
      "Podrška tijekom provjera ÖGK-a i Finanzamta (GPLB)"
    ],
    "clientProvides": [
      "Opis potreba",
      "Postojeću dokumentaciju",
      "Pitanja o željenom postupku"
    ],
    "limitations": [
      "Pomažemo tijekom provjera ÖGK-a ili Finanzamta (GPLB)."
    ],
    "processTitle": "Kako radimo",
    "process": [
      {
        "title": "Priprema prijava",
        "body": "Obavljamo prijave i odjave zaposlenika kod ÖGK-a."
      },
      {
        "title": "Mjesečni obračun",
        "body": "Izrađujemo mjesečne obračune plaća."
      },
      {
        "title": "Podrška tijekom provjere",
        "body": "Pomažemo tijekom provjera ÖGK-a ili Finanzamta (GPLB)."
      }
    ],
    "faq": [
      {
        "question": "Koje podatke trebam pripremiti?",
        "answer": "Opišite svoje potrebe i ponesite postojeću dokumentaciju."
      },
      {
        "question": "Pomažete li tijekom provjera?",
        "answer": "Da. Pomažemo tijekom provjera ÖGK-a ili Finanzamta (GPLB)."
      },
      {
        "question": "Prihvaćate li nove upite?",
        "answer": "Da."
      }
    ],
    "ctaTitle": "Razgovarajmo o obračunu plaća",
    "ctaBody": "Navedite svoje potrebe i pripremite postojeću dokumentaciju."
  },
  {
    "serviceId": "annual-accounts",
    "title": "Godišnji financijski izvještaji (Jahresabschluss) u Beču | MINO Consulting KG",
    "metaDescription": "Godišnji financijski izvještaji u Beču: Tomislav Siketic, direktor (Geschäftsführer), razgovara o dokumentaciji i postupku. Njemački i hrvatski (BKS).",
    "h1": "Godišnji financijski izvještaji (Jahresabschluss) u Beču",
    "intro": "Izrađujemo obračun prihoda i rashoda (Einnahmen-Ausgaben-Rechnung) za samostalne poduzetnike i samozaposlene osobe.",
    "whoForTitle": "Kome pomažemo",
    "whoFor": [
      "Samostalni ste poduzetnik.",
      "Trebate obračun prihoda i rashoda.",
      "Poslovna je godina završila.",
      "Želite pripremiti knjigovodstvenu dokumentaciju."
    ],
    "includedTitle": "Obračun prihoda i rashoda",
    "included": [
      "Evidencija knjigovodstva za poslovnu godinu",
      "Pregled prihoda i rashoda",
      "Izrada obračuna prihoda i rashoda",
      "Razgovor o rezultatu"
    ],
    "clientProvides": [
      "Postojeću knjigovodstvenu dokumentaciju",
      "Podatke o poslovnoj godini",
      "Otvorena pitanja"
    ],
    "limitations": [
      "Za GmbH ne izrađujemo bilance.",
      "Ne izrađujemo Einkommensteuererklärungen."
    ],
    "processTitle": "Kako radimo",
    "process": [
      {
        "title": "Navedite poslovnu godinu",
        "body": "Recite nam za koju godinu trebate izvještaj."
      },
      {
        "title": "Pregled dokumentacije",
        "body": "Provjeravamo koju dokumentaciju imate."
      },
      {
        "title": "Dogovor o postupku",
        "body": "Razgovaramo o idućim koracima."
      }
    ],
    "faq": [
      {
        "question": "Koju dokumentaciju trebam pripremiti?",
        "answer": "Pripremite postojeću knjigovodstvenu dokumentaciju i pitanja."
      },
      {
        "question": "Izrađujete li bilance za GmbH?",
        "answer": "Ne. Za GmbH ne izrađujemo bilance."
      },
      {
        "question": "Prihvaćate li nove upite?",
        "answer": "Da."
      }
    ],
    "ctaTitle": "Razgovarajmo o godišnjim financijskim izvještajima",
    "ctaBody": "Navedite poslovnu godinu i pripremite postojeću dokumentaciju."
  },
  {
    "serviceId": "company-formation",
    "title": "Osnivanje tvrtke u Beču | MINO Consulting KG",
    "metaDescription": "Osnivanje tvrtke u Beču: plan, dokumenti i knjigovodstvo. Tomislav Siketic, direktor (Geschäftsführer). Njemački i hrvatski (BKS).",
    "h1": "Osnivanje tvrtke u Beču",
    "intro": "Savjetujemo prije osnivanja i uz Vašu punomoć pružamo podršku pri osnivanju. Samostalnu djelatnost prijavljujemo Finanzamtu i podnosimo zahtjev za UID broj.",
    "whoForTitle": "Kome pomažemo",
    "whoFor": [
      "Planirate osnovati tvrtku.",
      "Želite savjet prije osnivanja.",
      "Samostalnu djelatnost treba prijaviti Finanzamtu.",
      "Trebate UID broj."
    ],
    "includedTitle": "Podrška pri osnivanju",
    "included": [
      "Savjetovanje prije osnivanja",
      "Podrška pri osnivanju uz punomoć",
      "Prijava samostalne djelatnosti Finanzamtu",
      "Zahtjev za UID broj"
    ],
    "clientProvides": [
      "Opis Vašeg plana",
      "Podatke za prijavu Finanzamtu",
      "Dokumentaciju za zahtjev za UID broj"
    ],
    "limitations": [
      "Pravne i javnobilježničke usluge pružaju za to ovlašteni stručnjaci.",
    ],
    "processTitle": "Kako radimo",
    "process": [
      {
        "title": "Savjetovanje prije osnivanja",
        "body": "Razgovaramo o Vašem planu i koracima osnivanja."
      },
      {
        "title": "Priprema prijave",
        "body": "Uz punomoć prijavljujemo samostalnu djelatnost Finanzamtu."
      },
      {
        "title": "Zahtjev za UID",
        "body": "Podnosimo zahtjev za UID broj."
      }
    ],
    "faq": [
      {
        "question": "Prijavljujete li moju djelatnost Finanzamtu?",
        "answer": "Da. Uz Vašu punomoć prijavljujemo samostalnu djelatnost Finanzamtu."
      },
      {
        "question": "Preuzimate li pravne korake?",
        "answer": "Pravne i javnobilježničke usluge pružaju za to ovlašteni stručnjaci."
      },
      {
        "question": "Prihvaćate li nove upite?",
        "answer": "Da."
      }
    ],
    "ctaTitle": "Razgovarajmo o osnivanju tvrtke",
    "ctaBody": "Opišite svoj plan i pripremite postojeće dokumente."
  },
  {
    "serviceId": "employee-tax",
    "title": "Godišnji obračun poreza za zaposlene u Beču | MINO Consulting KG",
    "metaDescription": `Arbeitnehmerveranlagung u Beču: savjetovanje i priprema obrasca L1. Besplatan prvi razgovor u ${OFFICE_POSTAL_CODE} ${OFFICE_CITY} na njemačkom ili hrvatskom (BKS).`,
    "h1": "Godišnji obračun poreza za zaposlene u Beču",
    "intro": "U Austriji se godišnji obračun poreza na dohodak za zaposlene zove Arbeitnehmerveranlagung i provodi se obrascem L1. Finanzamt (austrijska porezna uprava) ponovno obračunava porez na plaću za proteklu godinu; rezultat može biti povrat ili doplata. Savjetujemo Vas, pripremamo obrazac L1 i uz Vašu punomoć šaljemo ga Finanzamtu.",
    "whoForTitle": "Kome je usluga namijenjena",
    "whoFor": [
      "Zaposleni ste ili primate mirovinu na koju se obračunava porez na plaću.",
      "Tijekom godine promijenili ste poslodavca ili su Vam se primanja mijenjala.",
      "Želite prijaviti troškove povezane s poslom ili druge izdatke.",
      "Za pripremu prijave želite provjeriti odgovara li obrazac L1 Vašoj situaciji."
    ],
    "includedTitle": "Kako Vam pomažemo",
    "included": [
      "Pregledati podatke o zaposlenju, mirovini i Lohnzettelu (godišnjem obračunu plaće)",
      "Razvrstati potvrde za troškove povezane s poslom i druge izdatke",
      "Pripremiti obrazac L1 za Arbeitnehmerveranlagung",
      "Uz Vašu punomoć poslati prijavu Finanzamtu"
    ],
    "clientProvides": [
      "Potvrde za troškove povezane s poslom i druge izdatke",
      "Podatke o zaposlenju i mirovini u godini na koju se prijava odnosi",
      "Dopise Finanzamta ili ranija rješenja, ako ih imate"
    ],
    "limitations": [
      "Prijavu šaljemo uz Vašu punomoć, bez zastupanja pred saveznim poreznim tijelima.",
      "Ne izrađujemo Einkommensteuererklärungen (obrazac E1) za samostalnu djelatnost ni druge porezne slučajeve.",
      "Povrat poreza nije zajamčen. Ponovni obračun može završiti i doplatom."
    ],
    "processTitle": "Kako izgleda postupak",
    "process": [
      {
        "title": "Pregled podataka",
        "body": "Razgovaramo o Vašem zaposlenju, mirovini i godini na koju se prijava odnosi."
      },
      {
        "title": "Razvrstavanje potvrda",
        "body": "Pregledavamo potvrde za troškove povezane s poslom i druge izdatke."
      },
      {
        "title": "Priprema obrasca L1",
        "body": "Uz Vašu punomoć šaljemo prijavu Finanzamtu; pritom Vas ne zastupamo."
      }
    ],
    "faq": [
      {
        "question": "Što je Arbeitnehmerveranlagung?",
        "answer": "U postupku Arbeitnehmerveranlagung, odnosno godišnjem obračunu poreza za zaposlene, Finanzamt ponovno obračunava porez na plaću za proteklu godinu. Može nastati povrat ili doplata."
      },
      {
        "question": "Koje dokumente trebam pripremiti?",
        "answer": "Pripremite potvrde za troškove povezane s poslom i druge izdatke. Poslodavac ili ustanova koja isplaćuje mirovinu šalje Lohnzettel Finanzamtu. Potvrde se ne prilažu uz prijavu; čuvajte ih sedam godina."
      },
      {
        "question": "Može li prvi razgovor biti na hrvatskom?",
        "answer": "Da. Savjetujemo na " + CONSULTATION_LANGUAGE_PHRASES.hr + "."
      },
      {
        "question": "Koliko košta prvi razgovor?",
        "answer": verifiedBusinessFacts.freeInitialConsultation ? `Prvi razgovor je besplatan i traje od ${consultationDuration.minimum} do ${consultationDuration.maximum} minuta.` : "TODO_CLIENT"
      },
      {
        "question": "Koja je razlika između obrazaca L1 i E1?",
        "answer": "Arbeitnehmerveranlagung se provodi obrascem L1 za primanja na koja se plaća porez na plaću. Obrazac E1 odnosi se na druge porezne slučajeve, primjerice na prihode od samostalne djelatnosti. E1 ne pripremamo."
      }
    ],
    "ctaTitle": "Razgovarajmo o godišnjem obračunu poreza",
    "ctaBody": `Pripremite dokumente. ${employeeTaxConsultationDetails}`
  }
];
