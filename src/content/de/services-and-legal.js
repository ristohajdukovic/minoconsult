import { CONTACT_EMAIL, formatLegalVersion, MOBILE_PHONE, OFFICE_ADDRESS, OFFICE_PHONE, SITE_NAME } from '../../config/site.js';
import { formatRegisteredSince, verifiedBusinessFacts } from '../../config/verifiedBusinessFacts.js';
import { PROFESSION } from '../../config/profession.js';

export const seoPages = [
  {
    "serviceId": "bookkeeping",
    "title": "Buchhaltung Wien | MINO Consulting KG",
    "metaDescription": "Buchhaltung Wien: Wir buchen Belege, gleichen Bankbewegungen ab und bereiten die UVA vor. Tomislav Siketic, Geschäftsführer. Deutsch und Kroatisch (BKS).",
    "h1": "Buchhaltung in Wien",
    "intro": "Wir buchen Ihre Belege, gleichen Bankbewegungen ab und bereiten die Umsatzsteuervoranmeldung (UVA) vor.",
    "whoForTitle": "Wobei wir helfen",
    "whoFor": [
      "Sie möchten Belege laufend verbuchen lassen.",
      "Bankbewegungen sollen abgeglichen werden.",
      "Eine UVA steht an.",
      "Ihre Buchhaltungsunterlagen sollen geordnet werden."
    ],
    "includedTitle": "Buchhaltung",
    "included": [
      "Eingangsrechnungen verbuchen",
      "Ausgangsrechnungen verbuchen",
      "Bankbewegungen abgleichen",
      "UVA vorbereiten"
    ],
    "clientProvides": [
      "Ein- und Ausgangsrechnungen",
      "Kontoauszüge und Kassabuch, falls vorhanden",
      "Verträge und weitere Buchhaltungsunterlagen"
    ],
    "limitations": [
      "Die UVA wird anhand Ihrer Unterlagen vorbereitet.",
      "Fragen zu anderen Abgaben klären wir anhand des konkreten Anliegens."
    ],
    "processTitle": "So läuft die Buchhaltung ab",
    "process": [
      {
        "title": "Unterlagen übergeben",
        "body": "Sie stellen Rechnungen, Kontoauszüge und Verträge bereit."
      },
      {
        "title": "Belege verbuchen",
        "body": "Wir verbuchen die Belege und gleichen Bankbewegungen ab."
      },
      {
        "title": "UVA vorbereiten",
        "body": "Wir bereiten die Umsatzsteuervoranmeldung anhand der Unterlagen vor."
      }
    ],
    "faq": [
      {
        "question": "Welche Unterlagen brauche ich?",
        "answer": "Ein- und Ausgangsrechnungen, Kontoauszüge, ein Kassabuch (falls vorhanden) und Verträge."
      },
      {
        "question": "Bereiten Sie die UVA vor?",
        "answer": "Ja. Wir bereiten die Umsatzsteuervoranmeldung anhand Ihrer Unterlagen vor."
      },
      {
        "question": "Wie oft buchen Sie Belege?",
        "answer": "TODO_CLIENT"
      }
    ],
    "ctaTitle": "Buchhaltung besprechen",
    "ctaBody": "Nennen Sie uns Ihr Anliegen und halten Sie die vorhandenen Buchhaltungsunterlagen bereit."
  },
  {
    "serviceId": "business-consulting",
    "title": "Unternehmensberatung Wien | MINO Consulting KG",
    "metaDescription": "Unternehmensberatung Wien: Fragen zu Rechtsform, Rechnungen, FinanzOnline und Buchhaltung. Tomislav Siketic, Geschäftsführer. Deutsch und Kroatisch (BKS).",
    "h1": "Unternehmensberatung in Wien",
    "intro": "Wir besprechen Fragen zu Rechtsform, Rechnungen, FinanzOnline und Buchhaltung.",
    "whoForTitle": "Wobei wir helfen",
    "whoFor": [
      "Sie möchten eine Rechtsform auswählen.",
      "Rechnungsfragen sind offen.",
      "Bei FinanzOnline benötigen Sie Unterstützung.",
      "Ihre Buchhaltung möchten Sie einrichten."
    ],
    "includedTitle": "Themen der Unternehmensberatung",
    "included": [
      "Fragen zur Rechtsform besprechen",
      "Rechnungsfragen ordnen",
      "FinanzOnline besprechen",
      "Buchhaltung vorbereiten"
    ],
    "clientProvides": [
      "Beschreibung Ihres Vorhabens",
      "Ihre Fragen zur Rechtsform und zu Rechnungen",
      "Vorhandene Entwürfe und Unterlagen"
    ],
    "limitations": [
      "Rechtsberatung und notarielle Leistungen erbringen zuständige Fachleute.",
      "Wir besprechen die genannten Themen anhand Ihrer Angaben."
    ],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Vorhaben schildern",
        "body": "Sie beschreiben Ihr Unternehmen und Ihre Fragen."
      },
      {
        "title": "Themen ordnen",
        "body": "Wir besprechen Rechtsform, Rechnungen und FinanzOnline."
      },
      {
        "title": "Nächste Schritte festhalten",
        "body": "Wir ordnen die Fragen zur Buchhaltung."
      }
    ],
    "faq": [
      {
        "question": "Welche Themen kann ich besprechen?",
        "answer": "Rechtsform, Rechnungen, FinanzOnline und Buchhaltung."
      },
      {
        "question": "Übernehmen Sie rechtliche Schritte?",
        "answer": "Rechtsberatung und notarielle Leistungen erbringen zuständige Fachleute."
      },
      {
        "question": "Nehmen Sie neue Aufträge an?",
        "answer": "TODO_CLIENT"
      }
    ],
    "ctaTitle": "Unternehmensberatung besprechen",
    "ctaBody": "Beschreiben Sie Ihr Vorhaben und halten Sie Ihre Fragen bereit."
  },
  {
    "serviceId": "payroll",
    "title": "Lohnverrechnung Wien | MINO Consulting KG",
    "metaDescription": "Lohnverrechnung Wien: Besprechen Sie mit Tomislav Siketic, Geschäftsführer, welche Aufgaben anstehen. Gespräche auf Deutsch und Kroatisch (BKS).",
    "h1": "Lohnverrechnung in Wien",
    "intro": "Wir bieten Lohnverrechnung an. Besprechen Sie mit uns, welche Aufgaben anstehen.",
    "whoForTitle": "Wobei wir helfen",
    "whoFor": [
      "Sie benötigen Lohnverrechnung.",
      "Der Ablauf soll klar sein.",
      "Unterlagen möchten Sie ordnen.",
      "Fragen zur Abrechnung sind offen."
    ],
    "includedTitle": "Lohnverrechnung besprechen",
    "included": [
      "Anforderungen aufnehmen",
      "Vorhandene Unterlagen sichten",
      "Ablauf abstimmen",
      "Offene Fragen klären"
    ],
    "clientProvides": [
      "Ihre Anforderungen",
      "Vorhandene Unterlagen",
      "Fragen zum gewünschten Ablauf"
    ],
    "limitations": [
      "Der genaue Leistungsumfang wird vor einer Beauftragung geklärt.",
      "Arbeitsrechtliche Beratung erbringen zuständige Fachleute."
    ],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Anforderungen schildern",
        "body": "Sie beschreiben, welche Unterstützung Sie benötigen."
      },
      {
        "title": "Unterlagen sichten",
        "body": "Wir sehen die vorhandenen Unterlagen durch."
      },
      {
        "title": "Ablauf besprechen",
        "body": "Wir klären die nächsten Schritte."
      }
    ],
    "faq": [
      {
        "question": "Welche Angaben soll ich vorbereiten?",
        "answer": "Beschreiben Sie Ihre Anforderungen und bringen Sie vorhandene Unterlagen mit."
      },
      {
        "question": "Wann klären wir den Umfang?",
        "answer": "Vor einer Beauftragung besprechen wir die gewünschten Aufgaben."
      },
      {
        "question": "Nehmen Sie neue Aufträge an?",
        "answer": "TODO_CLIENT"
      }
    ],
    "ctaTitle": "Lohnverrechnung besprechen",
    "ctaBody": "Nennen Sie uns Ihre Anforderungen und halten Sie vorhandene Unterlagen bereit."
  },
  {
    "serviceId": "annual-accounts",
    "title": "Jahresabschluss Wien | MINO Consulting KG",
    "metaDescription": "Jahresabschluss Wien: Tomislav Siketic, Geschäftsführer, bespricht mit Ihnen Unterlagen. Gespräche auf Deutsch und Kroatisch (BKS).",
    "h1": "Jahresabschluss in Wien",
    "intro": "Wir bieten Jahresabschlüsse an. Besprechen Sie mit uns, welche Unterlagen vorliegen.",
    "whoForTitle": "Wobei wir helfen",
    "whoFor": [
      "Ein Jahresabschluss steht an.",
      "Unterlagen möchten Sie ordnen.",
      "Offene Fragen sind zu klären.",
      "Der Ablauf soll besprochen werden."
    ],
    "includedTitle": "Jahresabschluss besprechen",
    "included": [
      "Anliegen aufnehmen",
      "Vorhandene Unterlagen sichten",
      "Offene Fragen ordnen",
      "Ablauf besprechen"
    ],
    "clientProvides": [
      "Vorhandene Buchhaltungsunterlagen",
      "Angaben zum Geschäftsjahr",
      "Offene Fragen"
    ],
    "limitations": [
      "Welche Arbeiten dazugehören, klären wir vor einer Beauftragung.",
      "Weitere Anliegen besprechen wir getrennt."
    ],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Geschäftsjahr nennen",
        "body": "Sie teilen uns mit, für welches Jahr der Abschluss ansteht."
      },
      {
        "title": "Unterlagen sichten",
        "body": "Wir prüfen, welche Unterlagen vorliegen."
      },
      {
        "title": "Ablauf abstimmen",
        "body": "Wir klären die nächsten Schritte."
      }
    ],
    "faq": [
      {
        "question": "Welche Unterlagen soll ich mitbringen?",
        "answer": "Bringen Sie die vorhandenen Buchhaltungsunterlagen und offenen Fragen mit."
      },
      {
        "question": "Wann klären wir den Leistungsumfang?",
        "answer": "Vor einer Beauftragung besprechen wir die anstehenden Arbeiten."
      },
      {
        "question": "Nehmen Sie neue Aufträge an?",
        "answer": "TODO_CLIENT"
      }
    ],
    "ctaTitle": "Jahresabschluss besprechen",
    "ctaBody": "Nennen Sie das Geschäftsjahr und halten Sie vorhandene Unterlagen bereit."
  },
  {
    "serviceId": "founder-guidance",
    "title": "Gründungsberatung Wien | MINO Consulting KG",
    "metaDescription": "Gründungsberatung Wien: Gespräche über Rechtsform, Rechnungen, FinanzOnline und Buchhaltung. Tomislav Siketic, Geschäftsführer. Deutsch und Kroatisch (BKS).",
    "h1": "Gründungsberatung in Wien",
    "intro": "Wir besprechen Fragen zu Rechtsform, Rechnungen, FinanzOnline und Buchhaltung vor dem Start.",
    "whoForTitle": "Wobei wir helfen",
    "whoFor": [
      "Sie planen eine selbstständige Tätigkeit.",
      "Eine Rechtsform soll gewählt werden.",
      "Rechnungsfragen sind offen.",
      "Die Buchhaltung möchten Sie vorbereiten."
    ],
    "includedTitle": "Fragen zur Gründung",
    "included": [
      "Rechtsform besprechen",
      "Rechnungsfragen ordnen",
      "FinanzOnline besprechen",
      "Buchhaltung vorbereiten"
    ],
    "clientProvides": [
      "Beschreibung Ihres Vorhabens",
      "Fragen zur Rechtsform und zu Rechnungen",
      "Vorhandene Entwürfe"
    ],
    "limitations": [
      "Rechtsberatung und notarielle Leistungen erbringen zuständige Fachleute.",
      "Fragen zu Arbeitnehmerveranlagung klären wir nur bei bestätigter Berufsberechtigung."
    ],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Vorhaben schildern",
        "body": "Sie beschreiben Ihre geplante Tätigkeit."
      },
      {
        "title": "Fragen ordnen",
        "body": "Wir besprechen Rechtsform, Rechnungen und FinanzOnline."
      },
      {
        "title": "Buchhaltung vorbereiten",
        "body": "Wir besprechen, welche Fragen zur Buchhaltung offen sind."
      }
    ],
    "faq": [
      {
        "question": "Welche Fragen kann ich vor dem Start besprechen?",
        "answer": "Rechtsform, Rechnungen, FinanzOnline und Buchhaltung."
      },
      {
        "question": "Übernehmen Sie rechtliche Schritte?",
        "answer": "Rechtsberatung und notarielle Leistungen erbringen zuständige Fachleute."
      },
      {
        "question": "Nehmen Sie neue Aufträge an?",
        "answer": "TODO_CLIENT"
      }
    ],
    "ctaTitle": "Gründung besprechen",
    "ctaBody": "Beschreiben Sie Ihr Vorhaben und halten Sie Ihre Fragen bereit."
  },
  {
    "serviceId": "company-formation",
    "title": "Unternehmensgründung Wien | MINO Consulting KG",
    "metaDescription": "Unternehmensgründung Wien: Besprechen Sie Ihren Plan und Fragen zu Unterlagen und Buchhaltung. Tomislav Siketic, Geschäftsführer. Deutsch und Kroatisch (BKS).",
    "h1": "Unternehmensgründung in Wien",
    "intro": "Wir besprechen Ihren Gründungsplan und Fragen zu Unterlagen und Buchhaltung.",
    "whoForTitle": "Wobei wir helfen",
    "whoFor": [
      "Sie planen eine Unternehmensgründung.",
      "Unterlagen möchten Sie ordnen.",
      "Fragen zur Buchhaltung sind offen.",
      "Der Ablauf soll besprochen werden."
    ],
    "includedTitle": "Gründung besprechen",
    "included": [
      "Vorhaben aufnehmen",
      "Fragen zu Unterlagen ordnen",
      "Buchhaltung besprechen",
      "Nächste Schritte festhalten"
    ],
    "clientProvides": [
      "Beschreibung Ihres Gründungsvorhabens",
      "Vorhandene Entwürfe und Unterlagen",
      "Fragen zur Buchhaltung"
    ],
    "limitations": [
      "Rechtsberatung und notarielle Leistungen erbringen zuständige Fachleute.",
      "Welche Arbeiten dazugehören, klären wir vor einer Beauftragung."
    ],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Plan schildern",
        "body": "Sie beschreiben Ihr Vorhaben."
      },
      {
        "title": "Unterlagen besprechen",
        "body": "Wir ordnen vorhandene Dokumente und Fragen."
      },
      {
        "title": "Nächste Schritte klären",
        "body": "Wir besprechen die Buchhaltung und die weiteren Fragen."
      }
    ],
    "faq": [
      {
        "question": "Welche Unterlagen soll ich vorbereiten?",
        "answer": "Bringen Sie vorhandene Entwürfe und Fragen zur Buchhaltung mit."
      },
      {
        "question": "Übernehmen Sie rechtliche Schritte?",
        "answer": "Rechtsberatung und notarielle Leistungen erbringen zuständige Fachleute."
      },
      {
        "question": "Nehmen Sie neue Aufträge an?",
        "answer": "TODO_CLIENT"
      }
    ],
    "ctaTitle": "Unternehmensgründung besprechen",
    "ctaBody": "Beschreiben Sie Ihr Vorhaben und halten Sie vorhandene Unterlagen bereit."
  }
];

export const legalPages = [
  {
    "path": "/impressum",
    "title": "Impressum | MINO Consulting KG",
    "metaDescription": "Impressum in Wien: Unternehmensangaben der MINO Consulting KG, Firmenbuchnummer FN 157894y, Handelsgericht Wien. Tomislav Siketic, Geschäftsführer.",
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
          "Geschäftszweig: " + verifiedBusinessFacts.registeredBusinessActivity,
          verifiedBusinessFacts.principalName + ", " + verifiedBusinessFacts.professionalTitle,
          "Sitz: " + verifiedBusinessFacts.registeredOffice,
          "Eingetragen seit: " + formatRegisteredSince('de')
        ]
      },
      {
        "title": "TODO_CLIENT – Umsatzsteuer-Identifikationsnummer",
        "items": [
          "UID-Nr.: ATU10543606"
        ]
      },
      {
        "title": PROFESSION.imprint.de.legalRepresentativesLabel,
        "items": [
          verifiedBusinessFacts.principalName,
          PROFESSION.additionalLegalRepresentative
        ]
      },
      {
        "title": "Berufsrechtliche Angaben",
        "items": [
          PROFESSION.imprint.de.authorization,
          PROFESSION.imprint.de.authority,
          PROFESSION.imprint.de.legalFrameworkLabel + ": " + PROFESSION.legalFramework + "; " + PROFESSION.legalFrameworkUrl,
          PROFESSION.imprint.de.professionalManagerLabel + ": " + PROFESSION.professionalManager
        ]
      },
      {
        "title": "TODO_CLIENT – Weitere berufsrechtliche Angaben",
        "items": [
          PROFESSION.imprint.de.unconfirmedTradeAuthority,
          PROFESSION.imprint.de.unconfirmedChamberDetails
        ]
      },
      {
        "title": "Verbraucher\u00adstreitbeilegung",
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
        "title": "Haftungs\u00adausschluss",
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
    "metaDescription": "Datenschutz bei MINO Consulting KG in Wien: Kontakt, E-Mail-Anfragen und Datenschutzeinstellungen. Informationen für Besucher auf Deutsch und Kroatisch (BKS).",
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
          "GitHub Pages stellt die Dateien unter ristohajdukovic.github.io/minoconsult/ bereit. Der Hosting-Anbieter kann Verbindungs- und Zugriffsdaten verarbeiten.",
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
          "Externe Links führen etwa zu Google Maps. Eine Verbindung zum jeweiligen Anbieter entsteht, wenn Sie den Link öffnen. Danach gelten die Datenschutzinformationen des Anbieters."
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
