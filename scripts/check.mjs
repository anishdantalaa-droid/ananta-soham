// Checks the built site in dist/: every local link, image and stylesheet
// must resolve to a file. Run after `npm run build`:  npm run check
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
if (!existsSync(root)) {
  console.error('No dist/ folder. Run `npm run build` first.');
  process.exit(1);
}
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pages = walk(root).filter((f) => f.endsWith('.html'));

const resolve = (url) => {
  const path = decodeURI(url.split('#')[0].split('?')[0]);
  if (!path) return true;
  const abs = join(root, path);
  return existsSync(abs) && (statSync(abs).isFile() || existsSync(join(abs, 'index.html')));
};

let problems = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const urls = [
    ...[...html.matchAll(/\s(?:href|src)="(\/[^"/][^"]*|\/)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(/\s+/)[0])),
    ...[...html.matchAll(/&quot;src&quot;:&quot;(\/[^&]+)&quot;/g)].map((m) => m[1]),
  ].filter((u) => u.startsWith('/'));
  for (const u of new Set(urls)) {
    if (!resolve(u)) {
      problems++;
      console.log(`✗ ${page.replace(root, '')} → ${u}`);
    }
  }
  if (!/<title>[^<]+<\/title>/.test(html)) (problems++, console.log(`✗ ${page}: no <title>`));
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt(=|\s|>|\/)/.test(m[0])) (problems++, console.log(`✗ ${page}: <img> without alt`));
  }
}
console.log(problems ? `\n${problems} problem(s) in ${pages.length} pages.` : `✓ ${pages.length} pages: all links, images and alt text OK.`);
process.exit(problems ? 1 : 0);
