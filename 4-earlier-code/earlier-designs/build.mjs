/* Production build of the redesign: node redesign/build.mjs
   Writes ready-made HTML with the CSS inside it and the fonts requested first. */
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = `${root}dist`;
const configFile = `${root}vite.config.js`;
await build({ root, configFile, logLevel: 'warn', build: { outDir: out, emptyOutDir: true, assetsInlineLimit: 0 } });
await build({ root, configFile, logLevel: 'warn', build: { outDir: `${root}dist-ssr`, emptyOutDir: true, assetsInlineLimit: 0, ssr: `${root}entry-server.jsx`, copyPublicDir: false } });

const { render } = await import(pathToFileURL(`${root}dist-ssr/entry-server.js`));
const files = await readdir(`${out}/assets`);
let html = await readFile(`${out}/index.html`, 'utf8');
for (const file of files.filter((f) => f.endsWith('.css'))) {
  const css = await readFile(`${out}/assets/${file}`, 'utf8');
  html = html.replace(new RegExp(`\\s*<link rel="stylesheet"[^>]*${file.replaceAll('.', '\\.')}">`), () => `\n    <style>${css}</style>`);
}
if (html.includes('rel="stylesheet"')) throw new Error('A stylesheet was not put inline');
const fonts = files.filter((f) => f.endsWith('.woff2')).map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`);
html = html.replace('</title>', () => `</title>\n    ${fonts.join('\n    ')}`).replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
if (!html.includes('id="contact"')) throw new Error('Pre-render produced no content');
await writeFile(`${out}/index.html`, html);
await rm(`${root}dist-ssr`, { recursive: true });
console.log(`Built redesign/dist, index.html ${Math.round(html.length / 1024)} KB`);
