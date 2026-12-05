// Downloads the images the site uses from the current WordPress site into public/images,
// so the new site no longer depends on WordPress once the domain is switched over.
// Run once with `npm run fetch-assets` (or via the "Fetch site assets" GitHub Action).
import { mkdir, writeFile, readFile, access } from 'node:fs/promises';
import { dirname } from 'node:path';

const BASE = 'https://bartallaw.com/wp-content/uploads';
const assets = {
  'public/images/logo.webp': '/2023/07/main-logo-1-300x101.webp',
  'public/images/logo-footer.webp': '/2023/07/footer-logo.webp',
  'public/images/daphne-bartal.jpg': '/2024/01/IMG_7511-768x576.jpg',
  'public/images/hero/slide-1.webp': '/2023/08/banner.webp',
  'public/images/hero/slide-2.webp': '/2023/07/FE2B74EB-FA3E-4FBF-90FA-5A43259C5653_1-1.webp',
  'public/images/hero/slide-3.webp': '/2023/07/4FBC5C77-FD01-45D8-8335-59B10D33AC59_1.webp',
  'public/images/associations/aba.webp': '/2024/12/ABA-300x108.webp',
  'public/images/associations/naela.webp': '/2024/12/NAELA-300x62.webp',
  'public/images/associations/nyc-courts.webp': '/2024/12/NYC-Courts.webp',
  'public/images/associations/nyc-bar.webp': '/2024/12/NYCityBar.webp',
  'public/images/associations/wealthcounsel.webp': '/2024/12/Wealthcounsel-300x30.webp',
  'public/images/associations/aarp.webp': '/2024/12/aarp-300x62.webp',
  'public/images/associations/avvo.webp': '/2024/12/avvo-300x62.webp',
  'public/images/associations/arag.webp': '/2024/12/badge-arag.webp',
  'public/images/associations/estate-planning-council.webp': '/2024/12/estate-planning-council.webp',
  'public/images/associations/nysba.webp': '/2024/12/nysba.webp',
  'public/images/associations/suffolk-county-bar.webp': '/2024/12/suffolk-county.webp',
};

// Images used by the migrated blog posts and service pages (written by scripts/migrate-wp.mjs)
const manifest = JSON.parse(await readFile('content-src/media-manifest.json', 'utf8').catch(() => '{}'));
for (const [local, url] of Object.entries(manifest)) assets[`public${local}`] = url.slice(BASE.length);

let failed = 0;
for (const [dest, path] of Object.entries(assets)) {
  if (await access(dest).then(() => true, () => false)) continue; // already downloaded
  const res = await fetch(BASE + path, { headers: { 'User-Agent': 'Mozilla/5.0 (asset migration)' } });
  if (!res.ok) {
    console.error(`✗ ${path} → HTTP ${res.status}`);
    failed++;
    continue;
  }
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${dest}`);
}
if (failed) process.exit(1);
