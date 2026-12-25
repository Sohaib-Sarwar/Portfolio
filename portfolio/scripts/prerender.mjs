/* Runs after the two Vite builds. Writes the rendered page into dist/index.html and puts the
   CSS inline, and asks for the fonts first, so the page paints once, in its own type. */
import { readFile, readdir, rm, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const server = new URL('../dist-ssr/', import.meta.url);

const { render } = await import(new URL('entry-server.js', server));
const app = render();
if (!app.includes('id="hero"')) throw new Error('Pre-render produced no content');

let html = await readFile(new URL('index.html', dist), 'utf8');
const files = await readdir(new URL('assets/', dist));
for (const file of files.filter((f) => f.endsWith('.css'))) {
  const link = new RegExp(`\\s*<link rel="stylesheet"[^>]*${file.replaceAll('.', '\\.')}">`);
  if (!link.test(html)) throw new Error(`No stylesheet link found for ${file}`);
  const text = await readFile(new URL(`assets/${file}`, dist), 'utf8');
  html = html.replace(link, () => `\n    <style>${text}</style>`);
}
const fonts = files
  .filter((f) => f.endsWith('.woff2'))
  .map((f) => `\n    <link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`);
html = html.replace('</title>', () => `</title>${fonts.join('')}`);
if (!html.includes('<div id="root"></div>')) throw new Error('Root element not found');
html = html.replace('<div id="root"></div>', () => `<div id="root">${app}</div>`);

await writeFile(new URL('index.html', dist), html);
await rm(server, { recursive: true });
console.log(`Pre-rendered dist/index.html (${Math.round(html.length / 1024)} KB)`);
