export const PROFESSION = Object.freeze({
  bibuVerified: true,
  additionalLegalRepresentative: 'Rulas GmbH',
  professionalManager: 'Laura Bolehradski',
  legalFramework: 'BiBuG 2014',
  legalFrameworkUrl: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008571',
  imprint: Object.freeze({
    de: Object.freeze({
      authorization: 'Berufsberechtigung: Bilanzbuchhalter gemäß Bilanzbuchhaltungsgesetz (BiBuG), anerkannte Gesellschaft',
      authority: 'Zuständige Behörde: Präsident der Wirtschaftskammer Österreich, Geschäftsstelle Bilanzbuchhaltungsbehörde, Wiedner Hauptstraße 63, 1045 Wien',
      legalFrameworkLabel: 'Berufsrecht',
      legalRepresentativesLabel: 'Gesetzliche Vertreter (unbeschränkt haftende Gesellschafter)',
      professionalManagerLabel: 'Gewerberechtliche Geschäftsführerin',
      unconfirmedTradeAuthority: 'TODO_CLIENT – Zuständige Gewerbebehörde für Unternehmensberatung',
      unconfirmedChamberDetails: 'TODO_CLIENT – Kammerzugehörigkeit und Fachgruppe',
    }),
    hr: Object.freeze({
      authorization: 'Strukovna ovlast: Bilanzbuchhalter prema Bilanzbuchhaltungsgesetz 2014 (BiBuG 2014), priznata tvrtka',
      authority: 'Nadležno tijelo: predsjednik Austrijske gospodarske komore (Wirtschaftskammer Österreich), Geschäftsstelle Bilanzbuchhaltungsbehörde, Wiedner Hauptstraße 63, 1045 Wien',
      legalFrameworkLabel: 'Strukovni propis',
      legalRepresentativesLabel: 'Zakonski zastupnici (komplementari)',
      professionalManagerLabel: 'Gewerberechtliche Geschäftsführerin (poslovna voditeljica prema austrijskim obrtno-pravnim propisima)',
      unconfirmedTradeAuthority: 'TODO_CLIENT – Nadležno obrtno tijelo za Unternehmensberatung',
      unconfirmedChamberDetails: 'TODO_CLIENT – Članstvo u komori i strukovna skupina',
    }),
  }),
  organizationDescription: Object.freeze({
    de: 'Bilanzbuchhaltung und Buchhaltung in Wien.',
    hr: 'Bilancijsko računovodstvo i knjigovodstvo u Beču.',
  }),
  organizationCredentialName: Object.freeze({
    de: 'Berufsberechtigung als anerkannte Gesellschaft für Bilanzbuchhaltung nach BiBuG 2014',
    hr: 'Strukovna ovlast priznate tvrtke za bilancijsko računovodstvo prema BiBuG-u 2014.',
  }),
  organizationCredentialCategory: Object.freeze({
    de: 'Berufsberechtigung',
    hr: 'Strukovna ovlast',
  }),
  credentialRecognizedBy: 'Geschäftsstelle Bilanzbuchhaltungsbehörde, Wirtschaftskammer Österreich',
});

const withdrawnProfessionTerms = Object.freeze([
  'Steuerberater',
  'Steuerberatung',
  'Steuerberatungs-',
  'porezni savjetnik',
  'porezno savjetovanje',
  'Mag.',
]);

export function getForbiddenProfessionTerms(profession = PROFESSION) {
  return profession.bibuVerified
    ? [...withdrawnProfessionTerms]
    : [...withdrawnProfessionTerms, 'Bilanzbuchhalter', 'Bilanzbuchhaltung'];
}

export function findForbiddenProfessionTerm(text, profession = PROFESSION) {
  const normalizedText = String(text).toLocaleLowerCase();
  return getForbiddenProfessionTerms(profession)
    .find((term) => normalizedText.includes(term.toLocaleLowerCase())) ?? null;
}
