// Reads the public Google Business Profile reviews for Bartal Law from Google Maps with a
// headless browser and writes them to content-src/google-reviews.json (plus screenshots
// for checking). Logged-out Google shows 5 reviews per sort order, so every sort order is
// read and the results are merged. Run via the "Fetch site assets" GitHub Action (mode: reviews).
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';

await mkdir('content-src/reviews', { recursive: true });
const QUERY = 'Bartal Law Life & Legacy, 61-43 186th St Suite 465, Fresh Meadows, NY 11365';
const SORTS = ['Most relevant', 'Newest', 'Highest rating', 'Lowest rating'];

const browser = await chromium.launch();
const ctx = await browser.newContext({ locale: 'en-US', viewport: { width: 1400, height: 1000 }, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36' });
const byId = new Map();
let place = '', summary = '', url = '';

const dismiss = async (page) => {
  for (const sel of ['button:has-text("Accept all")', 'button:has-text("Dismiss")', 'button[aria-label="Dismiss"]']) {
    const b = page.locator(sel).first();
    if (await b.isVisible({ timeout: 800 }).catch(() => false)) await b.click().catch(() => {});
  }
};

for (const [si, sort] of SORTS.entries()) {
  const page = await ctx.newPage();
  try {
    await page.goto(`https://www.google.com/maps/search/${encodeURIComponent(QUERY)}?hl=en`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(5000); await dismiss(page);
    const listHit = page.locator('a.hfpxzc[aria-label*="Bartal"]').first();
    if (await listHit.isVisible({ timeout: 2000 }).catch(() => false)) { await listHit.click(); await page.waitForTimeout(4000); }
    place = (await page.locator('h1').first().textContent().catch(() => '')) || place;
    summary = (await page.locator('div.F7nice').first().textContent().catch(() => '')) || summary;
    await page.locator('button[role="tab"]:has-text("Reviews")').first().click({ timeout: 10000 });
    await page.waitForTimeout(3000); await dismiss(page);
    const sortBtn = page.locator('button[aria-label="Sort reviews"], button[aria-label*="Sort"]').first();
    if (await sortBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await sortBtn.click(); await page.waitForTimeout(1200);
      await page.locator(`div[role="menuitemradio"]:has-text("${sort}")`).first().click({ timeout: 4000 }).catch((e) => console.log('sort click failed', e.message));
      await page.waitForTimeout(3500);
    }
    await dismiss(page);
    for (let k = 0; k < 3; k++) {
      for (const b of await page.locator('button.w8nwRe, button:has-text("More")').all()) await b.click({ timeout: 1500 }).catch(() => {});
      await page.waitForTimeout(600); await dismiss(page);
    }
    url = page.url();
    await page.screenshot({ path: `content-src/reviews/sort-${si}.png` });
    const reviews = await page.$$eval('div.jftiEf[data-review-id]', (els) => els.map((el) => {
      const t = (s) => el.querySelector(s)?.innerText?.trim() || '';
      const stars = el.querySelector('span.kvMYJc, span[role="img"][aria-label*="star"]')?.getAttribute('aria-label') || '';
      return {
        id: el.getAttribute('data-review-id'),
        name: t('.d4r55'),
        meta: t('.RfnDt'),
        rating: parseFloat(stars) || null,
        date: t('.rsqaWe'),
        text: t('.wiI7pd'),
        ownerResponse: t('div.CDe7pd'),
        profile: el.querySelector('button.al6Kxe')?.getAttribute('data-href') || '',
        photo: el.querySelector('img.NBa7we')?.getAttribute('src') || '',
      };
    }));
    for (const r of reviews) {
      const prev = byId.get(r.id);
      if (!prev || (r.text.length > prev.text.length)) byId.set(r.id, r);
    }
    console.log(`${sort}: ${reviews.length} reviews (${byId.size} unique so far)`);
  } catch (e) {
    console.log(`${sort} failed: ${e.message}`);
    await page.screenshot({ path: `content-src/reviews/sort-${si}-error.png` }).catch(() => {});
  }
  await page.close();
}
await writeFile('content-src/google-reviews.json', JSON.stringify({ place, summary, url, fetched: new Date().toISOString(), reviews: [...byId.values()] }, null, 1));
await browser.close();
