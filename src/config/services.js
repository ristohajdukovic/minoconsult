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
    relatedServiceIds: ['payroll', 'tax-advice', 'annual-accounts'],
    bookingOrder: 1,
    published: true,
    schemaService: true,
    scopeConfirmed: true,
  },
  {
    id: 'tax-advice',
    icon: 'briefcase',
    de: { route: '/steuerberatung-wien', shortName: 'Steuerberatung', homeCardTextKey: 'tax-advice', navLabel: 'Steuerberatung in Wien', footerLabel: 'Steuerberatung Wien', bookingLabel: 'Steuerberatung' },
    hr: { route: '/hr/porezni-savjetnik-bec', shortName: 'Porezno savjetovanje', homeCardTextKey: 'tax-advice', navLabel: 'Porezno savjetovanje u Beču', footerLabel: 'Porezno savjetovanje Beč', bookingLabel: 'Porezno savjetovanje' },
    relatedServiceIds: ['bookkeeping', 'founder-advice', 'annual-accounts'],
    bookingOrder: 3,
    published: true,
    schemaService: true,
    scopeConfirmed: true,
  },
  {
    id: 'payroll',
    icon: 'calendar',
    de: { route: '/lohnverrechnung-wien', shortName: 'Lohnverrechnung', homeCardTextKey: 'payroll', navLabel: 'Lohnverrechnung in Wien', footerLabel: 'Lohnverrechnung Wien', bookingLabel: 'Lohnverrechnung' },
    hr: { route: '/hr/obracun-placa-bec', shortName: 'Obračun plaća', homeCardTextKey: 'payroll', navLabel: 'Obračun plaća u Beču', footerLabel: 'Obračun plaća Beč', bookingLabel: 'Obračun plaća' },
    relatedServiceIds: ['bookkeeping', 'annual-accounts', 'founder-advice'],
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
    relatedServiceIds: ['bookkeeping', 'tax-advice', 'payroll'],
    bookingOrder: 4,
    published: true,
    schemaService: false,
    scopeConfirmed: false,
  },
  {
    id: 'founder-advice',
    icon: 'lightbulb',
    de: { route: '/steuerberatung-gruender-wien', shortName: 'Steuerberatung für Gründer', homeCardTextKey: null, navLabel: 'Steuerberatung für Gründer', footerLabel: 'Steuerberatung für Gründer', bookingLabel: 'Steuerfragen zur Gründung' },
    hr: { route: '/hr/porezno-savjetovanje-poduzetnici-bec', shortName: 'Porezno savjetovanje za poduzetnike', homeCardTextKey: null, navLabel: 'Porezno savjetovanje za poduzetnike', footerLabel: 'Porezno savjetovanje za poduzetnike', bookingLabel: 'Porezna pitanja pri osnivanju' },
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
    relatedServiceIds: ['founder-advice', 'bookkeeping', 'tax-advice'],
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
