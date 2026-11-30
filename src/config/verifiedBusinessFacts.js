import {
  MEETING_HOURS,
  OFFICE_ADDRESS,
  OFFICE_CITY,
  SUPPORTED_LANGUAGES,
} from './site.js';

// Only facts supported by the current legal pages and shared site configuration
// belong here. Unknown marketing and operational facts deliberately remain null.
export const verifiedBusinessFacts = Object.freeze({
  companyName: 'MINO Consulting KG',
  legalForm: 'Kommanditgesellschaft',
  commercialRegisterNumber: 'FN 157894y',
  commercialRegisterCourt: 'Handelsgericht Wien',
  registeredOffice: OFFICE_CITY,
  officeAddress: OFFICE_ADDRESS,
  websiteLanguages: SUPPORTED_LANGUAGES,
  professionalTitle: 'Steuerberater',
  professionalTitleByLanguage: Object.freeze({ de: 'Steuerberater', hr: 'Porezni savjetnik' }),
  professionalBody: 'Kammer der Steuerberater:innen und Wirtschaftsprüfer:innen (KSW)',
  principalNameAsCurrentlyPublished: 'Mag. Tomislav Siketic',
  registeredSince: '1997-06-14',
  confirmedServiceScope: Object.freeze({
    bookkeepingPreparesUva: true,
    taxDeclarationsIncludeFinanzamtContact: true,
  }),
  acceptsNewClients: null,
  freeInitialConsultation: null,
  // Language codes; display text comes from CONSULTATION_LANGUAGE_LABELS in site.js.
  consultationLanguages: SUPPORTED_LANGUAGES,
  consultationFormats: null,
  officeHours: MEETING_HOURS,
  kswProfileUrl: null,
  googleRating: null,
  googleReviewCount: null,
  testimonials: null,
});

export function formatRegisteredSince(language) {
  const [year, month, day] = verifiedBusinessFacts.registeredSince.split('-').map(Number);
  const monthNames = {
    de: ['Jänner', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    hr: ['siječnja', 'veljače', 'ožujka', 'travnja', 'svibnja', 'lipnja', 'srpnja', 'kolovoza', 'rujna', 'listopada', 'studenoga', 'prosinca'],
  };
  const monthName = monthNames[language]?.[month - 1] ?? monthNames.de[month - 1];
  return language === 'hr' ? `${day}. ${monthName} ${year}.` : `${day}. ${monthName} ${year}`;
}
