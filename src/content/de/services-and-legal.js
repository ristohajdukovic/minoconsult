import { absoluteUrl, BUSINESS_DOMAIN, CONSULTATION_LANGUAGE_PHRASES, CONTACT_EMAIL, formatLegalVersion, MOBILE_PHONE, OFFICE_ADDRESS, OFFICE_CITY, OFFICE_PHONE, OFFICE_POSTAL_CODE, SITE_BASE_URL, SITE_HOSTING_PROVIDER, SITE_NAME } from '../../config/site.js';
import { formatRegisteredSince, verifiedBusinessFacts } from '../../config/verifiedBusinessFacts.js';
import { PROFESSION } from '../../config/profession.js';

const consultationDuration = verifiedBusinessFacts.initialConsultationDurationMinutes;
const consultationFormatLabels = { phone: 'telefonisch', inPerson: 'persönlich im Büro' };
const consultationFormats = verifiedBusinessFacts.consultationFormats.map((format) => consultationFormatLabels[format]).filter(Boolean).join(' oder ');
const employeeTaxConsultationDetails = [
  verifiedBusinessFacts.freeInitialConsultation ? `Das Erstgespräch ist kostenlos und dauert ${consultationDuration.minimum} bis ${consultationDuration.maximum} Minuten.` : null,
  consultationFormats ? `Das Gespräch findet ${consultationFormats} in ${OFFICE_POSTAL_CODE} ${OFFICE_CITY} statt.` : null,
  verifiedBusinessFacts.consultationLanguages?.length ? `Wir beraten auf ${CONSULTATION_LANGUAGE_PHRASES.de}.` : null,
].filter(Boolean).join(' ');

export const seoPages = [
  {
    "serviceId": "bookkeeping",
    "title": "Buchhaltung Wien | MINO Consulting KG",
    "metaDescription": "Buchhaltung Wien: Wir buchen Belege, gleichen Bankbewegungen ab und bereiten die UVA vor. Tomislav Siketic, Geschäftsführer. Deutsch und Kroatisch (BKS).",
    "h1": "Buchhaltung in Wien",
    "intro": "Wir führen Ihre laufende Buchhaltung und bereiten die Umsatzsteuervoranmeldungen (UVA) monatlich oder vierteljährlich vor, abhängig von den gesetzlichen Vorgaben und Ihrer betrieblichen Situation.",
    "whoForTitle": "Wobei wir helfen",
    "whoFor": [
      "Sie möchten Belege laufend verbuchen lassen.",
      "Bankbewegungen sollen abgeglichen werden.",
      "Eine UVA steht an.",
      "Sie möchten Ihre Buchhaltung laufend erledigen lassen."
    ],
    "includedTitle": "Buchhaltung",
    "included": [
      "Eingangsrechnungen verbuchen",
      "Ausgangsrechnungen verbuchen",
      "Bankbewegungen abgleichen",
      "UVA nach den gesetzlichen Vorgaben monatlich oder vierteljährlich vorbereiten"
    ],
    "clientProvides": [
      "Ein- und Ausgangsrechnungen",
      "Kontoauszüge und Kassabuch, falls vorhanden",
      "Verträge"
    ],
    "limitations": [
      "Mit Ihrer Vollmacht übermitteln wir die UVA an das Finanzamt und erhalten die Korrespondenz dazu.",
      "Sie können Unterlagen persönlich im Büro oder per E-Mail übermitteln."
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
        "question": "Wie oft reichen Sie die UVA ein?",
        "answer": "Maßgeblich sind Vorjahresumsatz und gesetzliche Ausnahmen. Die UVA wird monatlich oder vierteljährlich eingereicht; in bestimmten Fällen ist auch ein monatlicher Zeitraum möglich. Mit Ihrer Vollmacht übermitteln wir sie ans Finanzamt."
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
    "metaDescription": "Unternehmensberatung in Wien: Besprechen Sie Ihr Anliegen mit Tomislav Siketic. Gespräche auf Deutsch und Kroatisch (BKS).",
    "h1": "Unternehmensberatung in Wien",
    "intro": "Besprechen Sie mit uns Ihr Anliegen zur Unternehmensberatung.",
    "whoForTitle": "Wobei wir helfen",
    "whoFor": [
      "Sie möchten Ihr Anliegen zur Unternehmensberatung besprechen.",
      "Eine unternehmerische Frage ist offen.",
      "Offene Fragen beschäftigen Sie.",
      "Vorhandene Unterlagen möchten Sie zeigen."
    ],
    "includedTitle": "Thema besprechen",
    "included": [
      "Anliegen schildern",
      "Angaben aufnehmen",
      "Offene Fragen ordnen",
      "Nächste Schritte besprechen"
    ],
    "clientProvides": [
      "Beschreibung Ihres Anliegens",
      "Vorhandene Unterlagen",
      "Offene Fragen"
    ],
    "limitations": [],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Anliegen schildern",
        "body": "Sie beschreiben Ihr Anliegen zur Unternehmensberatung."
      },
      {
        "title": "Fragen ordnen",
        "body": "Wir halten Ihre offenen Fragen fest."
      },
      {
        "title": "Nächste Schritte besprechen",
        "body": "Wir besprechen, welche Schritte für Ihr Anliegen anstehen."
      }
    ],
    "faq": [
      {
        "question": "Welches Anliegen kann ich besprechen?",
        "answer": "Ihr Anliegen zur Unternehmensberatung."
      },
      {
        "question": "Nehmen Sie neue Aufträge an?",
        "answer": "Ja."
      }
    ],
    "ctaTitle": "Unternehmensberatung besprechen",
    "ctaBody": "Beschreiben Sie Ihr Anliegen und bringen Sie vorhandene Unterlagen mit."
  },
  {
    "serviceId": "payroll",
    "title": "Lohnverrechnung Wien | MINO Consulting KG",
    "metaDescription": "Lohnverrechnung Wien: Besprechen Sie mit Tomislav Siketic, Geschäftsführer, welche Aufgaben anstehen. Gespräche auf Deutsch und Kroatisch (BKS).",
    "h1": "Lohnverrechnung in Wien",
    "intro": "Wir melden Beschäftigte bei der ÖGK an und ab und erstellen monatlich Lohn- und Gehaltsabrechnungen.",
    "whoForTitle": "Wobei wir helfen",
    "whoFor": [
      "An- oder Abmeldungen bei der ÖGK stehen an.",
      "Monatliche Lohn- und Gehaltsabrechnungen sind nötig.",
      "Eine Prüfung durch die ÖGK oder das Finanzamt steht an.",
      "Sie möchten sich auf eine GPLB-Prüfung vorbereiten."
    ],
    "includedTitle": "Lohnverrechnung",
    "included": [
      "Anmeldungen bei der ÖGK",
      "Abmeldungen bei der ÖGK",
      "Monatliche Lohn- und Gehaltsabrechnungen",
      "Unterstützung bei ÖGK- und Finanzamt-Prüfungen (GPLB)"
    ],
    "clientProvides": [
      "Ihre Anforderungen",
      "Vorhandene Unterlagen",
      "Fragen zum gewünschten Ablauf"
    ],
    "limitations": [
      "Wir unterstützen bei Prüfungen durch die ÖGK oder das Finanzamt (GPLB)."
    ],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Meldungen vorbereiten",
        "body": "Wir übernehmen An- und Abmeldungen bei der ÖGK."
      },
      {
        "title": "Monatlich abrechnen",
        "body": "Wir erstellen die Lohn- und Gehaltsabrechnungen."
      },
      {
        "title": "Prüfungen begleiten",
        "body": "Wir unterstützen Sie bei ÖGK- und Finanzamt-Prüfungen (GPLB)."
      }
    ],
    "faq": [
      {
        "question": "Welche Angaben soll ich vorbereiten?",
        "answer": "Beschreiben Sie Ihre Anforderungen und bringen Sie vorhandene Unterlagen mit."
      },
      {
        "question": "Unterstützen Sie bei Prüfungen?",
        "answer": "Ja. Wir unterstützen bei Prüfungen durch die ÖGK oder das Finanzamt (GPLB)."
      },
      {
        "question": "Nehmen Sie neue Aufträge an?",
        "answer": "Ja."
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
    "intro": "Wir erstellen Einnahmen-Ausgaben-Rechnungen für Einzelunternehmer und Selbständige.",
    "whoForTitle": "Wobei wir helfen",
    "whoFor": [
      "Als Einzelunternehmer brauchen Sie eine Einnahmen-Ausgaben-Rechnung.",
      "Selbständige möchten ihre Einnahmen und Ausgaben erfassen lassen.",
      "Das Geschäftsjahr ist abgeschlossen.",
      "Sie möchten Ihre Buchhaltungsunterlagen zusammenstellen."
    ],
    "includedTitle": "Einnahmen-Ausgaben-Rechnung",
    "included": [
      "Buchhaltung für das Geschäftsjahr erfassen",
      "Erfassen Sie Einnahmen und Ausgaben",
      "Einnahmen-Ausgaben-Rechnung erstellen",
      "Ergebnis mit Ihnen besprechen"
    ],
    "clientProvides": [
      "Vorhandene Buchhaltungsunterlagen",
      "Angaben zum Geschäftsjahr",
      "Offene Fragen"
    ],
    "limitations": [
      "Für GmbHs erstellen wir keine Bilanzen.",
      "Einkommensteuererklärungen erstellen wir nicht."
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
        "question": "Erstellen Sie Bilanzen für GmbHs?",
        "answer": "Nein. Für GmbHs erstellen wir keine Bilanzen."
      },
      {
        "question": "Nehmen Sie neue Aufträge an?",
        "answer": "Ja."
      }
    ],
    "ctaTitle": "Jahresabschluss besprechen",
    "ctaBody": "Nennen Sie das Geschäftsjahr und halten Sie vorhandene Unterlagen bereit."
  },
  {
    "serviceId": "company-formation",
    "title": "Unternehmensgründung Wien | MINO Consulting KG",
    "metaDescription": "Unternehmensgründung Wien: Besprechen Sie Ihren Plan und Fragen zu Unterlagen und Buchhaltung. Tomislav Siketic, Geschäftsführer. Deutsch und Kroatisch (BKS).",
    "h1": "Unternehmensgründung in Wien",
    "intro": "Wir beraten vor der Gründung und unterstützen die Gründung mit Ihrer Vollmacht. Wir melden Ihre Selbständigkeit beim Finanzamt an und beantragen eine UID-Nummer.",
    "whoForTitle": "Wobei wir helfen",
    "whoFor": [
      "Vor einer Unternehmensgründung möchten Sie sich beraten lassen.",
      "Ein konkreter Gründungsplan hilft bei den nächsten Schritten.",
      "Ihre Selbständigkeit muss beim Finanzamt angemeldet werden.",
      "Sie benötigen eine UID-Nummer."
    ],
    "includedTitle": "Unterstützung bei der Gründung",
    "included": [
      "Beratung vor der Gründung",
      "Unterstützung bei der Gründung mit Vollmacht",
      "Selbständigkeit beim Finanzamt anmelden",
      "UID-Nummer beantragen"
    ],
    "clientProvides": [
      "Beschreibung Ihres Vorhabens",
      "Ihre Angaben für die Anmeldung beim Finanzamt",
      "Unterlagen für den UID-Antrag"
    ],
    "limitations": [
      "Rechtsberatung und notarielle Leistungen erbringen zuständige Fachleute.",
    ],
    "processTitle": "So gehen wir vor",
    "process": [
      {
        "title": "Vor der Gründung beraten",
        "body": "Wir besprechen Ihr Vorhaben und die nächsten Gründungsschritte."
      },
      {
        "title": "Anmeldung vorbereiten",
        "body": "Mit Vollmacht melden wir Ihre Selbständigkeit beim Finanzamt an."
      },
      {
        "title": "UID beantragen",
        "body": "Wir beantragen Ihre UID-Nummer."
      }
    ],
    "faq": [
      {
        "question": "Melden Sie meine Selbständigkeit beim Finanzamt an?",
        "answer": "Ja. Mit Ihrer Vollmacht melden wir Ihre Selbständigkeit beim Finanzamt an."
      },
      {
        "question": "Übernehmen Sie rechtliche Schritte?",
        "answer": "Rechtsberatung und notarielle Leistungen erbringen zuständige Fachleute."
      },
      {
        "question": "Nehmen Sie neue Aufträge an?",
        "answer": "Ja."
      }
    ],
    "ctaTitle": "Unternehmensgründung besprechen",
    "ctaBody": "Beschreiben Sie Ihr Vorhaben und halten Sie vorhandene Unterlagen bereit."
  },
  {
    "serviceId": "employee-tax",
    "title": `Arbeitnehmerveranlagung ${OFFICE_CITY} | MINO Consulting KG`,
    "metaDescription": `Arbeitnehmerveranlagung Wien: Beratung und Vorbereitung des Formulars L1. Kostenloses Erstgespräch in ${OFFICE_POSTAL_CODE} ${OFFICE_CITY} auf Deutsch oder Kroatisch (BKS).`,
    "h1": `Arbeitnehmer\u00adveranlagung in ${OFFICE_CITY}`,
    "intro": "Bei der Arbeitnehmerveranlagung (Formular L1) berechnet das Finanzamt die Lohnsteuer für das vergangene Jahr neu. Das Ergebnis kann eine Gutschrift oder eine Nachzahlung sein. Wir beraten Sie, bereiten Formular L1 vor und übermitteln es mit Ihrer Vollmacht als Bote.",
    "whoForTitle": "Für wen",
    "whoFor": [
      "Sie beziehen Arbeitslohn oder eine Pension, für die Lohnsteuer einbehalten wird.",
      "Im Kalenderjahr haben sich Ihr Arbeitsverhältnis oder Ihre Bezüge verändert.",
      "Werbungskosten oder andere Ausgaben möchten Sie geltend machen.",
      "Vor der Abgabe möchten Sie klären, ob Formular L1 zu Ihrer Situation passt."
    ],
    "includedTitle": "Wobei wir Sie unterstützen",
    "included": [
      "Angaben und Lohnzettel zum betroffenen Jahr besprechen",
      "Belege zu Werbungskosten, Sonderausgaben und außergewöhnlichen Belastungen ordnen",
      "Formular L1 für die Arbeitnehmerveranlagung vorbereiten",
      "Mit Ihrer Vollmacht Formular L1 als Bote ans Finanzamt übermitteln"
    ],
    "clientProvides": [
      "Belege zu Werbungskosten, Sonderausgaben und außergewöhnlichen Belastungen",
      "Angaben zu Arbeitsverhältnissen und Pension im betroffenen Jahr",
      "Mitteilungen des Finanzamts oder frühere Bescheide, falls vorhanden"
    ],
    "limitations": [
      "Mit Ihrer Vollmacht übermitteln wir Formular L1 als Bote; eine Vertretung vor den Abgabenbehörden des Bundes ist nicht umfasst.",
      "Einkommensteuererklärungen erstellen wir nicht. Formular E1 betrifft andere Steuerfälle, etwa Einkünfte aus selbständiger Tätigkeit.",
      "Eine Gutschrift ist nicht garantiert. Die Neuberechnung kann auch zu einer Nachzahlung führen."
    ],
    "processTitle": "So läuft das Formular L1 ab",
    "process": [
      {
        "title": "Angaben sichten",
        "body": "Wir besprechen Ihre Angaben zu Beschäftigung, Pension und dem betroffenen Jahr."
      },
      {
        "title": "Belege ordnen",
        "body": "Wir sichten die Belege zu Werbungskosten, Sonderausgaben und außergewöhnlichen Belastungen."
      },
      {
        "title": "Formular L1 vorbereiten",
        "body": "Mit Ihrer Vollmacht übermitteln wir Formular L1 als Bote ans Finanzamt; wir vertreten Sie dabei nicht."
      }
    ],
    "faq": [
      {
        "question": "Was ist eine Arbeitnehmerveranlagung?",
        "answer": "Mit dem Formular L1 berechnet das Finanzamt die Lohnsteuer für das vergangene Jahr neu. Dabei kann eine Gutschrift oder eine Nachzahlung entstehen."
      },
      {
        "question": "Welche Unterlagen soll ich vorbereiten?",
        "answer": "Bereiten Sie Belege zu Werbungskosten, Sonderausgaben und außergewöhnlichen Belastungen vor. Den Lohnzettel übermittelt der Arbeitgeber oder die pensionsauszahlende Stelle. Belege werden nicht beigelegt und sind sieben Jahre aufzubewahren."
      },
      {
        "question": "Kann das Erstgespräch auf Kroatisch stattfinden?",
        "answer": "Ja. Wir beraten auf " + CONSULTATION_LANGUAGE_PHRASES.de + "."
      },
      {
        "question": "Was kostet das Erstgespräch?",
        "answer": verifiedBusinessFacts.freeInitialConsultation ? `Das Erstgespräch ist kostenlos und dauert ${consultationDuration.minimum} bis ${consultationDuration.maximum} Minuten.` : "TODO_CLIENT"
      },
      {
        "question": "Was ist der Unterschied zwischen Formular L1 und E1?",
        "answer": "Die Arbeitnehmerveranlagung mit Formular L1 betrifft lohnsteuerpflichtige Einkünfte. Formular E1 betrifft andere Einkommensteuerfälle, etwa Einkünfte aus selbständiger Tätigkeit. Einkommensteuererklärungen erstellen wir nicht."
      }
    ],
    "ctaTitle": "Formular L1 besprechen",
    "ctaBody": `Halten Sie Ihre Unterlagen bereit. ${employeeTaxConsultationDetails}`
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
          "Domain: " + BUSINESS_DOMAIN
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
        "title": verifiedBusinessFacts.uidNumber ? "Umsatzsteuer-Identifikationsnummer" : "TODO_CLIENT – Umsatzsteuer-Identifikationsnummer",
        "items": verifiedBusinessFacts.uidNumber ? ["UID-Nr.: " + verifiedBusinessFacts.uidNumber] : ["TODO_CLIENT"]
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
          `Die Dateien werden über ${SITE_HOSTING_PROVIDER} unter ${absoluteUrl(SITE_BASE_URL, '/')} bereitgestellt. Der Hosting-Anbieter kann Verbindungs- und Zugriffsdaten verarbeiten.`,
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
          "Externe Links führen etwa zu Google Maps und WhatsApp. Eine Verbindung zum jeweiligen Anbieter entsteht, wenn Sie den Link öffnen. Danach gelten die Datenschutzinformationen des Anbieters.",
          "Der WhatsApp-Link öffnet WhatsApp von Meta. Vor Ihrem Klick werden keine Daten an WhatsApp übertragen."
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
