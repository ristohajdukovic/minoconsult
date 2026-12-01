/**
 * The single source for published service routes and the places that list them.
 * Service copy remains in the localized content files and is selected with
 * homeCardTextKey. relatedServiceIds preserves each page's existing link order.
 */
export const services = Object.freeze([
  {
    id: 'bookkeeping',
    icon: 'file',
    de: { route: '/buchhaltung-wien', shortName: 'Buchhaltung', homeCardTextKey: 'bookkeeping-payroll', navLabel: 'Buchhaltung in Wien', footerLabel: 'Buchhaltung Wien', bookingLabel: 'Buchhaltung' },
    hr: { route: '/hr/knjigovodstvo-bec', shortName: 'Knjigovodstvo', homeCardTextKey: 'bookkeeping-payroll', navLabel: 'Knjigovodstvo u Beču', footerLabel: 'Knjigovodstvo Beč', bookingLabel: 'Knjigovodstvo' },
    relatedServiceIds: ['payroll', 'business-consulting', 'annual-accounts'],
    bookingOrder: 1,
    published: true,
    schemaService: true,
    scopeConfirmed: true,
  },
  {
    id: 'business-consulting',
    icon: 'briefcase',
    de: { route: '/unternehmensberatung-wien', shortName: 'Unternehmensberatung', homeCardTextKey: 'business-consulting', navLabel: 'Unternehmensberatung in Wien', footerLabel: 'Unternehmensberatung Wien', bookingLabel: 'Unternehmensberatung' },
    hr: { route: '/hr/poslovno-savjetovanje-bec', shortName: 'Poslovno savjetovanje', homeCardTextKey: 'business-consulting', navLabel: 'Poslovno savjetovanje u Beču', footerLabel: 'Poslovno savjetovanje Beč', bookingLabel: 'Poslovno savjetovanje' },
    relatedServiceIds: ['bookkeeping', 'founder-guidance', 'annual-accounts'],
    bookingOrder: 3,
    published: true,
    schemaService: false,
    scopeConfirmed: false,
  },
  {
    id: 'payroll',
    icon: 'calendar',
    de: { route: '/lohnverrechnung-wien', shortName: 'Lohnverrechnung', homeCardTextKey: 'payroll', navLabel: 'Lohnverrechnung in Wien', footerLabel: 'Lohnverrechnung Wien', bookingLabel: 'Lohnverrechnung' },
    hr: { route: '/hr/obracun-placa-bec', shortName: 'Obračun plaća', homeCardTextKey: 'payroll', navLabel: 'Obračun plaća u Beču', footerLabel: 'Obračun plaća Beč', bookingLabel: 'Obračun plaća' },
    relatedServiceIds: ['bookkeeping', 'annual-accounts', 'founder-guidance'],
    bookingOrder: 2,
    published: true,
    schemaService: false,
    scopeConfirmed: false,
  },
  {
    id: 'annual-accounts',
    icon: 'check',
    de: { route: '/jahresabschluss-wien', shortName: 'Jahresabschluss', homeCardTextKey: 'annual-accounts', navLabel: 'Jahresabschluss in Wien', footerLabel: 'Jahresabschluss Wien', bookingLabel: 'Jahresabschluss' },
    hr: { route: '/hr/godisnji-obracun-bec', shortName: 'Jahresabschluss', homeCardTextKey: 'annual-accounts', navLabel: 'Godišnji financijski izvještaji u Beču', footerLabel: 'Godišnji financijski izvještaji Beč', bookingLabel: 'Godišnji financijski izvještaji (Jahresabschluss)' },
    relatedServiceIds: ['bookkeeping', 'business-consulting', 'payroll'],
    bookingOrder: 4,
    published: true,
    schemaService: false,
    scopeConfirmed: false,
  },
  {
    id: 'founder-guidance',
    icon: 'lightbulb',
    de: { route: '/gruendungsberatung-wien', shortName: 'Gründungsberatung', homeCardTextKey: null, navLabel: 'Gründungsberatung', footerLabel: 'Gründungsberatung Wien', bookingLabel: 'Gründungsberatung' },
    hr: { route: '/hr/savjetovanje-osnivaci-bec', shortName: 'Savjetovanje za osnivače', homeCardTextKey: null, navLabel: 'Savjetovanje za osnivače', footerLabel: 'Savjetovanje za osnivače u Beču', bookingLabel: 'Savjetovanje pri osnivanju' },
    relatedServiceIds: ['company-formation', 'bookkeeping', 'payroll'],
    bookingOrder: 5,
    published: true,
    schemaService: false,
    scopeConfirmed: false,
  },
  {
    id: 'company-formation',
    icon: 'shield',
    de: { route: '/unternehmensgruendung-wien', shortName: 'Unternehmensgründung', homeCardTextKey: 'company-formation', navLabel: 'Unternehmensgründung in Wien', footerLabel: 'Unternehmensgründung Wien', bookingLabel: null },
    hr: { route: '/hr/osnivanje-tvrtke-bec', shortName: 'Osnivanje tvrtke', homeCardTextKey: 'company-formation', navLabel: 'Osnivanje poduzeća u Beču', footerLabel: 'Osnivanje tvrtke Beč', bookingLabel: null },
    relatedServiceIds: ['founder-guidance', 'bookkeeping', 'business-consulting'],
    bookingOrder: null,
    published: true,
    schemaService: false,
    scopeConfirmed: false,
  },
]);

export function filterPublishedServices(serviceList = services) {
  return serviceList.filter((service) => service.published);
}

export const publishedServices = filterPublishedServices();

export function getSchemaServices(serviceList = services) {
  const publishedServiceList = filterPublishedServices(serviceList);
  return Object.freeze(Object.fromEntries(
    publishedServiceList
      .filter((service) => service.schemaService)
      .flatMap((service) => [
        [service.de.route, Object.freeze({ name: service.de.shortName })],
        [service.hr.route, Object.freeze({ name: service.hr.shortName })],
      ]),
  ));
}

export const schemaServices = getSchemaServices();

export function createServiceSchemaNode(page, serviceSchemaMap, { serviceId, providerId, areaServedName }) {
  const serviceConfig = page.kind === 'service' ? serviceSchemaMap[page.path] : null;
  if (!serviceConfig) return null;

  return {
    '@type': 'Service',
    '@id': serviceId,
    name: serviceConfig.name,
    serviceType: serviceConfig.name,
    description: page.intro,
    provider: { '@id': providerId },
    areaServed: { '@type': 'City', name: areaServedName },
  };
}
