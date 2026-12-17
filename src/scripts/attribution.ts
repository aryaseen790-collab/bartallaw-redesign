// Lead-source tracking. Remembers how a visitor first found the site (first touch, kept 90 days)
// and how this visit started (last touch), the pages they viewed and the button that brought them
// to a form. The enquiry forms attach this to every submission, so each lead arrives with its source.
// Everything stays in the visitor's own browser until they choose to send a form.

const FIRST = 'bl_first_touch';
const LAST = 'bl_last_touch';
const TRAIL = 'bl_trail';
const CTA = 'bl_cta';
const VISITS = 'bl_visits';
const MAX_AGE = 90 * 24 * 60 * 60 * 1000;
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid'] as const;

type Touch = Partial<Record<(typeof PARAMS)[number], string>> & { referrer: string; landing: string; at: string };

const store = {
  get<T>(s: Storage, k: string): T | null { try { return JSON.parse(s.getItem(k) || 'null'); } catch { return null; } },
  set(s: Storage, k: string, v: unknown) { try { s.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
};

function currentTouch(): Touch {
  const q = new URLSearchParams(location.search);
  const t: Touch = { referrer: '', landing: location.pathname + location.search, at: new Date().toISOString() };
  try {
    const r = document.referrer ? new URL(document.referrer) : null;
    if (r && r.host !== location.host) t.referrer = r.origin + r.pathname;
  } catch { /* ignore */ }
  PARAMS.forEach((p) => { const v = q.get(p); if (v) t[p] = v.slice(0, 120); });
  return t;
}

/** Plain-English channel name, e.g. "Google Ads", "Google search", "Facebook", "Referral: avvo.com", "Direct". */
export function channelOf(t: Touch | null): string {
  if (!t) return 'Unknown';
  const src = (t.utm_source || '').toLowerCase();
  const med = (t.utm_medium || '').toLowerCase();
  if (t.gclid || t.gbraid || t.wbraid || (src.includes('google') && /cpc|ppc|paid/.test(med))) return 'Google Ads';
  if (t.msclkid) return 'Microsoft Ads';
  if (t.fbclid) return 'Facebook / Instagram';
  if (src === 'gbp' || src === 'google_business' || src.includes('mybusiness') || (src === 'google' && med === 'organic_gbp')) return 'Google Business Profile';
  if (src) return `${t.utm_source}${med ? ` / ${t.utm_medium}` : ''}`;
  const host = t.referrer ? new URL(t.referrer).hostname.replace(/^www\./, '') : '';
  if (!host) return 'Direct / typed in';
  if (/google\./.test(host)) return 'Google search';
  if (/bing\.|duckduckgo|yahoo\.|ecosia|brave/.test(host)) return 'Other search engine';
  if (/facebook|instagram|fb\.me|l\.facebook/.test(host)) return 'Facebook / Instagram';
  if (/linkedin|lnkd\.in/.test(host)) return 'LinkedIn';
  if (/chatgpt|openai|perplexity|claude\.ai|gemini|copilot/.test(host)) return 'AI assistant';
  return `Referral: ${host}`;
}

function track() {
  const now = currentTouch();
  const isNewVisit = !sessionStorage.getItem(LAST);
  const hasSignal = Boolean(now.referrer || PARAMS.some((p) => now[p]));

  // Last touch: the start of this visit (or a new campaign click mid-visit).
  if (isNewVisit || hasSignal) store.set(sessionStorage, LAST, now);

  // First touch: kept until it is 90 days old.
  const first = store.get<Touch>(localStorage, FIRST);
  if (!first || Date.now() - Date.parse(first.at) > MAX_AGE) store.set(localStorage, FIRST, now);

  if (isNewVisit) store.set(localStorage, VISITS, (store.get<number>(localStorage, VISITS) || 0) + 1);

  const trail = store.get<string[]>(sessionStorage, TRAIL) || [];
  if (trail[trail.length - 1] !== location.pathname) trail.push(location.pathname);
  store.set(sessionStorage, TRAIL, trail.slice(-15));

  // Remember which button led to the form ("header", "post-sidebar", or the button text).
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="/book-a-session/"], a[href*="/contact-us/"]');
    if (!a) return;
    const label = a.dataset.cta || (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    store.set(sessionStorage, CTA, { label, page: location.pathname });
  }, { capture: true });
}

/** Everything the forms attach to a submission. */
export function getAttribution() {
  const first = store.get<Touch>(localStorage, FIRST);
  const last = store.get<Touch>(sessionStorage, LAST) || first;
  const cta = store.get<{ label: string; page: string }>(sessionStorage, CTA);
  const trail = store.get<string[]>(sessionStorage, TRAIL) || [];
  const pick = (t: Touch | null, k: (typeof PARAMS)[number]) => t?.[k] || '';
  return {
    lead_source: channelOf(last),
    first_source: channelOf(first),
    utm_source: pick(last, 'utm_source'),
    utm_medium: pick(last, 'utm_medium'),
    utm_campaign: pick(last, 'utm_campaign'),
    utm_term: pick(last, 'utm_term'),
    utm_content: pick(last, 'utm_content'),
    click_id: pick(last, 'gclid') || pick(last, 'gbraid') || pick(last, 'wbraid') || pick(last, 'fbclid') || pick(last, 'msclkid'),
    referrer: last?.referrer || '',
    landing_page: last?.landing || '',
    first_landing_page: first?.landing || '',
    first_visit: first?.at ? first.at.slice(0, 10) : '',
    visits: String(store.get<number>(localStorage, VISITS) || 1),
    cta_clicked: cta ? `${cta.label} (on ${cta.page})` : '',
    pages_viewed: trail.join(' → '),
    device: matchMedia('(max-width: 760px)').matches ? 'Mobile' : matchMedia('(max-width: 1100px)').matches ? 'Tablet' : 'Desktop',
  };
}

/** Sends a conversion event to Google Analytics / Tag Manager / Meta Pixel if any are installed. */
export function reportConversion(name: string, data: Record<string, string>) {
  const w = window as any;
  (w.dataLayer = w.dataLayer || []).push({ event: name, ...data });
  if (typeof w.gtag === 'function') w.gtag('event', name, data);
  if (typeof w.fbq === 'function') w.fbq('track', 'Lead');
}

track();
