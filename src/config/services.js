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
    relatedServiceIds: ['payroll', 'employee-tax', 'annual-accounts', 'company-formation'],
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
    relatedServiceIds: ['bookkeeping', 'payroll', 'annual-accounts'],
    bookingOrder: 4,
    published: true,
    schemaService: false,
    scopeConfirmed: false,
  },
  {
    id: 'payroll',
    icon: 'calendar',
    de: { route: '/lohnverrechnung-wien', shortName: 'Lohnverrechnung', homeCardTextKey: 'payroll', navLabel: 'Lohnverrechnung in Wien', footerLabel: 'Lohnverrechnung Wien', bookingLabel: 'Lohnverrechnung' },
    hr: { route: '/hr/obracun-placa-bec', shortName: 'Obračun plaća', homeCardTextKey: 'payroll', navLabel: 'Obračun plaća u Beču', footerLabel: 'Obračun plaća Beč', bookingLabel: 'Obračun plaća' },
    relatedServiceIds: ['bookkeeping', 'employee-tax', 'annual-accounts', 'company-formation'],
    bookingOrder: 2,
    published: true,
    schemaService: true,
    scopeConfirmed: true,
  },
  {
    id: 'employee-tax',
    icon: 'receipt',
    de: { route: '/arbeitnehmerveranlagung-wien', shortName: 'Arbeitnehmerveranlagung', homeCardTextKey: 'employee-tax', navLabel: 'Arbeitnehmerveranlagung in Wien', footerLabel: 'Arbeitnehmerveranlagung Wien', bookingLabel: 'Arbeitnehmerveranlagung' },
    hr: { route: '/hr/godisnji-obracun-poreza-zaposleni-bec', shortName: 'Godišnji obračun poreza za zaposlene', homeCardTextKey: 'employee-tax', navLabel: 'Godišnji obračun poreza za zaposlene u Beču', footerLabel: 'Godišnji obračun poreza za zaposlene Beč', bookingLabel: 'Godišnji obračun poreza (Arbeitnehmerveranlagung)' },
    relatedServiceIds: ['bookkeeping', 'payroll', 'annual-accounts'],
    bookingOrder: 3,
    published: true,
    schemaService: true,
    scopeConfirmed: true,
  },
  {
    id: 'annual-accounts',
    icon: 'check',
    de: { route: '/jahresabschluss-wien', shortName: 'Jahresabschluss', homeCardTextKey: 'annual-accounts', navLabel: 'Jahresabschluss in Wien', footerLabel: 'Jahresabschluss Wien', bookingLabel: 'Jahresabschluss' },
    hr: { route: '/hr/godisnji-obracun-bec', shortName: 'Jahresabschluss', homeCardTextKey: 'annual-accounts', navLabel: 'Godišnji financijski izvještaji u Beču', footerLabel: 'Godišnji financijski izvještaji Beč', bookingLabel: 'Godišnji financijski izvještaji (Jahresabschluss)' },
    relatedServiceIds: ['bookkeeping', 'business-consulting', 'payroll', 'employee-tax'],
    bookingOrder: 5,
    published: true,
    schemaService: true,
    scopeConfirmed: true,
  },
  {
    id: 'company-formation',
    icon: 'shield',
    de: { route: '/unternehmensgruendung-wien', shortName: 'Unternehmensgründung', homeCardTextKey: 'company-formation', navLabel: 'Unternehmensgründung in Wien', footerLabel: 'Unternehmensgründung Wien', bookingLabel: null },
    hr: { route: '/hr/osnivanje-tvrtke-bec', shortName: 'Osnivanje tvrtke', homeCardTextKey: 'company-formation', navLabel: 'Osnivanje poduzeća u Beču', footerLabel: 'Osnivanje tvrtke Beč', bookingLabel: null },
    relatedServiceIds: ['bookkeeping', 'business-consulting', 'payroll'],
    bookingOrder: null,
    published: true,
    schemaService: true,
    scopeConfirmed: true,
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

export function createServiceSchemaNode(page, serviceSchemaMap, {
  serviceId,
  providerId,
  canonicalUrl,
  webpageId,
}) {
  const serviceConfig = page.kind === 'service' ? serviceSchemaMap[page.path] : null;
  if (!serviceConfig) return null;
  if (!canonicalUrl || !webpageId) throw new Error(`Missing canonical WebPage identity for Service node ${page.path}`);

  return {
    '@type': 'Service',
    '@id': serviceId,
    url: canonicalUrl,
    name: serviceConfig.name,
    serviceType: serviceConfig.name,
    description: page.intro,
    mainEntityOfPage: { '@id': webpageId },
    provider: { '@id': providerId },
  };
}
