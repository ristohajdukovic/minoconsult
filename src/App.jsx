import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  getPageByPath,
  homeContentByLanguage,
  servicePagesByLanguage,
} from './config/routes.js';
import {
  absoluteRouteUrl,
  absoluteUrl,
  CONSULTATION_LANGUAGE_LABELS,
  CONTACT_EMAIL,
  formatMeetingHours,
  MAP_EXTERNAL_URL,
  MOBILE_PHONE,
  MOBILE_PHONE_HREF,
  OFFICE_ADDRESS,
  OFFICE_PHONE,
  OFFICE_PHONE_HREF,
  WHATSAPP_URL,
  SOCIAL_IMAGE_PATH,
  SITE_NAME,
  SITE_BASE_URL,
  robotsDirective,
} from './config/site.js';
import {
  getApprovedAdviserBiography,
  getApprovedImage,
  getApprovedProfessionalRegistration,
} from './config/customerContent.js';
import { verifiedBusinessFacts } from './config/verifiedBusinessFacts.js';
import Icon from './components/Icon.jsx';
import MinoLogo from './components/MinoLogo.jsx';
import Reviews from './components/Reviews.jsx';
import { HERO_IMAGE, heroImageSrcSet } from './config/heroImage.js';
import { getPublishedReviews, reviewRatingText } from './config/reviews.js';
import { FOCUSABLE_SELECTOR, lockBodyScroll } from './accessibility/dialog.js';
import ConsentControlledMap from './privacy/ConsentControlledMap.jsx';

const PrivacySettingsDialog = lazy(() => import('./privacy/PrivacySettingsDialog.jsx'));
const BookingModal = lazy(() => import('./components/BookingModal.jsx'));

function createIcon(name) {
  return function IconAdapter(props) {
    return <Icon name={name} {...props} />;
  };
}

const ArrowRight = createIcon('arrow-right');
const ArrowUpRight = createIcon('arrow-up-right');
const Plus = createIcon('plus');
const X = createIcon('x');

function WhatsAppLink({ label }) {
  return (
    <a className="whatsapp-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M20.2 11.8a8.2 8.2 0 0 1-12.1 7.1L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.3Z" />
        <path d="M8.2 8.2c.4-.7.8-.6 1.1-.6.2 0 .4 0 .5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.8 1.1 1.4 1.9 1.9.3.2.5.2.7 0l.7-.8c.2-.2.4-.3.7-.2l1.6.8c.3.1.4.3.4.5 0 .4-.2 1-.7 1.4-.5.5-1.3.7-2.1.5-1-.2-2.2-.7-3.6-2-1.4-1.2-2.1-2.5-2.4-3.5-.3-.8-.1-1.7.3-2.1Z" />
      </svg>
      {label}
    </a>
  );
}

const languages = [
  { code: 'de', label: 'DE' },
  { code: 'hr', label: 'HR' },
];

const ROBOTS_DIRECTIVE = robotsDirective(__MINO_PROJECT_PREVIEW__);
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

function getRouteHref(path) {
  if (path === '/') return `${basePath}/` || '/';
  return `${basePath}${path.replace(/\/+$/, '')}/`;
}

function BookingLink({ onBook, trigger, className, children, onActivate }) {
  return (
    <a
      className={className}
      href="#contact"
      data-booking-trigger={trigger}
      onClick={(event) => {
        event.preventDefault();
        onActivate?.(event);
        onBook(event);
      }}
    >
      {children}
    </a>
  );
}

function normalizeRoutePath(pathname) {
  let path = pathname || '/';

  if (basePath && path === basePath) return '/';
  if (basePath && path.startsWith(`${basePath}/`)) {
    path = path.slice(basePath.length);
  }

  if (path === '/hr' || path === '/hr/') return '/hr/';
  path = path.replace(/\/+$/, '') || '/';
  return path;
}

function getCanonicalUrl(path) {
  return absoluteRouteUrl(SITE_BASE_URL, path);
}

function setMetaContent(selector, contentValue) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('meta');
    const nameMatch = selector.match(/meta\[name="([^"]+)"\]/);
    const propertyMatch = selector.match(/meta\[property="([^"]+)"\]/);
    if (nameMatch) element.setAttribute('name', nameMatch[1]);
    if (propertyMatch) element.setAttribute('property', propertyMatch[1]);
    document.head.appendChild(element);
  }

  element.setAttribute('content', contentValue);
}

function removeMeta(selector) {
  document.head.querySelector(selector)?.remove();
}

function setCanonicalHref(url) {
  let element = document.head.querySelector('link[rel="canonical"]');

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }

  element.setAttribute('href', url);
}

function setAlternateHref(hreflang, url) {
  let element = document.head.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'alternate');
    element.setAttribute('hreflang', hreflang);
    document.head.appendChild(element);
  }

  element.setAttribute('href', url);
}

function useCurrentRoutePath(initialPath) {
  // The guard keeps render free of browser APIs when this runs outside a browser.
  const [routePath, setRoutePath] = useState(() => {
    if (initialPath) return normalizeRoutePath(initialPath);
    return typeof window === 'undefined' ? '/' : normalizeRoutePath(window.location.pathname);
  });

  useEffect(() => {
    const updateRoute = () => setRoutePath(normalizeRoutePath(window.location.pathname));
    window.addEventListener('popstate', updateRoute);

    return () => window.removeEventListener('popstate', updateRoute);
  }, []);

  return routePath;
}

function resolveNavHref(href, routePath, language) {
  if (!href.startsWith('#')) return href;
  const homePath = language === 'hr' ? '/hr/' : '/';
  if (routePath === homePath || href === '#contact' || href === '#top') return href;
  return `${getRouteHref(homePath)}${href}`;
}


// Renders nothing without an approved image: no empty frames.
function ImageSlot({ src, alt, width, height, className = '', ...imgProps }) {
  if (!src) return null;

  return (
    <img
      className={`image-slot ${className}`}
      src={src}
      alt={alt}
      width={width}
      height={height}
      {...imgProps}
    />
  );
}

const germanTerms = /(Finanzamt|FinanzOnline|Arbeitnehmerveranlagung|Kleinunternehmer|Liebhaberei|WEG)/g;

function LocalizedText({ text, language }) {
  if (language !== 'hr' || !germanTerms.test(text)) {
    germanTerms.lastIndex = 0;
    return text;
  }

  germanTerms.lastIndex = 0;
  return text.split(germanTerms).map((part, index) =>
    index % 2 === 1 ? <span lang="de" key={`${part}-${index}`}>{part}</span> : part,
  );
}

function useHeaderFocusHandoff(stickyVisible) {
  const lastHeaderFocus = useRef(null);
  const previousStickyVisible = useRef(stickyVisible);

  useEffect(() => {
    const rememberHeaderFocus = (event) => {
      if (!(event.target instanceof HTMLElement)) return;
      const header = event.target.closest('.site-header, .delayed-sticky-header');
      if (!header) return;

      lastHeaderFocus.current = {
        element: event.target,
        headerKind: header.classList.contains('delayed-sticky-header') ? 'sticky' : 'primary',
        wasInMobileMenu: Boolean(event.target.closest('.mobile-menu-panel')),
      };
    };

    document.addEventListener('focusin', rememberHeaderFocus);
    return () => document.removeEventListener('focusin', rememberHeaderFocus);
  }, []);

  useLayoutEffect(() => {
    if (previousStickyVisible.current === stickyVisible) return;
    previousStickyVisible.current = stickyVisible;

    const previous = lastHeaderFocus.current;
    const sourceKind = stickyVisible ? 'primary' : 'sticky';
    if (!previous || previous.headerKind !== sourceKind) return;

    const sourceHeader = previous.element.closest('.site-header, .delayed-sticky-header');
    const activeElement = document.activeElement;
    if (activeElement !== previous.element && activeElement !== document.body && !sourceHeader?.contains(activeElement)) return;

    const targetHeader = document.querySelector(stickyVisible ? '.delayed-sticky-header' : '.site-header');
    if (!targetHeader) return;

    let target;
    if (previous.wasInMobileMenu || previous.element.matches('.hamburger-button')) {
      target = targetHeader.querySelector('.hamburger-button');
    } else if (previous.element.matches('.language-switcher a')) {
      target = targetHeader.querySelector(`.language-switcher a[lang="${previous.element.lang}"]`);
    } else if (previous.element.matches('.brand-logo')) {
      target = targetHeader.querySelector('.brand-logo');
    } else if (previous.element.matches('[data-booking-trigger]')) {
      target = targetHeader.querySelector('[data-booking-trigger]');
    } else if (previous.element.matches('a[href]')) {
      const href = previous.element.getAttribute('href');
      target = Array.from(targetHeader.querySelectorAll('a[href]')).find((link) => link.getAttribute('href') === href);
    }

    target?.focus({ preventScroll: true });
  }, [stickyVisible]);
}

function useDelayedStickyHeader() {
  const [heroCtaScrolledOut, setHeroCtaScrolledOut] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('#top');
    const heroCta = document.querySelector('[data-hero-cta]');

    if (!hero || !heroCta) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroCtaScrolledOut(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 },
    );

    observer.observe(heroCta);

    let frameId = 0;

    const updateScrollThreshold = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        const heroBottom = hero.offsetTop + hero.offsetHeight;
        setScrolledPastHero(window.scrollY >= heroBottom + 200);
      });
    };

    updateScrollThreshold();
    window.addEventListener('scroll', updateScrollThreshold, { passive: true });
    window.addEventListener('resize', updateScrollThreshold);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateScrollThreshold);
      window.removeEventListener('resize', updateScrollThreshold);
    };
  }, []);

  return heroCtaScrolledOut && scrolledPastHero;
}

function useMobileMenu(isEnabled) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  const closeMenu = (restoreFocus = true) => {
    setIsOpen(false);
    if (restoreFocus) window.requestAnimationFrame(() => buttonRef.current?.focus());
  };

  useEffect(() => {
    if (!isEnabled && isOpen) setIsOpen(false);
  }, [isEnabled, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const unlockBodyScroll = lockBodyScroll();
    const firstFocusable = menuRef.current?.querySelector(FOCUSABLE_SELECTOR);
    window.requestAnimationFrame(() => firstFocusable?.focus());

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      unlockBodyScroll();
    };
  }, [isOpen]);

  return { isOpen, setIsOpen, closeMenu, buttonRef, menuRef };
}

function LanguageSwitcher({ page, label }) {
  return (
    <div className="language-switcher" aria-label={label}>
      {languages.map((item) => (
        <a
          key={item.code}
          className={page.language === item.code ? 'is-active' : ''}
          href={getRouteHref(page.alternatePaths[item.code])}
          hrefLang={item.code === 'de' ? 'de-AT' : 'hr'}
          lang={item.code}
          aria-current={page.language === item.code ? 'page' : undefined}
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}

function BrandLogo({ routePath, language, onClick }) {
  const homePath = language === 'hr' ? '/hr/' : '/';
  return (
    <a
      href={routePath === homePath ? '#top' : getRouteHref(homePath)}
      className="brand-logo"
      onClick={onClick}
      aria-label={verifiedBusinessFacts.companyName}
      aria-current={routePath === homePath ? 'page' : undefined}
    >
      <MinoLogo decorative />
    </a>
  );
}

function DesktopServicesMenu({ t, page }) {
  const servicePages = servicePagesByLanguage[page.language];

  return (
    <details className={`desktop-service-menu ${page.kind === 'service' ? 'has-current-service' : ''}`}>
      <summary className="nav-link">
        {t.meta.serviceMenuLabel}
        <Icon name="chevrons-down" size={14} aria-hidden="true" />
      </summary>
      <div className="desktop-service-menu-panel">
        {servicePages.map((service) => (
          <a
            key={service.path}
            className="nav-link"
            href={getRouteHref(service.path)}
            aria-current={page.path === service.path ? 'page' : undefined}
          >
            {service.navLabel}
          </a>
        ))}
      </div>
    </details>
  );
}

function MobileServiceLinks({ page, onNavigate }) {
  return (
    <ul className="mobile-service-links">
      {servicePagesByLanguage[page.language].map((service) => (
        <li key={service.path}>
          <a
            className="nav-link py-2"
            href={getRouteHref(service.path)}
            aria-current={page.path === service.path ? 'page' : undefined}
            onClick={onNavigate}
          >
            {service.navLabel}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Header({ t, page, onBook, routePath, isInert = false }) {
  const { isOpen, setIsOpen, closeMenu, buttonRef, menuRef } = useMobileMenu(!isInert);
  const mobileMenuId = 'primary-mobile-menu';

  return (
    <header
      className="site-header relative z-50 border-b border-forest/50 bg-white"
      aria-hidden={isInert || undefined}
      inert={isInert ? true : undefined}
    >
      <nav className="section-shell header-navigation flex items-center justify-between" aria-label={t.meta.primaryNavigationLabel}>
        <BrandLogo routePath={routePath} language={page.language} onClick={() => closeMenu(false)} />

        <div className="desktop-nav hidden items-center lg:flex">
          {t.nav.map((item) => (
            <a key={item.href} className="nav-link" href={resolveNavHref(item.href, routePath, page.language)}>
              {item.label}
            </a>
          ))}
          <DesktopServicesMenu key="services-menu" t={t} page={page} />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher page={page} label={t.meta.languageLabel} />
          <div className="hidden sm:block">
            <BookingLink className="button-primary" onBook={onBook} trigger="header">
              {t.cta.book}
            </BookingLink>
          </div>
          <BookingLink className="button-primary mobile-cta-pill sm:hidden" onBook={onBook} trigger="header-mobile">
            {t.cta.mobileBook}
          </BookingLink>
          <button
            ref={buttonRef}
            className="hamburger-button lg:hidden"
            type="button"
            aria-label={t.meta.menuLabel}
            aria-expanded={isOpen}
            aria-controls={mobileMenuId}
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <span className="grid gap-1" aria-hidden="true">
                <span className="h-px w-4 bg-forest" />
                <span className="h-px w-4 bg-forest" />
                <span className="h-px w-4 bg-forest" />
              </span>
            )}
          </button>
        </div>
      </nav>

      {isOpen && (
        <nav
          ref={menuRef}
          id={mobileMenuId}
          className="mobile-menu-panel border-t border-forest/50 bg-white lg:hidden"
          aria-label={t.meta.mobileNavigationLabel}
        >
          <div className="section-shell grid gap-3 py-5">
            {t.nav.map((item) => (
              <a key={item.href} className="nav-link py-2" href={resolveNavHref(item.href, routePath, page.language)} onClick={() => closeMenu(false)}>
                {item.label}
              </a>
            ))}
            <MobileServiceLinks page={page} onNavigate={() => closeMenu(false)} />
            <BookingLink
              className="button-primary mt-2"
              onBook={onBook}
              trigger="header-menu"
              onActivate={() => closeMenu(false)}
            >
              {t.cta.book}
            </BookingLink>
          </div>
        </nav>
      )}
    </header>
  );
}

function DelayedStickyHeader({ t, page, onBook, isVisible, routePath }) {
  const { isOpen, setIsOpen, closeMenu, buttonRef, menuRef } = useMobileMenu(isVisible);
  const mobileMenuId = 'sticky-mobile-menu';

  return (
    <header
      className={`delayed-sticky-header ${isVisible ? 'is-visible' : ''}`}
      aria-hidden={!isVisible}
      inert={!isVisible ? true : undefined}
    >
      <nav className="section-shell header-navigation flex items-center justify-between" aria-label={t.meta.stickyNavigationLabel}>
        <BrandLogo routePath={routePath} language={page.language} onClick={() => closeMenu(false)} />

        <div className="desktop-nav hidden items-center lg:flex">
          {t.nav.map((item) => (
            <a key={item.href} className="nav-link" href={resolveNavHref(item.href, routePath, page.language)}>
              {item.label}
            </a>
          ))}
          <DesktopServicesMenu key="services-menu" t={t} page={page} />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher page={page} label={t.meta.languageLabel} />
          <div className="hidden sm:block">
            <BookingLink className="button-primary" onBook={onBook} trigger="sticky-header">
              {t.cta.book}
            </BookingLink>
          </div>
          <BookingLink className="button-primary mobile-cta-pill sm:hidden" onBook={onBook} trigger="sticky-header-mobile">
            {t.cta.mobileBook}
          </BookingLink>
          <button
            ref={buttonRef}
            className="hamburger-button lg:hidden"
            type="button"
            aria-label={t.meta.menuLabel}
            aria-expanded={isOpen}
            aria-controls={mobileMenuId}
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <span className="grid gap-1" aria-hidden="true">
                <span className="h-px w-4 bg-forest" />
                <span className="h-px w-4 bg-forest" />
                <span className="h-px w-4 bg-forest" />
              </span>
            )}
          </button>
        </div>
      </nav>

      {isVisible && isOpen && (
        <nav
          ref={menuRef}
          id={mobileMenuId}
          className="mobile-menu-panel border-t border-forest/50 bg-white lg:hidden"
          aria-label={t.meta.mobileNavigationLabel}
        >
          <div className="section-shell grid gap-3 py-5">
            {t.nav.map((item) => (
              <a key={item.href} className="nav-link py-2" href={resolveNavHref(item.href, routePath, page.language)} onClick={() => closeMenu(false)}>
                {item.label}
              </a>
            ))}
            <MobileServiceLinks page={page} onNavigate={() => closeMenu(false)} />
            <BookingLink
              className="button-primary mt-2"
              onBook={onBook}
              trigger="sticky-header-menu"
              onActivate={() => closeMenu(false)}
            >
              {t.cta.book}
            </BookingLink>
          </div>
        </nav>
      )}
    </header>
  );
}

function getPhoneHref(phoneNumber) {
  return `tel:${phoneNumber.replace(/[^\d+]/g, '')}`;
}

// Field labels from the localized contact cards; the values themselves are
// always read from src/config/site.js.
function getContactLabels(t) {
  return Object.fromEntries(t.contact.cards.map((item) => [item.icon, item.label]));
}

function getConsultationLanguagesText(language) {
  return verifiedBusinessFacts.consultationLanguages?.length ? CONSULTATION_LANGUAGE_LABELS[language] ?? null : null;
}

function getLegalHrefs(language) {
  return language === 'hr'
    ? { imprint: getRouteHref('/hr/impressum'), privacy: getRouteHref('/hr/pravila-privatnosti') }
    : { imprint: getRouteHref('/impressum'), privacy: getRouteHref('/datenschutzerklaerung') };
}

function renderLegalItem(item, language, newWindowText) {
  const emailMatch = item.match(/office@mino\.co\.at/);
  const officePhoneMatch = item.match(/\+43\s1\s90\s680\s200/);
  const mobilePhoneMatch = item.match(/\+43\s660\s21\s99\s444/);
  const kswMatch = item.match(/www\.ksw\.or\.at/);
  const odrMatch = item.match(/https:\/\/ec\.europa\.eu\/consumers\/odr/);
  const websiteMatch = item.match(/www\.mino\.co\.at/);
  const risMatch = item.match(/https:\/\/(?:www\.)?ris\.bka\.gv\.at(?:\/[^\s]*)?/i);

  if (emailMatch) {
    const [before, after] = item.split(emailMatch[0]);
    return (
      <>
        {before}
        <a href={`mailto:${emailMatch[0]}`}>{emailMatch[0]}</a>
        {after}
      </>
    );
  }

  if (officePhoneMatch || mobilePhoneMatch) {
    const phone = officePhoneMatch?.[0] ?? mobilePhoneMatch[0];
    const [before, after] = item.split(phone);
    return (
      <>
        {before}
        <a href={getPhoneHref(phone)}>{phone}</a>
        {after}
      </>
    );
  }

  if (kswMatch || odrMatch || websiteMatch || risMatch) {
    const matchedLink = kswMatch?.[0] ?? odrMatch?.[0] ?? websiteMatch?.[0] ?? risMatch[0];
    const href = matchedLink.startsWith('http') ? matchedLink : `https://${matchedLink}`;
    const [before, after] = item.split(matchedLink);
    const opensNewWindow = Boolean(kswMatch || odrMatch || risMatch);

    return (
      <>
        <LocalizedText text={before} language={language} />
        <a
          href={href}
          target={opensNewWindow ? '_blank' : undefined}
          rel={opensNewWindow ? 'noopener noreferrer' : undefined}
          aria-label={opensNewWindow ? `${matchedLink} (${newWindowText})` : undefined}
        >
          {matchedLink}
        </a>
        <LocalizedText text={after} language={language} />
      </>
    );
  }

  return <LocalizedText text={item} language={language} />;
}

function HeroVisual({ t }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  if (imageUnavailable) return null;
  const assetBase = import.meta.env.BASE_URL;

  return (
    <picture className="hero-visual">
      <source type="image/webp" srcSet={heroImageSrcSet(assetBase, 'webp')} sizes={HERO_IMAGE.sizes} />
      <img
        className="hero-visual-slot"
        src={`${assetBase}${HERO_IMAGE.src.replace(/^\//, '')}`}
        srcSet={heroImageSrcSet(assetBase, 'jpg')}
        alt={HERO_IMAGE.alt[t.language]}
        width={HERO_IMAGE.width}
        height={HERO_IMAGE.height}
        fetchPriority="high"
        sizes={HERO_IMAGE.sizes}
        onError={() => setImageUnavailable(true)}
      />
    </picture>
  );
}

export function HeroTrust({ t, reviewData }) {
  const publishedReviews = getPublishedReviews(reviewData);
  const items = [
    ...(publishedReviews ? [{ icon: 'star', text: reviewRatingText(publishedReviews, t.reviews) }] : []),
    { icon: 'briefcase', text: `${verifiedBusinessFacts.principalName}, ${verifiedBusinessFacts.professionalTitle}` },
    { icon: 'check', text: t.hero.languages },
    { icon: 'map', text: OFFICE_ADDRESS },
  ].slice(0, 3);
  return <ul className="hero-trust">{items.map((item) => <li key={item.icon}><Icon name={item.icon} size={20} strokeWidth={1.5} aria-hidden="true" /><span><LocalizedText text={item.text} language={t.language} /></span></li>)}</ul>;
}

function HeroContactCard({ t }) {
  const labels = getContactLabels(t);
  const languagesText = getConsultationLanguagesText(t.language);

  return (
    <aside className="hero-contact-card" aria-label={t.nav[2].label}>
      <dl>
        <div>
          <dt>{labels.phone}</dt>
          <dd><a href={OFFICE_PHONE_HREF}>{OFFICE_PHONE}</a></dd>
        </div>
        <div>
          <dt>{labels.mail}</dt>
          <dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dd>
        </div>
        <div>
          <dt>{labels.map}</dt>
          <dd>{OFFICE_ADDRESS}</dd>
        </div>
        <div>
          <dt>{t.contact.hoursLabel}</dt>
          <dd>{formatMeetingHours(t.language)}</dd>
        </div>
        {languagesText && (
          <div>
            <dt>{t.contact.languagesLabel}</dt>
            <dd>{languagesText}</dd>
          </div>
        )}
      </dl>
    </aside>
  );
}

function Hero({ t, onBook }) {
  return (
    <section id="top" className="hero-section home-hero">
      <div className="section-shell hero-layout">
        <div className="hero-copy">
          <h1>{t.hero.title}</h1>
          <p className="hero-lead"><LocalizedText text={t.hero.body} language={t.language} /></p>

          <div className="hero-actions" data-hero-cta>
            <BookingLink className="button-primary w-full sm:w-auto" onBook={onBook} trigger="home-hero">
              {t.cta.book}
            </BookingLink>
            <a
              className="button-secondary w-full sm:w-auto"
              href={OFFICE_PHONE_HREF}
              aria-label={`${t.cta.callAria}: ${OFFICE_PHONE}`}
            >
              {t.cta.call}
            </a>
          </div>
          <p className="hero-schedule">{formatMeetingHours(t.language)}</p>
          {t.hero.note && <p className="hero-note">{t.hero.note}</p>}
          <HeroTrust t={t} />
        </div>
        <HeroVisual t={t} />
      </div>
    </section>
  );
}

function Services({ t, language }) {
  return (
    <section id="services" className="services-section section-surface-soft">
      <div className="section-shell services-shell">
        <div className="services-intro">
          <h2>{t.servicesIntro.title}</h2>
        </div>

        <div className={`service-list ${t.services.length % 3 === 2 ? 'service-list--center-pair' : ''}`}>
          {t.services.map((service) => {
            const headingId = `service-${service.id}-heading`;
            return (
              <article
                key={service.id}
                className="service-row"
              >
                <Icon name={service.icon} size={24} strokeWidth={1.5} aria-hidden="true" />
                <h3 id={headingId}><a href={getRouteHref(service.path)}>{service.title}</a></h3>
                <p><LocalizedText text={service.body} language={language} /></p>
                <span className="service-row-cta" aria-hidden="true">
                  {t.cta.learnMore}
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About({ t }) {
  const adviserBiography = getApprovedAdviserBiography(t.language) ?? t.about.summary;
  const professionalRegistration = getApprovedProfessionalRegistration(t.language);
  const approvedPortrait = getApprovedImage('adviserPortrait', t.language);
  const [portraitUnavailable, setPortraitUnavailable] = useState(false);
  const hasPortrait = Boolean(approvedPortrait && !portraitUnavailable);

  useEffect(() => setPortraitUnavailable(false), [approvedPortrait?.path]);

  return (
    <section id="about" className="about-section">
      <div className={`section-shell about-layout ${hasPortrait ? 'about-layout--with-portrait' : ''}`}>
        {hasPortrait && (
          <ImageSlot
            className="adviser-visual"
            src={`${import.meta.env.BASE_URL}${approvedPortrait.path.replace(/^\//, '')}`}
            alt={approvedPortrait.alt}
            width={approvedPortrait.width}
            height={approvedPortrait.height}
            loading="lazy"
            decoding="async"
            sizes="(min-width: 1024px) 36vw, 100vw"
            onError={() => setPortraitUnavailable(true)}
          />
        )}

        <div className="about-copy">
          <div className="about-heading">
            <h2>{t.about.principalName}</h2>
            <p className="principal-role">{t.about.principalRole}</p>
          </div>
          <div className="about-body">
            <p className="about-summary"><LocalizedText text={adviserBiography} language={t.language} /></p>
            <a className="about-legal-link" href={getLegalHrefs(t.language).imprint}>
              {t.about.legalLinkLabel}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            {professionalRegistration && (
              <a className="about-legal-link" href={professionalRegistration.url} target="_blank" rel="noopener noreferrer">
                {professionalRegistration.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqAccordion({ items, language, idPrefix = 'faq' }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details key={item.question} className="faq-item" name="faq">
          <summary className="faq-trigger">
            <h3 className="faq-question"><LocalizedText text={item.question} language={language} /></h3>
            <span className="faq-icon" aria-hidden="true">
              <Plus size={18} />
            </span>
          </summary>
          <div id={`${idPrefix}-panel-${index}`} className="faq-panel">
              <div className="faq-panel-inner">
                <p><LocalizedText text={item.answer} language={language} /></p>
              </div>
          </div>
        </details>
      ))}
    </div>
  );
}

function FaqSection({ t }) {
  return (
    <section id="faq" className="section-spacious">
      <div className="section-shell faq-layout">
        <div className="faq-intro">
          <h2>{t.faq.title}</h2>
          <p className="mt-5 text-forest/70">{t.faq.body}</p>
        </div>

        <FaqAccordion items={t.faq.items} language={t.language} idPrefix="home-faq" />
      </div>
    </section>
  );
}

function SeoCheckBlock({ title, items, language }) {
  return (
    <article className="seo-info-block">
      <h2 className="seo-info-heading">{title}</h2>
      <ul className="seo-check-list">
        {items.map((item) => (
          <li key={item}><LocalizedText text={item} language={language} /></li>
        ))}
      </ul>
    </article>
  );
}

function SeoLandingPage({ page, onBook }) {
  const relatedPages = page.related.map((path) => getPageByPath(path)).filter(Boolean);
  const ui = homeContentByLanguage[page.language].servicePageUi;
  const homePath = page.language === 'hr' ? '/hr/' : '/';

  return (
    <>
      <section id="top" className="seo-hero-section">
        <div className="section-shell hero-layout">
          <div className="hero-copy">
            <h1>{page.h1}</h1>
            <p className="hero-lead"><LocalizedText text={page.intro} language={page.language} /></p>
            <div className="hero-actions" data-hero-cta>
              <BookingLink className="button-primary w-full sm:w-auto" onBook={onBook} trigger="service-hero">
                {ui.book}
                <ArrowRight size={16} aria-hidden="true" />
              </BookingLink>
              <a className="button-secondary w-full sm:w-auto" href="#contact">
                {ui.contact}
              </a>
            </div>
          </div>
          <div className="hero-aside">
            <HeroContactCard t={homeContentByLanguage[page.language]} />
          </div>
        </div>
      </section>

      <section className="section-spacious section-spacious--flush">
        <div className="section-shell seo-two-column">
          <SeoCheckBlock title={page.whoForTitle} items={page.whoFor} language={page.language} />
          <SeoCheckBlock title={page.includedTitle} items={page.included} language={page.language} />
        </div>
      </section>

      {(page.clientProvides?.length || page.limitations?.length) && (
        <section className="section-spacious section-spacious--flush">
          <div className="section-shell seo-two-column">
            {page.clientProvides?.length > 0 && (
              <SeoCheckBlock title={page.clientProvidesTitle ?? ui.provides} items={page.clientProvides} language={page.language} />
            )}
            {page.limitations?.length > 0 && (
              <SeoCheckBlock title={page.limitationsTitle ?? ui.limits} items={page.limitations} language={page.language} />
            )}
          </div>
        </section>
      )}

      <section className="section-spacious section-surface-soft">
        <div className="section-shell seo-process-layout">
          <div className="seo-process-intro">
            <h2>{page.processTitle}</h2>
          </div>

          <ol className="seo-process-list">
            {page.process.map((step, index) => (
              <li key={step.title} className="seo-process-item">
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p><LocalizedText text={step.body} language={page.language} /></p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-spacious">
        <div className="section-shell">
          {page.faq?.length >= 2 && (
            <div className="faq-layout">
              <div className="faq-intro">
                <h2>{ui.faq}</h2>
              </div>

              <FaqAccordion items={page.faq} language={page.language} idPrefix={`seo-${page.path.slice(1).replaceAll('/', '-')}`} />
            </div>
          )}

          <nav className="seo-related-links" aria-label={ui.relatedLabel}>
            <h3 className="seo-related-heading">{ui.related}</h3>
            <div className="seo-related-grid">
              <a className="seo-related-link" href={getRouteHref(homePath)}>
                {ui.home}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              {relatedPages.map((relatedPage) => (
                <a key={relatedPage.path} className="seo-related-link" href={getRouteHref(relatedPage.path)}>
                  {relatedPage.navLabel}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </nav>
        </div>
      </section>
    </>
  );
}

function LegalPage({ page, onPrivacySettings }) {
  const isPrivacyPage = page.path.endsWith('datenschutzerklaerung') || page.path.endsWith('pravila-privatnosti');
  const privacyContent = homeContentByLanguage[page.language].privacySettings;
  return (
    <section id="top" className="section-spacious">
      <div className="section-shell legal-page">
        <div className="max-w-3xl">
          <h1>{page.h1}</h1>
          <p className="mt-5 text-forest/70"><LocalizedText text={page.intro} language={page.language} /></p>
          {isPrivacyPage && (
            <button className="button-secondary legal-privacy-settings-button" type="button" onClick={onPrivacySettings}>
              {privacyContent.button}
            </button>
          )}
        </div>

        {isPrivacyPage && (
          <nav className="privacy-table-of-contents" aria-label={page.tableOfContentsLabel}>
            <h2>{page.tableOfContentsTitle}</h2>
            <ol>
              {page.sections.map((section, index) => (
                <li key={section.title}><a href={`#privacy-section-${index + 1}`}>{section.title}</a></li>
              ))}
            </ol>
          </nav>
        )}

        <div className="legal-section-grid">
          {page.sections.map((section, index) => {
            const sectionId = isPrivacyPage
              ? `privacy-section-${index + 1}`
              : `legal-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

            return (
              <section className="legal-section" key={section.title} aria-labelledby={sectionId}>
                <h2 id={sectionId}>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{renderLegalItem(paragraph, page.language, homeContentByLanguage[page.language].meta.newWindow)}</p>
                ))}
                {section.items && (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>{renderLegalItem(item, page.language, homeContentByLanguage[page.language].meta.newWindow)}</li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactCta({ t, title, body, bookingTrigger, onBook }) {
  return (
    <section id="contact" className="contact-cta section-spacious" aria-labelledby="contact-cta-title">
      <div className="section-shell contact-cta-layout">
        <div className="contact-cta-copy">
          <h2 id="contact-cta-title">{title}</h2>
          <p className="contact-cta-body"><LocalizedText text={body} language={t.language} /></p>
          <BookingLink className="button-primary contact-cta-button" onBook={onBook} trigger={bookingTrigger}>
            {t.cta.book}
            <ArrowRight size={16} aria-hidden="true" />
          </BookingLink>
          <WhatsAppLink label={t.contact.whatsappLabel} />
        </div>

        <div className="map-panel contact-map-panel">
          <div className="contact-map-meta">
            <a
              href={MAP_EXTERNAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.contact.mapLink} (${t.meta.newWindow})`}
            >
              {t.contact.mapLink}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <ConsentControlledMap content={t.mapConsent} />
        </div>
      </div>
    </section>
  );
}

function SiteFooter({ t, page, onPrivacySettings, copyrightYear }) {
  const labels = getContactLabels(t);
  const legalHrefs = getLegalHrefs(t.language);
  const servicePages = servicePagesByLanguage[t.language];
  const legalLabel = homeContentByLanguage[t.language].servicePageUi.legal;
  const imprintPath = t.language === 'hr' ? '/hr/impressum' : '/impressum';
  const privacyPath = t.language === 'hr' ? '/hr/pravila-privatnosti' : '/datenschutzerklaerung';

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="section-shell footer-grid">
          <div className="footer-column footer-brand">
            <MinoLogo className="footer-logo" />
            <p>{t.footer.description}</p>
          </div>

          <nav className="footer-column footer-services" aria-label={t.nav[0].label}>
            <small className="footer-label">{t.nav[0].label}</small>
            <ul className="footer-link-list">
              {servicePages.map((service) => (
                <li key={service.path}>
                  <a href={getRouteHref(service.path)} aria-current={service.path === page.path ? 'page' : undefined}>
                    {service.footerLabel}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-column">
            <small className="footer-label">{t.nav[2].label}</small>
            <dl className="footer-contact-list">
              <div>
                <dt>{labels.map}</dt>
                <dd>
                  {OFFICE_ADDRESS}<br />
                  <a href={MAP_EXTERNAL_URL} target="_blank" rel="noopener noreferrer" aria-label={`${t.footer.mapLink} (${t.meta.newWindow})`}>{t.footer.mapLink}</a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.nav[2].label}</dt>
                <dd>
                  <ul className="footer-contact-items">
                    <li><span>{t.contact.officePhoneLabel}:</span> <a href={OFFICE_PHONE_HREF}>{OFFICE_PHONE}</a></li>
                    <li><span>{labels.smartphone}:</span> <a href={MOBILE_PHONE_HREF}>{MOBILE_PHONE}</a></li>
                    <li><span>{labels.mail}:</span> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
                    <li><WhatsAppLink label={t.contact.whatsappLabel} /></li>
                  </ul>
                </dd>
              </div>
              <div>
                <dt>{t.contact.hoursLabel}</dt>
                <dd>{formatMeetingHours(t.language)}</dd>
              </div>
            </dl>
          </div>

          <nav className="footer-column" aria-label={legalLabel}>
            <small className="footer-label">{legalLabel}</small>
            <ul className="footer-link-list footer-bottom-links">
              <li><a href={legalHrefs.imprint} aria-current={page.path === imprintPath ? 'page' : undefined}>{t.contact.legalLinks.imprint}</a></li>
              <li><a href={legalHrefs.privacy} aria-current={page.path === privacyPath ? 'page' : undefined}>{t.contact.legalLinks.privacy}</a></li>
              <li>
                <button className="footer-privacy-settings" type="button" onClick={onPrivacySettings}>{t.privacySettings.button}</button>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="section-shell footer-bottom-inner">
          <p>
            © {copyrightYear} {verifiedBusinessFacts.companyName} · {verifiedBusinessFacts.commercialRegisterNumber} ({verifiedBusinessFacts.commercialRegisterCourt})
          </p>
        </div>
      </div>
    </footer>
  );
}

function MobileActionBar({ t, onBook, modalOpen }) {
  const [ready, setReady] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const barRef = useRef(null);
  useEffect(() => {
    setReady(true);
    // Legal pages have an introduction, rather than a separate hero section.
    const hero = document.querySelector('.legal-page > div:first-child') ?? document.querySelector('#top');
    if (!hero) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!ready) return undefined;
    const media = window.matchMedia('(max-width: 767px)');
    const reserveSpace = () => {
      const height = media.matches ? barRef.current?.getBoundingClientRect().height ?? 0 : 0;
      document.documentElement.style.setProperty('--mobile-action-height', `${height}px`);
      document.documentElement.classList.toggle('has-mobile-actions', media.matches);
    };
    const keepFocusVisible = () => {
      const element = document.activeElement;
      if (!media.matches || !pastHero || modalOpen || !(element instanceof HTMLElement) || barRef.current?.contains(element)) return;
      const bottom = element.getBoundingClientRect().bottom;
      const barTop = barRef.current?.getBoundingClientRect().top ?? window.innerHeight;
      if (bottom > barTop - 8) window.scrollBy(0, bottom - barTop + 16);
    };
    const observer = new ResizeObserver(reserveSpace);
    if (barRef.current) observer.observe(barRef.current);
    reserveSpace();
    keepFocusVisible();
    document.addEventListener('focusin', keepFocusVisible);
    media.addEventListener('change', reserveSpace);
    return () => {
      observer.disconnect();
      document.removeEventListener('focusin', keepFocusVisible);
      media.removeEventListener('change', reserveSpace);
      document.documentElement.classList.remove('has-mobile-actions');
      document.documentElement.style.removeProperty('--mobile-action-height');
    };
  }, [ready, pastHero, modalOpen]);

  if (!ready) return null;
  return (
    <div ref={barRef} role="group" className={`mobile-action-bar ${pastHero && !modalOpen ? 'is-visible' : ''}`} aria-label={t.mobileAction.label} aria-hidden={!pastHero || modalOpen} inert={!pastHero || modalOpen ? true : undefined}>
      <a className="button-secondary" href={OFFICE_PHONE_HREF}>{t.cta.call}</a>
      <BookingLink className="button-primary" trigger="mobile-action" onBook={onBook}>{t.mobileAction.book}</BookingLink>
    </div>
  );
}

export default function App({ initialPath, copyrightYear }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [privacySettingsOpen, setPrivacySettingsOpen] = useState(false);
  const bookingOpenerRef = useRef(null);
  const privacySettingsOpenerRef = useRef(null);
  const routePath = useCurrentRoutePath(initialPath);
  const page = getPageByPath(routePath) ?? getPageByPath('/');
  const t = homeContentByLanguage[page.language];
  const showDelayedStickyHeader = useDelayedStickyHeader();
  useHeaderFocusHandoff(showDelayedStickyHeader);

  const openBooking = useCallback((event) => {
    bookingOpenerRef.current = event?.currentTarget ?? document.activeElement;
    setPrivacySettingsOpen(false);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
    window.requestAnimationFrame(() => bookingOpenerRef.current?.focus());
  }, []);

  const openPrivacySettings = useCallback((event) => {
    privacySettingsOpenerRef.current = event?.currentTarget ?? document.activeElement;
    setBookingOpen(false);
    setPrivacySettingsOpen(true);
  }, []);

  const closePrivacySettings = useCallback(() => {
    setPrivacySettingsOpen(false);
    window.requestAnimationFrame(() => privacySettingsOpenerRef.current?.focus());
  }, []);

  const modalOpen = bookingOpen || privacySettingsOpen;
  const contactCta = page.kind === 'service'
    ? { title: page.ctaTitle, body: page.ctaBody, bookingTrigger: 'service-cta' }
    : { title: t.contact.title, body: t.contact.body, bookingTrigger: 'contact-cta' };

  useEffect(() => {
    const locale = page.language === 'de' ? 'de_AT' : 'hr_HR';
    document.documentElement.lang = page.language === 'de' ? 'de-AT' : 'hr';
    document.title = page.title ?? page.pageTitle;
    setMetaContent('meta[name="description"]', page.metaDescription);
    setMetaContent('meta[name="robots"]', ROBOTS_DIRECTIVE);
    setMetaContent('meta[property="og:title"]', page.title ?? page.pageTitle);
    setMetaContent('meta[property="og:description"]', page.metaDescription);
    setMetaContent('meta[property="og:type"]', 'website');
    setMetaContent('meta[property="og:url"]', getCanonicalUrl(page.path));
    setMetaContent('meta[property="og:site_name"]', SITE_NAME);
    setMetaContent('meta[property="og:locale"]', locale);
    if (SOCIAL_IMAGE_PATH) {
      const socialImageUrl = absoluteUrl(SITE_BASE_URL, SOCIAL_IMAGE_PATH);
      setMetaContent('meta[property="og:image"]', socialImageUrl);
      setMetaContent('meta[name="twitter:image"]', socialImageUrl);
      setMetaContent('meta[name="twitter:card"]', 'summary_large_image');
    } else {
      removeMeta('meta[property="og:image"]');
      removeMeta('meta[name="twitter:image"]');
      setMetaContent('meta[name="twitter:card"]', 'summary');
    }
    setMetaContent('meta[name="twitter:title"]', page.title ?? page.pageTitle);
    setMetaContent('meta[name="twitter:description"]', page.metaDescription);
    setCanonicalHref(getCanonicalUrl(page.path));
    setAlternateHref('de-AT', getCanonicalUrl(page.alternatePaths.de));
    setAlternateHref('hr', getCanonicalUrl(page.alternatePaths.hr));
    setAlternateHref('x-default', getCanonicalUrl(page.alternatePaths.de));
  }, [page]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white text-forest">
      <div
        className="site-shell relative z-10"
        aria-hidden={modalOpen || undefined}
        inert={modalOpen ? true : undefined}
      >
        <a className="skip-link" href="#main-content">{t.meta.skipLink}</a>
        <Header
          t={t}
          page={page}
          onBook={openBooking}
          routePath={routePath}
          isInert={showDelayedStickyHeader}
        />
        <DelayedStickyHeader
          t={t}
          page={page}
          onBook={openBooking}
          isVisible={showDelayedStickyHeader}
          routePath={routePath}
        />
        <main id="main-content" tabIndex="-1">
          {page.kind === 'legal' ? (
            <LegalPage page={page} onPrivacySettings={openPrivacySettings} />
          ) : page.kind === 'service' ? (
            <SeoLandingPage page={page} onBook={openBooking} />
          ) : (
            <>
              <Hero t={t} onBook={openBooking} />
              <Services t={t} language={page.language} />
              <Reviews t={t} />
              <About t={t} />
              <FaqSection t={t} />
            </>
          )}
          <ContactCta t={t} onBook={openBooking} {...contactCta} />
        </main>
        <MobileActionBar t={t} onBook={openBooking} modalOpen={modalOpen} />
        <SiteFooter t={t} page={page} onPrivacySettings={openPrivacySettings} copyrightYear={copyrightYear} />
      </div>
      {bookingOpen && (
        <Suspense fallback={null}>
          <BookingModal t={t} language={page.language} isOpen={bookingOpen} onClose={closeBooking} />
        </Suspense>
      )}
      {privacySettingsOpen && (
        <Suspense fallback={null}>
          <PrivacySettingsDialog
            content={t.privacySettings}
            isOpen={privacySettingsOpen}
            onClose={closePrivacySettings}
          />
        </Suspense>
      )}
    </div>
  );
}
