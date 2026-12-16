const baseUrl = import.meta.env?.BASE_URL || process.env.VITE_BASE_PATH || '/';
const basePath = baseUrl === '/' ? '' : baseUrl.replace(/\/$/, '');

export function stripBasePath(pathname = '/') {
  if (!basePath) return pathname || '/';
  if (pathname === basePath) return '/';
  return pathname.startsWith(`${basePath}/`) ? pathname.slice(basePath.length) : pathname;
}

export function getLocale(pathname = '/') {
  pathname = stripBasePath(pathname);
  return /^\/en(?:\/|$)/.test(pathname) ? 'en' : 'ko';
}

export function stripLocale(pathname = '/') {
  pathname = stripBasePath(pathname);
  const path = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return path.replace(/\/+$/, '') || '/';
}

export function localizedPath(href, locale) {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const boundary = href.search(/[?#]/);
  const pathname = boundary < 0 ? href : href.slice(0, boundary);
  const suffix = boundary < 0 ? '' : href.slice(boundary);
  const path = stripLocale(pathname);
  const localized = locale === 'en' ? `/en${path === '/' ? '' : path}` : path;
  return `${basePath}${localized}` + suffix;
}

export function languageSwitchPath(location, locale) {
  return localizedPath(location.pathname, locale) + (location.search || '') + (location.hash || '');
}
