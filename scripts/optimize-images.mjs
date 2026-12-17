// Shrinks the migrated WordPress images in public/images/wp: anything wider than 1600px is
// resized, and heavy PNG/JPG files are re-encoded as WebP (references in src/content are
// rewritten to match). Safe to re-run. Usage: node scripts/optimize-images.mjs
import sharp from 'sharp';
import { readdir, readFile, writeFile, stat, unlink } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = 'public/images/wp';
const MAX_W = 1600;
const renames = new Map();

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p); else yield p;
  }
}

let before = 0, after = 0;
for await (const file of walk(ROOT)) {
  const ext = extname(file).toLowerCase();
  if (!['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) continue;
  const size = (await stat(file)).size; before += size;
  const img = sharp(await readFile(file));
  const meta = await img.metadata();
  const tooWide = (meta.width || 0) > MAX_W;
  const convert = ext !== '.webp' && size > 150_000;
  if (!tooWide && !convert) { after += size; continue; }
  const pipeline = img.resize({ width: MAX_W, withoutEnlargement: true });
  if (ext === '.webp' || convert) {
    const out = convert ? file.slice(0, -ext.length) + '.webp' : file;
    const buf = await pipeline.webp({ quality: 80 }).toBuffer();
    await writeFile(out, buf); after += buf.length;
    if (convert) { await unlink(file); renames.set(file.slice('public'.length), out.slice('public'.length)); }
  } else {
    const buf = ext === '.png' ? await pipeline.png({ compressionLevel: 9, palette: true }).toBuffer() : await pipeline.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
    await writeFile(file, buf); after += buf.length;
  }
}

// Point content at the converted files (also fixes references left over from an earlier run)
const exists = (p) => stat(p).then(() => true, () => false);
for (const dir of ['src/content/posts', 'src/content/services']) {
  for await (const f of walk(dir)) {
    let s = await readFile(f, 'utf8'); const o = s;
    for (const m of new Set(s.match(/\/images\/wp\/[^"'\s)]+\.(png|jpe?g)/gi) || [])) {
      const webp = m.replace(/\.(png|jpe?g)$/i, '.webp');
      if (!(await exists(`public${m}`)) && (await exists(`public${webp}`))) s = s.split(m).join(webp);
    }
    if (s !== o) await writeFile(f, s);
  }
}
console.log(`${(before / 1e6).toFixed(1)} MB → ${(after / 1e6).toFixed(1)} MB, ${renames.size} converted to WebP`);
