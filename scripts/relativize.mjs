// Rewrites a built site so it works from any folder (hosted previews):
// root-relative links become relative, and folder links point at index.html.
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';

const root = process.argv[2];
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(root);

const fix = (file, url) => {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  const [path, hash = ''] = url.split('#');
  let target = path;
  const abs = join(root, path);
  if (path === '/' || (existsSync(abs) && statSync(abs).isDirectory())) target = posix.join(path, 'index.html');
  let rel = relative(dirname(file), join(root, target)).split('\\').join('/');
  if (!rel.startsWith('.')) rel = './' + rel;
  return rel + (hash ? '#' + hash : '');
};

for (const f of files) {
  if (f.endsWith('.html')) {
    let s = readFileSync(f, 'utf8');
    s = s.replace(/(href|src|content)="(\/[^"]*)"/g, (_, a, u) => `${a}="${a === 'content' && !u.match(/\.(jpg|png|webp)$/) ? u : fix(f, u)}"`);
    s = s.replace(/srcset="([^"]+)"/g, (_, set) => `srcset="${set.split(',').map((p) => { const [u, w] = p.trim().split(/\s+/); return [fix(f, u), w].filter(Boolean).join(' '); }).join(', ')}"`);
    s = s.replace(/data-items="([^"]+)"/g, (_, j) => `data-items="${j.replace(/&quot;src&quot;:&quot;(\/[^&]+)&quot;/g, (m, u) => `&quot;src&quot;:&quot;${fix(f, u)}&quot;`)}"`);
    s = s.replace(/url\((['"]?)(\/[^)'"]+)\1\)/g, (_, q, u) => `url(${q}${fix(f, u)}${q})`);
    writeFileSync(f, s);
  } else if (f.endsWith('.css')) {
    let s = readFileSync(f, 'utf8');
    s = s.replace(/url\((['"]?)(\/[^)'"]+)\1\)/g, (_, q, u) => `url(${q}${fix(f, u)}${q})`);
    writeFileSync(f, s);
  }
}
console.log(`relativized ${files.length} files`);
