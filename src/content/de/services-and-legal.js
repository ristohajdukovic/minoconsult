import { CONTACT_EMAIL, formatLegalVersion, MOBILE_PHONE, OFFICE_ADDRESS, OFFICE_PHONE, SITE_NAME } from '../../config/site.js';
import { formatRegisteredSince, verifiedBusinessFacts } from '../../config/verifiedBusinessFacts.js';

const bookkeepingIntro = verifiedBusinessFacts.confirmedServiceScope.bookkeepingPreparesUva
  ? 'Wir buchen Ihre Belege, gleichen Bankbewegungen ab und bereiten die Umsatzsteuervoranmeldung (UVA) vor.'
  : 'Wir buchen Ihre Belege und gleichen Bankbewegungen ab.';
const taxAdviceIntro = verifiedBusinessFacts.confirmedServiceScope.taxDeclarationsIncludeFinanzamtContact
  ? 'Wir beraten Sie zu Einkommensteuererklärungen und Arbeitnehmerveranlagungen.'
  : 'Wir beraten Sie zu Einkommensteuererklärungen.';

export const seoPages = [
  {
    "path": "/buchhaltung-wien",
    "title": "Buchhaltung Wien | MINO Consulting KG",
    "metaDescription": "Buchhaltung in Wien: Belege buchen, Bankbewegungen abgleichen und die UVA vorbereiten. Mag. Tomislav Siketic berät Sie auf Deutsch und Kroatisch (BKS).",
    "eyebrow": "Buchhaltung Wien",
    "h1": "Laufende Buchhaltung für Unternehmen in Wien",
    "intro": bookkeepingIntro,
    "whoForTitle": "Passt Ihre Situation?",
    "whoFor": [
      "Sie haben gerade gegründet",
      "Ihre Belege liegen verstreut in Mappen und E-Mails",
      "Sie wollen die Buchhaltung nicht mehr selbst machen",
      "Ihre bisherige Buchhaltung endet"
    ],
    "includedTitle": "Das erledigen wir",
    "included": [
      "Ein- und Ausgangsrechnungen verbuchen",
      "Bankbewegungen abgleichen",
      "Die UVA vorbereiten",
      "Offene Buchhaltungspunkte anhand Ihrer Unterlagen klären"
    ],
    "clientProvides": [
      "Ein- und Ausgangsrechnungen",
      "Kontoauszüge",
      "Kassabuch (falls vorhanden)",
      "Verträge"
    ],
    "limitations": [
      "Die Buchhaltung basiert auf den Unterlagen, die Sie bereitstellen",
      "Fehlende Angaben klären wir mit Ihnen"
    ],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Unterlagen sichten",
        "body": "Wir sehen uns Ihre Belege, Kontoauszüge, Ihr Kassabuch und Ihre Verträge an."
      },
      {
        "title": "Bankbewegungen abgleichen",
        "body": "Wir gleichen Ihre Bankbewegungen mit den Belegen ab."
      },
      {
        "title": "Offene Punkte klären",
        "body": "Wir klären offene Buchhaltungspunkte anhand Ihrer Unterlagen."
      }
    ],
    "faq": [
      {
        "question": "Kann die Buchhaltung digital abgewickelt werden?",
        "answer": "TODO_CLIENT"
      },
      {
        "question": "Wie oft werden Belege verbucht?",
        "answer": "TODO_CLIENT"
      },
      {
        "question": "Nehmen Sie neue Buchhaltungsmandate an?",
        "answer": "TODO_CLIENT"
      }
    ],
    "ctaTitle": "Buchhaltung besprechen",
    "ctaBody": "Beschreiben Sie Ihr Anliegen in der Terminanfrage.",
    "relatedLinkLabel": "Buchhaltung in Wien",
    "related": [
      "/lohnverrechnung-wien",
      "/steuerberatung-wien",
      "/jahresabschluss-wien"
    ]
  },
  {
    "path": "/steuerberatung-wien",
    "title": "Steuerberatung Wien | MINO Consulting KG",
    "metaDescription": "Steuererklärungen und Arbeitnehmerveranlagung in Wien. Mag. Tomislav Siketic übernimmt den Kontakt mit dem Finanzamt. Beratung auf Deutsch und Kroatisch (BKS).",
    "eyebrow": "Steuerberatung Wien",
    "h1": "Steuerberatung für Ihre Fragen in Wien",
    "intro": taxAdviceIntro,
    "whoForTitle": "Wobei wir helfen",
    "whoFor": [
      "Sie möchten eine Einkommensteuererklärung einreichen",
      "Ein Schreiben vom Finanzamt wirft Fragen auf",
      "Sie möchten eine Arbeitnehmerveranlagung durchführen lassen",
      "Für Ihr Unternehmen brauchen Sie eine Steuererklärung"
    ],
    "includedTitle": "Steuererklärungen und Beratung",
    "included": [
      "Einkommensteuererklärungen erstellen",
      "Arbeitnehmerveranlagungen erstellen",
      "Fragen zu Steuererklärungen beantworten",
      "Den Kontakt mit dem Finanzamt übernehmen"
    ],
    "clientProvides": [
      "Ihre Frage und den gewünschten nächsten Schritt",
      "Schreiben und Bescheide vom Finanzamt",
      "Unterlagen zu Einkünften und Ausgaben"
    ],
    "limitations": [
      "Die Steuererklärung stützt sich auf Ihre Angaben und Unterlagen",
      "Fragen zu einem Bescheid klären wir anhand des konkreten Schreibens"
    ],
    "processTitle": "Von der Frage zur Erklärung",
    "process": [
      {
        "title": "Anliegen schildern",
        "body": "Sie nennen Ihre Frage und zeigen uns vorhandene Schreiben vom Finanzamt."
      },
      {
        "title": "Unterlagen ordnen",
        "body": "Wir sichten die Unterlagen zu Ihrer Einkommensteuererklärung oder Arbeitnehmerveranlagung."
      },
      {
        "title": "Erklärung vorbereiten",
        "body": "Wir erstellen die Erklärung und übernehmen den Kontakt mit dem Finanzamt."
      }
    ],
    "faq": [
      {
        "question": "Was ist eine Arbeitnehmerveranlagung?",
        "answer": "Bei der Arbeitnehmerveranlagung berechnet das Finanzamt die Lohnsteuer für das Kalenderjahr neu."
      },
      {
        "question": "Helfen Sie bei Schreiben vom Finanzamt?",
        "answer": "Wir übernehmen den Kontakt mit dem Finanzamt und ordnen Ihre Frage zum Schreiben ein."
      },
      {
        "question": "Nehmen Sie neue Steuerberatungsmandate an?",
        "answer": "TODO_CLIENT"
      }
    ],
    "ctaTitle": "Steuerfrage besprechen",
    "ctaBody": "Schildern Sie Ihre Frage und halten Sie Schreiben oder Bescheide vom Finanzamt bereit.",
    "relatedLinkLabel": "Steuerberatung in Wien",
    "related": [
      "/buchhaltung-wien",
      "/steuerberatung-gruender-wien",
      "/jahresabschluss-wien"
    ]
  },
  {
    "path": "/jahresabschluss-wien",
    "title": "Jahresabschluss Wien | MINO Consulting KG",
    "metaDescription": "Jahresabschluss in Wien. Mag. Tomislav Siketic berät Sie auf Deutsch und Kroatisch (BKS). Kontakt: office@mino-consulting.at. Telefon: +43 1 90 680 200.",
    "eyebrow": "Jahresabschluss Wien",
    "h1": "Jahresabschluss für Unternehmen in Wien",
    "intro": "Wir ordnen Buchhaltungsbelege und Konten für den Jahresabschluss. Sie stellen offene Rechnungen, Bankunterlagen und ergänzende Nachweise bereit.",
    "whoForTitle": "Passt Ihre Situation?",
    "whoFor": [
      "Das Geschäftsjahr ist abgeschlossen",
      "Konten und offene Rechnungen sind noch nicht abgestimmt",
      "Sie brauchen Abschlussdaten für Ihre Steuererklärung",
      "Fragen zu den Ergebnissen möchten Sie besprechen"
    ],
    "includedTitle": "Unterlagen für den Jahresabschluss",
    "included": [
      "Buchhaltungsbelege ordnen",
      "Konten und offene Posten abstimmen",
      "Abschlussunterlagen vorbereiten",
      "Offene Fragen zu den Ergebnissen besprechen"
    ],
    "clientProvides": [
      "Buchhaltungsunterlagen und Kontoauszüge",
      "Offene Rechnungen und Kassabuch",
      "Anlagenverzeichnis, Verträge und Inventurunterlagen"
    ],
    "limitations": [
      "Der Jahresabschluss stützt sich auf Ihre Buchhaltungsunterlagen",
      "Eine Abschlussprüfung gehört nicht zum Jahresabschluss"
    ],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Unterlagen sammeln",
        "body": "Sie stellen Belege, Kontenunterlagen, Verträge und Nachweise bereit."
      },
      {
        "title": "Konten abstimmen",
        "body": "Wir gleichen Konten und offene Posten mit den Unterlagen ab."
      },
      {
        "title": "Ergebnisse besprechen",
        "body": "Wir gehen die Abschlussunterlagen und offene Fragen mit Ihnen durch."
      }
    ],
    "faq": [
      {
        "question": "Wann soll ich mit den Unterlagen beginnen?",
        "answer": "TODO_CLIENT"
      },
      {
        "question": "Erstellen Sie auch die Steuererklärung?",
        "answer": "MINO erstellt Einkommensteuererklärungen und übernimmt den Kontakt mit dem Finanzamt."
      },
      {
        "question": "Nehmen Sie neue Jahresabschlussmandate an?",
        "answer": "TODO_CLIENT"
      }
    ],
    "ctaTitle": "Jahresabschluss besprechen",
    "ctaBody": "Nennen Sie uns das Geschäftsjahr und halten Sie Buchhaltungsunterlagen, Kontoauszüge und offene Rechnungen bereit.",
    "relatedLinkLabel": "Jahresabschluss in Wien",
    "related": [
      "/buchhaltung-wien",
      "/steuerberatung-wien",
      "/lohnverrechnung-wien"
    ]
  },
  {
    "path": "/lohnverrechnung-wien",
    "title": "Lohnverrechnung Wien | MINO Consulting KG",
    "metaDescription": "Lohnverrechnung in Wien. Mag. Tomislav Siketic berät Sie auf Deutsch und Kroatisch (BKS). Kontakt: office@mino-consulting.at. Telefon: +43 1 90 680 200.",
    "eyebrow": "Lohnverrechnung Wien",
    "h1": "Lohnverrechnung für Arbeitgeber in Wien",
    "intro": "Wir bereiten Lohn- und Gehaltsabrechnungen anhand der Stammdaten und der Änderungen im jeweiligen Abrechnungszeitraum vor.",
    "whoForTitle": "Passt Ihre Situation?",
    "whoFor": [
      "Sie beschäftigen Mitarbeiterinnen oder Mitarbeiter",
      "Eine erste Anstellung bereiten Sie vor",
      "Arbeitszeit oder Abwesenheiten ändern sich",
      "Lohnverrechnung und Buchhaltung möchten Sie abstimmen"
    ],
    "includedTitle": "Daten für die Abrechnung",
    "included": [
      "Stammdaten der Beschäftigten erfassen",
      "Änderungen bei Arbeitszeit und Abwesenheiten berücksichtigen",
      "Lohn- und Gehaltsabrechnungen vorbereiten",
      "Abrechnungsdaten mit der Buchhaltung abstimmen"
    ],
    "clientProvides": [
      "Stammdaten der Beschäftigten",
      "Angaben zu Arbeitszeit und vereinbartem Entgelt",
      "Änderungen bei Arbeitszeit und Abwesenheiten"
    ],
    "limitations": [
      "Die Abrechnung stützt sich auf die Angaben des Arbeitgebers",
      "Arbeitsrechtliche Beratung ist eine eigene Leistung"
    ],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Stammdaten erfassen",
        "body": "Sie stellen Angaben zu den Beschäftigten und ihrem Arbeitsverhältnis bereit."
      },
      {
        "title": "Monatsänderungen melden",
        "body": "Sie teilen Änderungen bei Arbeitszeit und Abwesenheiten mit."
      },
      {
        "title": "Abrechnungsdaten abstimmen",
        "body": "Wir stimmen die Abrechnungsdaten mit der Buchhaltung ab."
      }
    ],
    "faq": [
      {
        "question": "Melden Sie Beschäftigte beim Finanzamt an?",
        "answer": "TODO_CLIENT"
      },
      {
        "question": "Ist die Lohnverrechnung für kleine Arbeitgeber verfügbar?",
        "answer": "TODO_CLIENT"
      },
      {
        "question": "Wie hängen Lohnverrechnung und Buchhaltung zusammen?",
        "answer": "Die Abrechnungsdaten fließen in die Buchhaltung ein."
      }
    ],
    "ctaTitle": "Lohnverrechnung besprechen",
    "ctaBody": "Nennen Sie die Zahl der Beschäftigten und halten Sie Stammdaten sowie Angaben zu Arbeitszeit und Änderungen bereit.",
    "relatedLinkLabel": "Lohnverrechnung in Wien",
    "related": [
      "/buchhaltung-wien",
      "/jahresabschluss-wien",
      "/steuerberatung-gruender-wien"
    ]
  },
  {
    "path": "/steuerberatung-gruender-wien",
    "title": "Steuerberatung für Gründer in Wien | MINO Consulting KG",
    "metaDescription": "Steuerberatung für Gründer in Wien. Mag. Tomislav Siketic berät zu Fragen vor dem Start auf Deutsch und Kroatisch (BKS).",
    "eyebrow": "Steuerberatung für Gründer",
    "h1": "Steuerfragen vor einer Gründung in Wien",
    "intro": "Wir beraten zu Steuerfragen vor dem Start. Bringen Sie Ihre Fragen zu Rechnungen und Buchhaltung mit.",
    "whoForTitle": "Passt Ihre Situation?",
    "whoFor": [
      "Eine selbstständige Tätigkeit ist geplant",
      "Sie wollen für den Start eine Buchhaltung einrichten",
      "Fragen zu Rechnungen und Umsatzsteuer sind noch offen",
      "Sie wissen noch nicht, welche Unterlagen Sie sammeln sollen"
    ],
    "includedTitle": "Steuerfragen zum Start",
    "included": [
      "Steuerfragen zur geplanten Tätigkeit besprechen",
      "Fragen zu Rechnungen und Umsatzsteuer einordnen",
      "Die Nutzung von FinanzOnline besprechen",
    ],
    "clientProvides": [
      "Beschreibung Ihrer geplanten Tätigkeit",
      "Ihre Fragen zu Steuern, Rechnungen und Buchhaltung",
      "Vorhandene Unterlagen und Entwürfe"
    ],
    "limitations": [
      "Rechtsberatung und notarielle Leistungen sind eigene Leistungen",
      "Die Einkommensteuererklärung stützt sich auf Ihre Angaben und Unterlagen"
    ],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Vorhaben schildern",
        "body": "Sie beschreiben die geplante Tätigkeit und Ihre offenen Fragen."
      },
      {
        "title": "Steuerthemen ordnen",
        "body": "Wir gehen Ihre Fragen zu Rechnungen und Umsatzsteuer durch."
      },
      {
        "title": "FinanzOnline besprechen",
        "body": "Wir besprechen die Nutzung von FinanzOnline."
      }
    ],
    "faq": [
      {
        "question": "Wann soll ich Steuerfragen zur Gründung besprechen?",
        "answer": "Besprechen Sie Ihre Fragen, bevor Sie die Tätigkeit aufnehmen."
      },
      {
        "question": "Was ist FinanzOnline?",
        "answer": "FinanzOnline ist das Online-Portal des österreichischen Finanzamts."
      },
      {
        "question": "Übernehmen Sie rechtliche Schritte bei der Gründung?",
        "answer": "Rechtsberatung und notarielle Leistungen sind eigene Leistungen."
      },
      {
        "question": "Nehmen Sie neue Beratungsmandate an?",
        "answer": "TODO_CLIENT"
      }
    ],
    "ctaTitle": "Steuerfragen vor dem Start besprechen",
    "ctaBody": "Schildern Sie Ihre geplante Tätigkeit und halten Sie Ihre Fragen zu Rechnungen, Umsatzsteuer und FinanzOnline bereit.",
    "relatedLinkLabel": "Steuerberatung für Gründer",
    "related": [
      "/unternehmensgruendung-wien",
      "/buchhaltung-wien",
      "/lohnverrechnung-wien"
    ]
  },
  {
    "path": "/unternehmensgruendung-wien",
    "title": "Unternehmensgründung Wien | MINO Consulting KG",
    "metaDescription": "Unternehmensgründung in Wien. Mag. Tomislav Siketic berät auf Deutsch und Kroatisch (BKS). Kontakt: office@mino-consulting.at. Telefon: +43 1 90 680 200.",
    "eyebrow": "Unternehmensgründung Wien",
    "h1": "Steuern und Buchhaltung bei einer Gründung in Wien",
    "intro": "Wir besprechen Steuerfragen und Buchhaltung rund um Ihre Unternehmensgründung. Rechtliche und notarielle Schritte erledigen die dafür zuständigen Fachleute.",
    "whoForTitle": "Passt Ihre Situation?",
    "whoFor": [
      "Eine Gründung ist geplant",
      "Sie wollen für den Start eine Buchhaltung einrichten",
      "Fragen zu Steuern und Rechnungen sind noch offen",
      "Sie wissen noch nicht, welche Unterlagen Sie sammeln sollen"
    ],
    "includedTitle": "Steuerfragen und Buchhaltung",
    "included": [
      "Steuerliche Fragen zur geplanten Gründung besprechen",
      "Fragen zu Rechnungen und Umsatzsteuer einordnen",
      "Die Ablage Ihrer Belege einrichten",
    ],
    "clientProvides": [
      "Beschreibung Ihrer Gründung und geplanten Tätigkeit",
      "Ihre Fragen zu Steuern und Buchhaltung",
      "Vorhandene Unterlagen und Vertragsentwürfe"
    ],
    "limitations": [
      "Rechtsberatung und notarielle Leistungen sind eigene Leistungen",
      "Die steuerliche Beratung stützt sich auf Ihre Angaben und Unterlagen"
    ],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Vorhaben schildern",
        "body": "Sie beschreiben Ihr Unternehmen, den geplanten Start und Ihre Fragen."
      },
      {
        "title": "Steuerthemen ordnen",
        "body": "Wir besprechen Steuerfragen und Rechnungen."
      },
      {
        "title": "Belegablage einrichten",
        "body": "Wir richten die Ablage für Ihre Belege ein."
      }
    ],
    "faq": [
      {
        "question": "Welche Steuerfragen sollte ich vor der Gründung klären?",
        "answer": "Klären Sie Fragen zu Steuern, Rechnungen, Umsatzsteuer und Buchhaltung vor dem Start."
      },
      {
        "question": "Unterstützen Sie bei FinanzOnline?",
        "answer": "TODO_CLIENT"
      },
      {
        "question": "Übernehmen Sie rechtliche Schritte bei der Gründung?",
        "answer": "Rechtsberatung und notarielle Leistungen sind eigene Leistungen."
      },
      {
        "question": "Nehmen Sie neue Gründungsmandate an?",
        "answer": "TODO_CLIENT"
      }
    ],
    "ctaTitle": "Gründung und Buchhaltung besprechen",
    "ctaBody": "Schildern Sie Ihre geplante Gründung und halten Sie Ihre Fragen zu Steuern, Rechnungen und Buchhaltung bereit.",
    "relatedLinkLabel": "Unternehmensgründung in Wien",
    "related": [
      "/steuerberatung-gruender-wien",
      "/buchhaltung-wien",
      "/steuerberatung-wien"
    ]
  }
];

export const legalPages = [
  {
    "path": "/impressum",
    "title": "Impressum | MINO Consulting KG",
    "metaDescription": "Impressum in Wien: Unternehmens- und Berufsangaben der MINO Consulting KG. Mag. Tomislav Siketic berät auf Deutsch und Kroatisch (BKS).",
    "h1": "Impressum",
    "intro": "Offenlegung gemäß § 5 E-Commerce-Gesetz (ECG), § 14 UGB und § 25 Mediengesetz.",
    "sections": [
      {
        "title": "Diensteanbieter / Medieninhaber",
        "items": [
          SITE_NAME,
          OFFICE_ADDRESS,
          "Österreich"
        ]
      },
      {
        "title": "Kontakt",
        "items": [
          "Telefon: " + OFFICE_PHONE,
          "Mobil: " + MOBILE_PHONE,
          "E-Mail: " + CONTACT_EMAIL,
          "Domain: www.mino-consulting.at"
        ]
      },
      {
        "title": "Firmenbuch",
        "items": [
          "Firmenbuchnummer: " + verifiedBusinessFacts.commercialRegisterNumber,
          "Firmenbuchgericht: " + verifiedBusinessFacts.commercialRegisterCourt,
          "Rechtsform: " + verifiedBusinessFacts.legalForm,
          "Sitz: " + verifiedBusinessFacts.registeredOffice,
          "Eingetragen seit: " + formatRegisteredSince('de')
        ]
      },
      {
        "title": "Umsatzsteuer-Identifikationsnummer",
        "items": [
          "UID-Nr.: ATU10543606"
        ]
      },
      {
        "title": "Unbeschränkt haftende Gesellschafter",
        "items": [
          "Rulas GmbH (eingetragen am 28.04.2022)",
          "Mag. Tomislav Siketic"
        ]
      },
      {
        "title": "Berufsrechtliche Angaben",
        "items": [
          "Berufsbezeichnung: " + verifiedBusinessFacts.professionalTitle,
          "Verleihungsstaat: Österreich",
          "Berufsgruppe: " + verifiedBusinessFacts.professionalTitle + ":in nach dem Wirtschaftstreuhandberufsgesetz 2017 (WTBG 2017)"
        ]
      },
      {
        "title": "Mitgliedschaft",
        "items": [
          verifiedBusinessFacts.professionalBody,
          "Schönbrunner Straße 222-228 / Stiege 1 / 6. OG",
          "1120 Wien",
          "www.ksw.or.at"
        ]
      },
      {
        "title": "Aufsichtsbehörde",
        "items": [
          verifiedBusinessFacts.professionalBody
        ]
      },
      {
        "title": "Anwendbare berufsrechtliche Vorschriften",
        "items": [
          "Wirtschaftstreuhandberufsgesetz 2017 (WTBG 2017)",
          "Wirtschaftstreuhandberufs-Ausübungsrichtlinie (WT-ARL)",
          "Berufsordnung der KSW",
          "Abrufbar unter: www.ksw.or.at"
        ]
      },
      {
        "title": "Verbraucherstreitbeilegung",
        "items": [
          "Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen."
        ]
      },
      {
        "title": "Urheberrecht",
        "items": [
          "Das Urheberrecht schützt Inhalte und Gestaltung. Eine Nutzung außerhalb der gesetzlichen Grenzen braucht die schriftliche Zustimmung von MINO Consulting KG."
        ]
      },
      {
        "title": "Haftungsausschluss",
        "items": [
          "Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links. Für den Inhalt verlinkter Seiten sind ausschließlich deren Betreiber verantwortlich."
        ]
      },
      {
        "title": "Stand",
        "items": [
          formatLegalVersion('de')
        ]
      }
    ]
  },
  {
    "path": "/datenschutzerklaerung",
    "title": "Datenschutzerklärung | MINO Consulting KG",
    "metaDescription": "Datenschutz bei MINO Consulting KG in Wien: Kontakt und Datenschutzeinstellungen. Mag. Tomislav Siketic berät auf Deutsch und Kroatisch (BKS).",
    "h1": "Datenschutzerklärung",
    "intro": "Diese Informationen beschreiben die technische Datenverarbeitung beim Zugriff und bei der Kontaktaufnahme mit MINO Consulting KG.",
    "tableOfContentsTitle": "Inhalt",
    "tableOfContentsLabel": "Inhaltsverzeichnis der Datenschutzerklärung",
    "sections": [
      {
        "title": "1. Verantwortlicher",
        "paragraphs": [
          "Für personenbezogene Daten verantwortlich ist MINO Consulting KG.",
          "Anschrift: " + OFFICE_ADDRESS
        ]
      },
      {
        "title": "2. Kontakt",
        "paragraphs": [
          "Datenschutzanfragen richten Sie an die oben genannten Kontaktdaten."
        ]
      },
      {
        "title": "3. Verbindung und Serverprotokolle",
        "paragraphs": [
          "Beim Aufruf werden technisch erforderliche Verbindungsdaten übertragen. Dazu können insbesondere IP-Adresse, Zeitpunkt, aufgerufene Ressource, Referrer sowie Browser- und Geräteinformationen gehören.",
          "Der Hosting-Anbieter kann solche Zugriffsdaten für Auslieferung, Stabilität und Sicherheit in Serverprotokollen verarbeiten. Die konkrete Speicherdauer richtet sich nach den technisch und rechtlich erforderlichen Vorgaben des Anbieters.",
          "TODO_CLIENT"
        ]
      },
      {
        "title": "4. Hosting",
        "paragraphs": [
          "GitHub Pages stellt die Dateien unter ristohajdukovic.github.io/minoconsult bereit. Der Hosting-Anbieter kann Verbindungs- und Zugriffsdaten verarbeiten.",
          "TODO_CLIENT"
        ]
      },
      {
        "title": "5. Kontakt per Telefon",
        "paragraphs": [
          "Wenn Sie telefonisch Kontakt aufnehmen, werden die von Ihnen mitgeteilten Angaben zur Bearbeitung Ihrer Anfrage und für erforderliche Anschlusskommunikation verwendet. Welche Angaben verarbeitet werden, hängt vom Inhalt des Gesprächs ab."
        ]
      },
      {
        "title": "6. Kontakt per E-Mail",
        "paragraphs": [
          "Wenn Sie eine E-Mail senden, werden Ihre Absenderadresse, der Nachrichteninhalt und weitere von Ihnen übermittelte Angaben zur Bearbeitung der Anfrage und für erforderliche Anschlusskommunikation verarbeitet.",
          "TODO_CLIENT"
        ]
      },
      {
        "title": "7. Terminanfrage",
        "paragraphs": [
          "Das Formular bereitet aus Ihren Angaben eine E-Mail-Anfrage vor. Sie entscheiden selbst, ob Sie diese in Ihrer E-Mail-Anwendung öffnen und absenden. Die Formulardaten werden nicht an eine Datenbank übermittelt.",
          "Während das Formular geöffnet ist, liegen die Angaben vorübergehend im Browserzustand. Sie werden nicht im lokalen Speicher abgelegt. Erst wenn Sie die vorbereitete Nachricht absenden, wird die E-Mail über die von Ihnen und MINO Consulting KG verwendeten E-Mail-Systeme verarbeitet."
        ]
      },
      {
        "title": "8. Google Maps nach Ihrer Zustimmung",
        "paragraphs": [
          "Google Maps bleibt zunächst gesperrt. Die Karte wird geladen, wenn Sie „Google Maps laden“ wählen oder Google Maps in den Datenschutzeinstellungen aktivieren.",
          "Beim Laden wird eine Verbindung zu Google hergestellt. Dabei können technische Daten wie Ihre IP-Adresse an Google übertragen werden. Sie können Ihre Einwilligung jederzeit in den Datenschutzeinstellungen widerrufen; die Karte wird dann unmittelbar entfernt und bleibt bei künftigen Besuchen gesperrt."
        ]
      },
      {
        "title": "9. Lokale Datenschutzeinstellungen",
        "paragraphs": [
          "Für eine aktivierte Google-Maps-Karte wird im lokalen Speicher des Browsers unter dem Schlüssel mino_privacy_preferences_v1 ausschließlich die Einstellung googleMaps: true gespeichert. Die Einstellung enthält keine persönlichen Formulardaten, Kennung oder Zeitangabe.",
          "Wenn Sie Google Maps deaktivieren, wird diese gespeicherte Erlaubnis entfernt."
        ]
      },
      {
        "title": "10. Schriftarten",
        "paragraphs": [
          "Source Serif 4 und Figtree werden lokal geladen. Dabei wird keine Verbindung zu Google Fonts oder einem anderen Schrift-CDN hergestellt."
        ]
      },
      {
        "title": "11. Bilder",
        "paragraphs": [
          "Bilddateien werden lokal geladen. Dabei wird keine Verbindung zu Unsplash oder einem externen Bild-CDN hergestellt."
        ]
      },
      {
        "title": "12. Externe Links",
        "paragraphs": [
          "Externe Links führen etwa zu Google Maps oder zur KSW. Eine Verbindung zum jeweiligen Anbieter entsteht, wenn Sie den Link öffnen. Danach gelten die Datenschutzinformationen des Anbieters."
        ]
      },
      {
        "title": "13. Ihre Rechte",
        "paragraphs": [
          "Im Rahmen der gesetzlichen Voraussetzungen können Sie Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung verlangen. Soweit anwendbar, können Sie außerdem Datenübertragbarkeit verlangen oder einer Verarbeitung widersprechen.",
          "Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt davon unberührt.",
          "Datenschutzanfragen richten Sie an die oben genannten Kontaktdaten."
        ]
      },
      {
        "title": "14. Beschwerde bei der Datenschutzbehörde",
        "paragraphs": [
          "Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten gegen Datenschutzrecht verstößt, können Sie Beschwerde bei der österreichischen Datenschutzbehörde erheben. Aktuelle Kontaktinformationen veröffentlicht die Behörde."
        ]
      },
      {
        "title": "15. Sicherheit",
        "paragraphs": [
          "Wir setzen angemessene technische und organisatorische Maßnahmen ein, um Daten im Rahmen der technischen Möglichkeiten vor Verlust, unbefugtem Zugriff und Veränderung zu schützen. Eine vollständig risikofreie Datenübertragung können wir nicht zusichern."
        ]
      },
      {
        "title": "16. Änderungen der Datenschutzhinweise",
        "paragraphs": [
          "Bei Änderungen der Funktionen, Anbieter oder Rechtslage aktualisieren wir diese Hinweise. Es gilt die zuletzt veröffentlichte Fassung."
        ]
      },
      {
        "title": "17. Versionsstand",
        "paragraphs": [
          formatLegalVersion('de')
        ]
      }
    ]
  }
];
