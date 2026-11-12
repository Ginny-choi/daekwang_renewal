import ko from './ko.json';
import en from './en.json';
import { getLocale, localizedPath } from './routing.js';

// Navigation uses document loads, so module-level product data and UI share one locale.
export const locale = getLocale(typeof window === 'undefined' ? '/' : window.location.pathname);
export const messages = { ko, en };
export function t(key, values = {}) {
  const message = messages[locale][key] ?? ko[key];
  if (message === undefined) throw new Error(`Unknown translation key: ${key}`);
  return message.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}
export const localePath = (href) => localizedPath(href, locale);
