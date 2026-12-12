export function getSiteBasePath(siteBaseUrl) {
  return new URL(siteBaseUrl).pathname.replace(/\/+$/, '');
}

export function getDeploymentBasePath(siteBaseUrl, { projectPreview = false } = {}) {
  return projectPreview ? '/minoconsult' : getSiteBasePath(siteBaseUrl);
}

export function getViteBasePath(siteBaseUrl, options) {
  return `${getDeploymentBasePath(siteBaseUrl, options) || ''}/`;
}

export function absoluteUrl(siteBaseUrl, path) {
  const base = siteBaseUrl.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}

export function absoluteRouteUrl(siteBaseUrl, path) {
  const base = siteBaseUrl.replace(/\/+$/, '');
  const routePath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;
  return `${base}${routePath}`;
}

export function robotsDirective(isProjectPreview) {
  return isProjectPreview ? 'noindex, nofollow' : 'index, follow';
}
