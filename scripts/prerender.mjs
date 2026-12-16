import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { pageMetadata } from '../src/i18n/metadata.js';
import { localizedPath, stripBasePath } from '../src/i18n/routing.js';

const template = await fs.readFile('dist/index.html', 'utf8');
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
let count = 0;
try {
  for (const locale of ['ko', 'en']) {
    const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] }, appType: 'custom' });
    try {
      globalThis.window = { location: { pathname: locale === 'en' ? '/en' : '/', search: '', hash: '' } };
      const { default: App } = await server.ssrLoadModule('/src/App.jsx');
      const { products } = await server.ssrLoadModule('/src/data/products.js');
      const routes = ['/', '/about', '/products', '/pests', '/support', ...products.map(p => `/products/${p.id}`)];
      for (const route of routes) {
        const pathname = localizedPath(route, locale);
        window.location.pathname = pathname;
        const { title, description } = pageMetadata(pathname, products);
        let html = template.replace('<html lang="ko">', `<html lang="${locale}">`)
          .replace(/<title>.*?<\/title>/s, `<title>${escape(title)}</title>`)
          .replace(/(<meta\s+(?:name="description"|property="og:description")\s+content=")[^"]*"/g, `$1${escape(description)}"`)
          .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${escape(title)}"`)
          .replace('<div id="root"></div>', `<div id="root">${renderToString(React.createElement(App))}</div>`);
        if (locale === 'en') {
          html = html.replace(/<script type="application\/ld\+json">.*?<\/script>/s,
            `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Daekwang Industrial', telephone: '051-971-3353', address: { '@type': 'PostalAddress', streetAddress: '143-14, Maekdo-gil 415beon-gil', addressLocality: 'Gangseo-gu', addressRegion: 'Busan', addressCountry: 'KR' } })}</script>`);
        }
        const target = path.join('dist', stripBasePath(pathname), 'index.html');
        await fs.mkdir(path.dirname(target), { recursive: true });
        await fs.writeFile(target, html.replace(/[ \t]+$/gm, ''));
        count++;
      }
    } finally { await server.close(); }
  }
} finally { delete globalThis.window; }
console.log(`Prerendered ${count} Korean/English routes.`);
