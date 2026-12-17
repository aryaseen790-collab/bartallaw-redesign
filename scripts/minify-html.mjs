// Runs after `astro build`: minifies every HTML page in dist/ (markup, inline CSS and JS).
// JSON-LD blocks are left as they are.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { minify } from 'html-minifier-terser';

const options = {
  collapseWhitespace: true,
  collapseBooleanAttributes: true,
  removeComments: true,
  removeRedundantAttributes: true,
  removeScriptTypeAttributes: true,
  removeStyleLinkTypeAttributes: true,
  useShortDoctype: true,
  decodeEntities: true,
  sortAttributes: true,
  sortClassName: true,
  minifyCSS: true,
  minifyJS: true,
};

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

let before = 0, after = 0, n = 0;
for await (const file of htmlFiles('dist')) {
  const html = await readFile(file, 'utf8');
  const out = await minify(html, options);
  await writeFile(file, out);
  before += html.length; after += out.length; n++;
}
console.log(`minify-html: ${n} pages, ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB (−${(100 - (after / before) * 100).toFixed(1)}%)`);
