import deHome from '../content/de/home.js';
import hrHome from '../content/hr/home.js';
import { legalPages as deLegalPages, seoPages as deSeoPages } from '../content/de/services-and-legal.js';
import { legalPages as hrLegalPages } from '../content/hr/legal.js';
import { seoPages as hrSeoPages } from '../content/hr/services.js';
import { filterTodoClientContent } from './content.js';
import { filterPublishedServices, services } from './services.js';

const publishedServices = filterPublishedServices(services);
const servicesById = Object.fromEntries(services.map((service) => [service.id, service]));
const deServiceContentById = Object.fromEntries(deSeoPages.map((page) => [page.serviceId, page]));
const hrServiceContentById = Object.fromEntries(hrSeoPages.map((page) => [page.serviceId, page]));

function withPublishedHomeServices(home, language) {
  const serviceCards = publishedServices.flatMap((service) => {
    const cardKey = service[language].homeCardTextKey;
    if (!cardKey) return [];
    const card = home.services.find((entry) => entry.id === cardKey);
    if (!card) throw new Error(`Missing ${language} home card content for service ${service.id}`);
    const title = language === 'de' && service.id === 'company-formation'
      ? 'Unternehmens\u00adgründung'
      : language === 'de' && service.id === 'business-consulting'
        ? 'Unternehmens\u00adberatung'
        : language === 'de' && service.id === 'employee-tax'
          ? 'Arbeitnehmer\u00adveranlagung'
          : service[language].shortName;
    return [{ ...card, title, icon: service.icon, path: service[language].route }];
  });
  const bookingServices = publishedServices
    .filter((service) => service[language].bookingLabel)
    .sort((left, right) => left.bookingOrder - right.bookingOrder)
    .map((service) => service[language].bookingLabel);

  return {
    ...home,
    services: serviceCards,
    booking: {
      ...home.booking,
      services: [home.booking.generalServiceLabel, ...bookingServices],
    },
  };
}

function buildServicePage(service, language) {
  const contentById = language === 'de' ? deServiceContentById : hrServiceContentById;
  const content = contentById[service.id];
  if (!content) throw new Error(`Missing ${language} service content for ${service.id}`);

  const related = service.relatedServiceIds.flatMap((serviceId) => {
    const relatedService = servicesById[serviceId];
    return relatedService?.published ? [relatedService[language].route] : [];
  });

  return {
    ...content,
    path: service[language].route,
    language,
    kind: 'service',
    related,
    relatedLinkLabel: service[language].navLabel,
    navLabel: service[language].navLabel,
    footerLabel: service[language].footerLabel,
    serviceId: service.id,
  };
}

const deHomeContent = withPublishedHomeServices(deHome, 'de');
const hrHomeContent = withPublishedHomeServices(hrHome, 'hr');
const servicePages = publishedServices.flatMap((service) => [
  buildServicePage(service, 'de'),
  buildServicePage(service, 'hr'),
]);

const sourcePages = [
  { ...deHomeContent, title: deHomeContent.pageTitle, path: '/', kind: 'home' },
  { ...hrHomeContent, title: hrHomeContent.pageTitle, path: '/hr/', kind: 'home' },
  ...servicePages,
  ...deLegalPages.map((page) => ({ ...page, language: 'de', kind: 'legal' })),
  ...hrLegalPages.map((page) => ({ ...page, language: 'hr', kind: 'legal' })),
].map(filterTodoClientContent).map((page) => {
  if (page.kind !== 'service' || !Array.isArray(page.faq) || page.faq.length >= 2) return page;
  const { faq, ...pageWithoutFaq } = page;
  return pageWithoutFaq;
});

const sourcePagesByPath = Object.fromEntries(sourcePages.map((page) => [page.path, page]));

export const routePairDefinitions = [
  { de: '/', hr: '/hr/' },
  ...publishedServices.map((service) => ({ de: service.de.route, hr: service.hr.route })),
  { de: '/impressum', hr: '/hr/impressum' },
  { de: '/datenschutzerklaerung', hr: '/hr/pravila-privatnosti' },
];

function resolvePage(path) {
  const page = sourcePagesByPath[path];
  if (!page) throw new Error(`Route configuration references missing page content: ${path}`);
  return page;
}

export const routePairs = routePairDefinitions.map((pair) => ({
  de: resolvePage(pair.de),
  hr: resolvePage(pair.hr),
}));

export const allPages = routePairs.flatMap((pair) => [
  { ...pair.de, alternatePaths: { de: pair.de.path, hr: pair.hr.path }, counterpartPath: pair.hr.path },
  { ...pair.hr, alternatePaths: { de: pair.de.path, hr: pair.hr.path }, counterpartPath: pair.de.path },
]);

export const pagesByPath = Object.fromEntries(allPages.map((page) => [page.path, page]));

export const homeContentByLanguage = {
  de: sourcePagesByPath['/'],
  hr: sourcePagesByPath['/hr/'],
};

export const servicePagesByLanguage = {
  de: allPages.filter((page) => page.language === 'de' && page.kind === 'service'),
  hr: allPages.filter((page) => page.language === 'hr' && page.kind === 'service'),
};

export function getPageByPath(path) {
  return pagesByPath[path] ?? null;
}
