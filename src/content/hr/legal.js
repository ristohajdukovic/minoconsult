import { CONTACT_EMAIL, MOBILE_PHONE, OFFICE_ADDRESS, OFFICE_PHONE, SITE_NAME } from '../../config/site.js';

export const legalPages = [
  {
    "path": "/hr/impressum",
    "title": "Impresum | MINO Consulting KG",
    "metaDescription": "Poslovni i strukovni podaci te kontakt društva MINO Consulting KG u Beču.",
    "h1": "Impresum",
    "intro": "Objava podataka prema § 5 E-Commerce-Gesetz (ECG), § 14 UGB i § 25 Mediengesetz.",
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
          "Broj u sudskom registru: FN 157894y",
          "Sud: Handelsgericht Wien",
          "Pravni oblik: Kommanditgesellschaft",
          "Sjedište: Beč",
          "Upisano od: 14. lipnja 1997."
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
          "Mag. Tomislav Siketic"
        ]
      },
      {
        "title": "Podaci o reguliranoj profesiji",
        "items": [
          "Naziv profesije: Steuerberater (porezni savjetnik)",
          "Država dodjele: Austrija",
          "Profesionalna skupina prema austrijskom Wirtschaftstreuhandberufsgesetzu 2017 (WTBG 2017)"
        ]
      },
      {
        "title": "Članstvo",
        "items": [
          "Kammer der Steuerberater:innen und Wirtschaftsprüfer:innen (KSW)",
          "Schönbrunner Straße 222-228 / Stiege 1 / 6. OG",
          "1120 Wien",
          "www.ksw.or.at"
        ]
      },
      {
        "title": "Nadzorno tijelo",
        "items": [
          "Kammer der Steuerberater:innen und Wirtschaftsprüfer:innen (KSW)"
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
          "Za sadržaj vanjskih poveznica odgovorni su njihovi pružatelji."
        ]
      },
      {
        "title": "Stanje",
        "items": [
          "Srpanj 2026."
        ]
      }
    ]
  },
  {
    "path": "/hr/pravila-privatnosti",
    "title": "Pravila privatnosti | MINO Consulting KG",
    "metaDescription": "Privatnost pri kontaktu, upitu za termin, Google Mapsu i lokalnim postavkama.",
    "h1": "Pravila privatnosti",
    "intro": "MINO Consulting KG obrađuje osobne podatke kada joj se obratite, pošaljete upit za termin ili učitate kartu Google Maps.",
    "tableOfContentsTitle": "Sadržaj",
    "tableOfContentsLabel": "Sadržaj pravila privatnosti",
    "sections": [
      {
        "title": "1. Voditelj obrade",
        "paragraphs": [
          "Za osobne podatke odgovorno je društvo MINO Consulting KG.",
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
          "Pri povezivanju nastaju tehnički podaci, primjerice IP adresa, vrijeme, zatraženi sadržaj, referrer te podaci o pregledniku i uređaju.",
          "Pružatelj hostinga bilježi podatke o pristupu radi isporuke datoteka i sigurnosti.",
          "TODO_CLIENT"
        ]
      },
      {
        "title": "4. Hosting",
        "paragraphs": [
          "GitHub Pages isporučuje datoteke na adresi ristohajdukovic.github.io/minoconsult.",
          "TODO_CLIENT"
        ]
      },
      {
        "title": "5. Telefonski kontakt",
        "paragraphs": [
          "Pri telefonskom razgovoru obrađujemo podatke koje nam priopćite kako bismo odgovorili na Vaš upit."
        ]
      },
      {
        "title": "6. Kontakt e-poštom",
        "paragraphs": [
          "Pri slanju e-pošte obrađujemo adresu pošiljatelja, sadržaj poruke i podatke koje priložite.",
          "TODO_CLIENT"
        ]
      },
      {
        "title": "7. Upit za termin",
        "paragraphs": [
          "Obrazac unosi Vaše podatke u e-poruku. Poruku sami otvarate i šaljete iz svojeg programa za e-poštu.",
          "Tijekom unosa podaci se nalaze u stanju preglednika. Ne pohranjuju se u lokalnu memoriju."
        ]
      },
      {
        "title": "8. Google Maps nakon Vaše privole",
        "paragraphs": [
          "Google Maps je u početku blokiran. Karta se učitava kada odaberete „Učitaj Google Maps“ ili omogućite Google Maps u postavkama privatnosti.",
          "Učitavanjem se uspostavlja veza s Googleom i prenose tehnički podaci poput Vaše IP adrese. Privolu možete povući u postavkama privatnosti. Karta se tada uklanja i ostaje blokirana pri sljedećim posjetima."
        ]
      },
      {
        "title": "9. Lokalne postavke privatnosti",
        "paragraphs": [
          "Kada omogućite Google Maps, preglednik pod ključem mino_privacy_preferences_v1 sprema samo postavku googleMaps: true. Tu se ne pohranjuju podaci obrasca, identifikator ni vrijeme.",
          "Kada onemogućite Google Maps, spremljena se postavka briše."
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
          "Prema zakonskim uvjetima možete zatražiti pristup, ispravak, brisanje ili ograničenje obrade. Možete zatražiti i prijenos podataka ili uložiti prigovor.",
          "Privolu možete povući u svako doba za buduću obradu. To ne utječe na zakonitost ranije obrade.",
          "Za pitanja o privatnosti javite se putem navedenih kontaktnih podataka."
        ]
      },
      {
        "title": "14. Pritužba tijelu za zaštitu podataka",
        "paragraphs": [
          "Pritužbu možete podnijeti austrijskom tijelu za zaštitu podataka (Datenschutzbehörde). Tijelo objavljuje aktualne kontaktne podatke."
        ]
      },
      {
        "title": "15. Sigurnost",
        "paragraphs": [
          "Tehničke i organizacijske mjere štite podatke od gubitka, neovlaštenog pristupa i izmjena. Potpuno siguran prijenos podataka ne postoji."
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
          "Srpanj 2026."
        ]
      }
    ]
  }
];
