export function getLocale(pathname = '/') {
  return /^\/en(?:\/|$)/.test(pathname) ? 'en' : 'ko';
}

export function stripLocale(pathname = '/') {
  const path = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return path.replace(/\/+$/, '') || '/';
}

export function localizedPath(href, locale) {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const boundary = href.search(/[?#]/);
  const pathname = boundary < 0 ? href : href.slice(0, boundary);
  const suffix = boundary < 0 ? '' : href.slice(boundary);
  const path = stripLocale(pathname);
  return (locale === 'en' ? `/en${path === '/' ? '' : path}` : path) + suffix;
}

export function languageSwitchPath(location, locale) {
  return localizedPath(location.pathname, locale) + (location.search || '') + (location.hash || '');
}
