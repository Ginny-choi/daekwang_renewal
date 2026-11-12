import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { getLocale, stripLocale, localizedPath, languageSwitchPath } from '../src/i18n/routing.js';

const ko = JSON.parse(await fs.readFile('src/i18n/ko.json', 'utf8'));
const en = JSON.parse(await fs.readFile('src/i18n/en.json', 'utf8'));
const ids = ['super-roll-trap', 'dajaba-roll-trap', 'al-super-hunter', 'mouse-hunter', 'fly-hunter', 'house-trap', 'super-hunter'];
const routes = ['/', '/about', '/products', '/pests', '/support', ...ids.map(id => `/products/${id}`)];

test('locale routing preserves Korean URLs, deep paths, query strings and hashes', () => {
  assert.equal(getLocale('/english'), 'ko');
  assert.equal(getLocale('/en/about'), 'en');
  assert.equal(stripLocale('/en/'), '/');
  assert.equal(localizedPath('/en/products/', 'en'), '/en/products');
  for (const route of routes) {
    assert.equal(localizedPath(route, 'ko'), route);
    const english = localizedPath(route, 'en');
    assert.equal(stripLocale(english), route);
    assert.equal(localizedPath(english, 'ko'), route);
    assert.equal(localizedPath(`${route}?tab=usage#details`, 'en'), `${english}?tab=usage#details`);
    assert.equal(languageSwitchPath({ pathname: english, search: '?tab=cases', hash: '#photo' }, 'ko'), `${route}?tab=cases#photo`);
  }
  for (const href of ['tel:0519713353', 'mailto:goodkhc@naver.com', 'https://example.com', '//example.com', '#contact']) assert.equal(localizedPath(href, 'en'), href);
});

test('all messages have English translations and matching interpolation placeholders', () => {
  assert.deepEqual(Object.keys(en).sort(), Object.keys(ko).sort());
  for (const key of Object.keys(ko)) {
    assert.equal(typeof en[key], 'string', key);
    assert.ok(!/[가-힣]/.test(en[key]), `Untranslated: ${key}`);
    assert.deepEqual(en[key].match(/\{\w+\}/g), ko[key].match(/\{\w+\}/g), key);
  }
});

test('all routes, product tabs, company tabs and pest selections render in both languages', async () => {
  const data = {};
  try {
    for (const locale of ['ko', 'en']) {
      const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] }, appType: 'custom' });
      try {
        globalThis.window = { location: { pathname: localizedPath('/', locale), search: '', hash: '' } };
        const { default: App } = await server.ssrLoadModule('/src/App.jsx');
        const { products } = await server.ssrLoadModule('/src/data/products.js');
        const { procurement } = await server.ssrLoadModule('/src/data/procurement.js');
        data[locale] = { products, procurement };
        assert.deepEqual(products.map(p => p.id), ids);
        const cases = routes.map(route => [route, '']);
        for (const id of ids) for (const tab of ['intro', 'usage', 'cases']) cases.push([`/products/${id}`, `?tab=${tab}`]);
        for (const tab of ['profile', 'certificates', 'delivery', 'directions']) cases.push(['/about', `?tab=${tab}`]);
        for (const pest of ['mouse', 'cockroach', 'lanternfly', 'fly', 'oak-wilt']) cases.push(['/pests', `?pest=${pest}`]);
        for (const [route, search] of cases) {
          window.location = { pathname: localizedPath(route, locale), search, hash: '' };
          const html = renderToString(React.createElement(App));
          assert.match(html, /<h1/);
          assert.ok(!html.includes('undefined'), `${locale}${route}${search}`);
          if (locale === 'en') assert.ok(!/[가-힣]/.test(html), `Korean in ${route}${search}`);
          const hrefs = [...html.matchAll(/href="([^"\s]*)"/g)].map(m => m[1]).filter(h => h.startsWith('/') && !h.startsWith('//'));
          const switchPath = languageSwitchPath(window.location, locale === 'en' ? 'ko' : 'en').replaceAll('&', '&amp;');
          assert.ok(hrefs.includes(switchPath), `Language switch: ${route}${search}`);
          for (const href of hrefs.filter(h => h !== switchPath)) assert.equal(getLocale(href), locale, `Wrong link: ${href}`);
        }
        // Built HTML must work for direct visits, without SPA fallback rules.
        for (const route of routes) {
          const pathname = localizedPath(route, locale);
          const html = await fs.readFile(`dist${pathname === '/' ? '' : pathname}/index.html`, 'utf8');
          assert.ok(html.includes(`<html lang="${locale}">`));
          assert.match(html, /<h1/);
          assert.match(html, /<title>[^<]+<\/title>/);
        }
      } finally { await server.close(); }
    }
    for (let i = 0; i < ids.length; i++) {
      const a = data.ko.products[i], b = data.en.products[i];
      assert.deepEqual(b.specs.map(s => s.match(/\d+(?:\.\d+)?/g)), a.specs.map(s => s.match(/\d+(?:\.\d+)?/g)), `Specification numbers: ${a.id}`);
      assert.equal(a.image, b.image);
      assert.deepEqual(a.casePhotos?.map(p => p.src), b.casePhotos?.map(p => p.src));
    }
    assert.deepEqual(data.en.procurement.products.map(p => [p.identifier, p.specification]), data.ko.procurement.products.map(p => [p.identifier, p.specification]));
    assert.equal(data.en.procurement.contractEnd, data.ko.procurement.contractEnd);
  } finally { delete globalThis.window; }
});
