// The site is fully static: no client components and only plain <a> links. After `next build`,
// strip the Next.js runtime (script chunks, preloads and the inline RSC payload) from every
// exported page so browsers download HTML, CSS and fonts only.
import { readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.argv[2] ?? 'out';

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else yield p;
  }
}

let pages = 0;
let saved = 0;
for (const file of walk(outDir)) {
  if (file.endsWith('.txt') && /(^|\/)(index|__next\.[^/]*)\.txt$/.test(file)) {
    unlinkSync(file); // RSC payload files, only fetched by the client router
    continue;
  }
  if (!file.endsWith('.html')) continue;
  const before = readFileSync(file, 'utf8');
  const after = before
    .replace(/<script\b[^>]*\bsrc="[^"]*\/_next\/static\/[^"]*"[^>]*><\/script>/g, '')
    .replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, '')
    .replace(/<script>(?:(?!<\/script>)[\s\S])*__next_f(?:(?!<\/script>)[\s\S])*<\/script>/g, '');
  if (/_next\/static\/chunks\/[^"]*\.js|__next_f/.test(after)) {
    throw new Error(`Next.js runtime still referenced in ${file}`);
  }
  writeFileSync(file, after);
  pages += 1;
  saved += before.length - after.length;
}
console.log(`strip-runtime: ${pages} pages, ${(saved / 1024).toFixed(0)} KB of runtime removed`);
