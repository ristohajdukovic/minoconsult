import { CONTACT_EMAIL, formatLegalVersion, MOBILE_PHONE, OFFICE_ADDRESS, OFFICE_PHONE, SITE_NAME } from '../../config/site.js';
import { formatRegisteredSince, verifiedBusinessFacts } from '../../config/verifiedBusinessFacts.js';

export const legalPages = [
  {
    "path": "/hr/impressum",
    "title": "Impresum | MINO Consulting KG",
    "metaDescription": "Impresum u Beču: poslovni i strukovni podaci društva MINO Consulting KG. Mag. Tomislav Siketic savjetuje na njemačkom i hrvatskom (BKS).",
    "h1": "Impresum",
    "intro": "Objava podataka u skladu s austrijskim propisima, osobito § 5 E-Commerce-Gesetz (ECG), § 14 UGB i § 25 Mediengesetz.",
    "sections": [
      {
        "title": "Pružatelj usluga i vlasnik medija",
        "items": [
          SITE_NAME,
          OFFICE_ADDRESS,
          "Austrija"
        ]
      },
      {
        "title": "Kontakt",
        "items": [
          "Telefon: " + OFFICE_PHONE,
          "Mobilni telefon: " + MOBILE_PHONE,
          "E-pošta: " + CONTACT_EMAIL,
          "Domena: www.mino-consulting.at"
        ]
      },
      {
        "title": "Sudski registar",
        "items": [
          "Broj u sudskom registru: " + verifiedBusinessFacts.commercialRegisterNumber,
          "Sud: " + verifiedBusinessFacts.commercialRegisterCourt,
          "Pravni oblik: " + verifiedBusinessFacts.legalForm,
          "Sjedište: " + verifiedBusinessFacts.registeredOffice,
          "Upisano od: " + formatRegisteredSince('hr')
        ]
      },
      {
        "title": "PDV identifikacijski broj",
        "items": [
          "UID: ATU10543606"
        ]
      },
      {
        "title": "Neograničeno odgovorni članovi",
        "items": [
          "Rulas GmbH (upisano 28. travnja 2022.)",
          verifiedBusinessFacts.principalNameAsCurrentlyPublished
        ]
      },
      {
        "title": "Podaci o reguliranoj profesiji",
        "items": [
          "Naziv profesije: " + verifiedBusinessFacts.professionalTitle + " (porezni savjetnik)",
          "Država dodjele: Austrija",
          "Profesionalna skupina prema austrijskom Wirtschaftstreuhandberufsgesetzu 2017 (WTBG 2017)"
        ]
      },
      {
        "title": "Članstvo",
        "items": [
          verifiedBusinessFacts.professionalBody,
          "Schönbrunner Straße 222-228 / Stiege 1 / 6. OG",
          "1120 Wien",
          "www.ksw.or.at"
        ]
      },
      {
        "title": "Nadzorno tijelo",
        "items": [
          verifiedBusinessFacts.professionalBody
        ]
      },
      {
        "title": "Primjenjivi profesionalni propisi",
        "items": [
          "Wirtschaftstreuhandberufsgesetz 2017 (WTBG 2017)",
          "Wirtschaftstreuhandberufs-Ausübungsrichtlinie (WT-ARL)",
          "Profesionalna pravila KSW-a",
          "Dostupno na: www.ksw.or.at"
        ]
      },
      {
        "title": "Rješavanje potrošačkih sporova",
        "items": [
          "Nismo spremni niti obvezni sudjelovati u postupku mirenja pred tijelom za rješavanje potrošačkih sporova."
        ]
      },
      {
        "title": "Autorsko pravo",
        "items": [
          "Autorsko pravo štiti sadržaj i vizualno oblikovanje. Korištenje izvan zakonskih granica zahtijeva pisanu suglasnost društva MINO Consulting KG."
        ]
      },
      {
        "title": "Odricanje od odgovornosti",
        "items": [
          "Unatoč pažljivoj provjeri sadržaja ne preuzimamo odgovornost za sadržaj vanjskih poveznica. Za povezane stranice odgovorni su njihovi pružatelji."
        ]
      },
      {
        "title": "Stanje",
        "items": [
          formatLegalVersion('hr')
        ]
      }
    ]
  },
  {
    "path": "/hr/pravila-privatnosti",
    "title": "Pravila privatnosti | MINO Consulting KG",
    "metaDescription": "Pravila privatnosti društva MINO Consulting KG u Beču: kontakt i postavke privatnosti. Mag. Tomislav Siketic savjetuje na njemačkom i hrvatskom (BKS).",
    "h1": "Pravila privatnosti",
    "intro": "Ove informacije opisuju tehničku obradu podataka pri pristupu i kontaktu s društvom MINO Consulting KG.",
    "tableOfContentsTitle": "Sadržaj",
    "tableOfContentsLabel": "Sadržaj pravila privatnosti",
    "sections": [
      {
        "title": "1. Voditelj obrade",
        "paragraphs": [
          "Voditelj obrade osobnih podataka je društvo MINO Consulting KG.",
          "Adresa: " + OFFICE_ADDRESS
        ]
      },
      {
        "title": "2. Kontakt",
        "paragraphs": [
          "Za pitanja o privatnosti javite se putem navedenih kontaktnih podataka."
        ]
      },
      {
        "title": "3. Veza i zapisi poslužitelja",
        "paragraphs": [
          "Pri otvaranju se prenose tehnički potrebni podaci o vezi. To može uključivati IP adresu, vrijeme pristupa, zatraženi sadržaj, referrer te podatke o pregledniku i uređaju.",
          "Pružatelj hostinga može takve podatke obraditi u zapisnicima radi isporuke, stabilnosti i sigurnosti. Točan rok čuvanja ovisi o tehničkim i pravnim zahtjevima pružatelja.",
          "TODO_CLIENT"
        ]
      },
      {
        "title": "4. Hosting",
        "paragraphs": [
          "GitHub Pages objavljuje datoteke na adresi ristohajdukovic.github.io/minoconsult. Pružatelj hostinga može obrađivati podatke o vezi i pristupu.",
          "TODO_CLIENT"
        ]
      },
      {
        "title": "5. Telefonski kontakt",
        "paragraphs": [
          "Ako nas kontaktirate telefonom, podatke koje nam priopćite koristimo za obradu upita i potrebnu daljnju komunikaciju. Opseg podataka ovisi o sadržaju razgovora."
        ]
      },
      {
        "title": "6. Kontakt e-poštom",
        "paragraphs": [
          "Ako pošaljete e-poruku, obrađuju se adresa pošiljatelja, sadržaj poruke i ostali podaci koje dostavite radi obrade upita i potrebne daljnje komunikacije.",
          "TODO_CLIENT"
        ]
      },
      {
        "title": "7. Upit za termin",
        "paragraphs": [
          "Obrazac iz Vaših podataka priprema upit e-poštom. Sami odlučujete hoćete li ga otvoriti u svojoj aplikaciji za e-poštu i poslati. Upit nije potvrđeni termin, a podaci obrasca ne šalju se u bazu podataka.",
          "Dok je obrazac otvoren, podaci privremeno postoje u stanju preglednika, a ne u lokalnoj pohrani. Tek kada pošaljete pripremljenu poruku, e-pošta se obrađuje putem sustava e-pošte koje koristite Vi i MINO Consulting KG."
        ]
      },
      {
        "title": "8. Google Maps nakon Vaše privole",
        "paragraphs": [
          "Google Maps je u početku blokiran. Karta se učitava kada odaberete „Učitaj Google Maps“ ili omogućite Google Maps u postavkama privatnosti.",
          "Učitavanjem se uspostavlja veza s Googleom i Googleu se mogu prenijeti tehnički podaci poput Vaše IP adrese. Privolu možete povući u postavkama privatnosti; karta se tada odmah uklanja i ostaje blokirana pri budućim posjetima."
        ]
      },
      {
        "title": "9. Lokalne postavke privatnosti",
        "paragraphs": [
          "Kada omogućite Google Maps, u lokalnoj pohrani preglednika pod ključem mino_privacy_preferences_v1 sprema se samo postavka googleMaps: true. Ona ne sadrži podatke obrasca, osobnu identifikacijsku oznaku ni vrijeme.",
          "Kada onemogućite Google Maps, spremljeno dopuštenje se uklanja."
        ]
      },
      {
        "title": "10. Fontovi",
        "paragraphs": [
          "Fontovi Source Serif 4 i Figtree učitavaju se lokalno. Ne uspostavlja se veza s Google Fonts ni drugim CDN-om za fontove."
        ]
      },
      {
        "title": "11. Slike",
        "paragraphs": [
          "Datoteke slika učitavaju se lokalno. Ne uspostavlja se veza s Unsplashom ni vanjskim CDN-om za slike."
        ]
      },
      {
        "title": "12. Vanjske poveznice",
        "paragraphs": [
          "Vanjske poveznice vode, primjerice, na Google Maps ili KSW. Veza s tim pružateljem nastaje kada otvorite poveznicu. Zatim vrijede njegove informacije o privatnosti."
        ]
      },
      {
        "title": "13. Vaša prava",
        "paragraphs": [
          "U skladu sa zakonskim uvjetima možete zatražiti pristup, ispravak, brisanje ili ograničenje obrade. Gdje je primjenjivo, možete zatražiti i prijenos podataka ili uložiti prigovor.",
          "Privolu možete povući u svako doba za buduću obradu. To ne utječe na zakonitost ranije obrade.",
          "Za pitanja o privatnosti javite se putem navedenih kontaktnih podataka."
        ]
      },
      {
        "title": "14. Pritužba tijelu za zaštitu podataka",
        "paragraphs": [
          "Ako smatrate da obrada Vaših osobnih podataka krši propise o zaštiti podataka, možete podnijeti pritužbu austrijskom tijelu za zaštitu podataka (Datenschutzbehörde). Tijelo objavljuje aktualne kontaktne podatke."
        ]
      },
      {
        "title": "15. Sigurnost",
        "paragraphs": [
          "Primjenjujemo primjerene tehničke i organizacijske mjere kako bismo podatke, u okviru tehničkih mogućnosti, zaštitili od gubitka, neovlaštenog pristupa i izmjena. Prijenos podataka bez ikakvog rizika ne možemo zajamčiti."
        ]
      },
      {
        "title": "16. Izmjene informacija o privatnosti",
        "paragraphs": [
          "Kada se promijene funkcije, pružatelji ili propisi, ažuriramo ove informacije. Primjenjuje se posljednja objavljena verzija."
        ]
      },
      {
        "title": "17. Datum verzije",
        "paragraphs": [
          formatLegalVersion('hr')
        ]
      }
    ]
  }
];
