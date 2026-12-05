// Reads the public Google Business Profile reviews for Bartal Law from Google Maps with a
// headless browser and writes them to content-src/google-reviews.json (plus screenshots
// and the raw HTML for checking). Run via the "Fetch site assets" GitHub Action (mode: reviews).
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';

await mkdir('content-src/reviews', { recursive: true });
const queries = [
  'Bartal Law Life & Legacy, 61-43 186th St Suite 465, Fresh Meadows, NY 11365',
  'Bartal Law, 43 West 43rd St, New York, NY 10036',
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ locale: 'en-US', viewport: { width: 1400, height: 1000 }, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36' });
const results = [];

for (const [qi, q] of queries.entries()) {
  const page = await ctx.newPage();
  const tag = `q${qi + 1}`;
  try {
    await page.goto(`https://www.google.com/maps/search/${encodeURIComponent(q)}?hl=en`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    // Consent screen (EU runners)
    const consent = page.locator('button:has-text("Accept all"), button:has-text("Reject all")').first();
    if (await consent.isVisible({ timeout: 4000 }).catch(() => false)) await consent.click();
    await page.waitForTimeout(5000);
    // If a result list appears, open the first Bartal result
    const listHit = page.locator('a.hfpxzc[aria-label*="Bartal"]').first();
    if (await listHit.isVisible({ timeout: 3000 }).catch(() => false)) { await listHit.click(); await page.waitForTimeout(4000); }
    await page.screenshot({ path: `content-src/reviews/${tag}-place.png` });

    const placeName = await page.locator('h1').first().textContent().catch(() => '');
    const summary = await page.locator('div.F7nice').first().textContent().catch(() => '');

    // Open the Reviews tab
    const tab = page.locator('button[role="tab"]:has-text("Reviews"), button[aria-label^="Reviews for"]').first();
    await tab.click({ timeout: 10000 });
    await page.waitForTimeout(3000);
    // Sort by newest so ordering is stable
    const sortBtn = page.locator('button[aria-label="Sort reviews"], button[data-value="Sort"]').first();
    if (await sortBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await sortBtn.click(); await page.waitForTimeout(1000);
      await page.locator('div[role="menuitemradio"]:has-text("Newest")').first().click().catch(() => {});
      await page.waitForTimeout(3000);
    }
    // Scroll the review pane until no new reviews load
    let last = -1;
    for (let i = 0; i < 40; i++) {
      const n = await page.locator('div[data-review-id].jftiEf, div.jftiEf[data-review-id]').count();
      if (n === last && i > 3) break;
      last = n;
      await page.evaluate(() => {
        const el = document.querySelector('div.jftiEf')?.closest('div.m6QErb.DxyBCb') || document.querySelector('div.m6QErb.DxyBCb.kA9KIf.dS8AEf');
        if (el) el.scrollTop = el.scrollHeight;
      });
      await page.waitForTimeout(1500);
    }
    // Expand truncated texts
    for (const b of await page.locator('button.w8nwRe, button[aria-label="See more"]').all()) await b.click().catch(() => {});
    await page.waitForTimeout(800);
    await page.screenshot({ path: `content-src/reviews/${tag}-reviews.png`, fullPage: false });
    await writeFile(`content-src/reviews/${tag}.html`, await page.content());

    const reviews = await page.$$eval('div.jftiEf[data-review-id]', (els) => els.map((el) => {
      const t = (s) => el.querySelector(s)?.textContent?.trim() || '';
      const stars = el.querySelector('span.kvMYJc, span[role="img"][aria-label*="star"]')?.getAttribute('aria-label') || '';
      const ownerResp = el.querySelector('div.CDe7pd')?.textContent?.trim() || '';
      return {
        id: el.getAttribute('data-review-id'),
        name: t('.d4r55'),
        meta: t('.RfnDt'),
        rating: parseFloat(stars) || null,
        date: t('.rsqaWe'),
        text: t('.wiI7pd'),
        ownerResponse: ownerResp,
        profile: el.querySelector('button.al6Kxe')?.getAttribute('data-href') || el.querySelector('a[href*="/contrib/"]')?.getAttribute('href') || '',
        photo: el.querySelector('img.NBa7we')?.getAttribute('src') || '',
      };
    }));
    console.log(`${tag}: ${placeName} | ${summary} | ${reviews.length} reviews`);
    results.push({ query: q, place: placeName, summary, url: page.url(), reviews });
  } catch (e) {
    console.log(`${tag} failed: ${e.message}`);
    await page.screenshot({ path: `content-src/reviews/${tag}-error.png` }).catch(() => {});
    await writeFile(`content-src/reviews/${tag}-error.html`, await page.content().catch(() => ''));
    results.push({ query: q, error: e.message });
  }
  await page.close();
}
await writeFile('content-src/google-reviews.json', JSON.stringify(results, null, 1));
await browser.close();
