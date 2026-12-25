/* Runs after the two Vite builds. Writes the rendered page into dist/index.html and puts the
   CSS inline, so the first response already holds everything needed to paint. */
import { readFile, readdir, rm, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const server = new URL('../dist-ssr/', import.meta.url);

const { render } = await import(new URL('entry-server.js', server));
const app = render();
if (!app.includes('id="home"')) throw new Error('Pre-render produced no content');

let html = await readFile(new URL('index.html', dist), 'utf8');
const css = (await readdir(new URL('assets/', dist))).filter((f) => f.endsWith('.css'));
for (const file of css) {
  const link = new RegExp(`\\s*<link rel="stylesheet"[^>]*${file.replaceAll('.', '\\.')}">`);
  if (!link.test(html)) throw new Error(`No stylesheet link found for ${file}`);
  const text = await readFile(new URL(`assets/${file}`, dist), 'utf8');
  html = html.replace(link, () => `\n    <style>${text}</style>`);
}
if (!html.includes('<div id="root"></div>')) throw new Error('Root element not found');
html = html.replace('<div id="root"></div>', () => `<div id="root">${app}</div>`);

await writeFile(new URL('index.html', dist), html);
await rm(server, { recursive: true });
console.log(`Pre-rendered dist/index.html (${Math.round(html.length / 1024)} KB)`);
