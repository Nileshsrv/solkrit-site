// Injects the server-rendered page into dist/index.html so the first paint
// (and search engines) get full HTML before any JavaScript runs.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const dist = resolve('dist');
const ssrDir = resolve('dist-ssr');

const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);
const file = resolve(dist, 'index.html');
const html = await readFile(file, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('Placeholder <!--app--> not found in dist/index.html');

await writeFile(file, html.replace('<!--app-->', render()));
await rm(ssrDir, { recursive: true, force: true });
console.log('Prerendered dist/index.html');
