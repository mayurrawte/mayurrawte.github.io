// Turns the Vite build into a plain HTML page: renders App into dist/index.html,
// preloads the two fonts and removes the client script, which the page does not need.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import App from '../dist-ssr/App.js';

const assets = readdirSync('dist/assets');
const preloads = assets
  .filter((f) => /^(instrument-sans-latin-wght-normal|newsreader-latin-opsz-normal).*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);

const script = /\s*<script type="module"[^>]*><\/script>/;
const root = '<div id="root"></div>';
const page = readFileSync('dist/index.html', 'utf8');
// Without this a changed build would publish an empty page and still pass.
if (preloads.length !== 2 || !script.test(page) || !page.includes(root)) {
  throw new Error('prerender: dist/index.html or the font files are not what this script expects');
}

writeFileSync(
  'dist/index.html',
  page
    .replace(script, '')
    .replace('</title>', `</title>\n    ${preloads.join('\n    ')}`)
    .replace(root, () => `<div id="root">${renderToStaticMarkup(createElement(App))}</div>`),
);

for (const f of assets) if (f.endsWith('.js')) rmSync(`dist/assets/${f}`);
rmSync('dist-ssr', { recursive: true });
