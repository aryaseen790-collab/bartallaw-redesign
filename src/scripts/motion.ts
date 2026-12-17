// Site-wide motion: scroll reveals, parallax, scroll-linked zoom, 3D tilt, counters and
// a reading-progress bar. Everything is opt-in through data attributes, uses transforms
// and opacity only, and switches off for visitors who prefer reduced motion.
//
//   data-reveal="up|down|left|right|zoom|tilt|flip|blur|clip"   animate in once, when scrolled into view
//   data-reveal-delay="120"                                       extra delay in ms
//   data-stagger                                                  children with data-reveal animate one after another
//   data-split                                                    split a heading into words that rise in
//   data-parallax="0.15"                                          move at a different speed while scrolling (+ = slower)
//   data-zoom="1.18"                                              scale from this value to 1 as it scrolls through view
//   data-scroll-progress                                          sets --progress (0→1) as the element scrolls through view
//   data-tilt                                                     3D tilt + glare following the pointer
//   data-count="37" data-decimals="1"                             count up from 0 when visible

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
const root = document.documentElement;
root.classList.toggle('motion-on', !reduced);
root.classList.toggle('motion-off', reduced);

/* ---------- Split headings into words ---------- */
document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
  if (el.dataset.splitDone) return;
  el.dataset.splitDone = '1';
  const words: string[] = [];
  const walk = (node: Node): string => {
    if (node.nodeType === 3) {
      return (node.textContent || '').split(/(\s+)/).map((w) => {
        if (!w.trim()) return w;
        words.push(w);
        const safe = w.replace(/&/g, '&amp;').replace(/</g, '&lt;');
        return `<span class="w"><span style="--i:${words.length - 1}">${safe}</span></span>`;
      }).join('');
    }
    if (node.nodeType === 1) {
      const e = node as HTMLElement;
      const inner = [...e.childNodes].map(walk).join('');
      const attrs = [...e.attributes].map((a) => ` ${a.name}="${a.value.replace(/"/g, '&quot;')}"`).join('');
      return `<${e.tagName.toLowerCase()}${attrs}>${inner}</${e.tagName.toLowerCase()}>`;
    }
    return '';
  };
  el.setAttribute('aria-label', el.textContent?.replace(/\s+/g, ' ').trim() || '');
  el.innerHTML = [...el.childNodes].map(walk).join('');
  el.querySelectorAll('.w').forEach((w) => w.setAttribute('aria-hidden', 'true'));
  if (!el.dataset.reveal) el.dataset.reveal = 'words';
});

/* ---------- Reveal on scroll ---------- */
document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
  const step = Number(group.dataset.stagger) || 90;
  group.querySelectorAll<HTMLElement>(':scope > [data-reveal], :scope > * > [data-reveal]').forEach((el, i) => {
    if (!el.dataset.revealDelay) el.dataset.revealDelay = String(i * step);
  });
});

const revealEls = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
revealEls.forEach((el) => {
  if (el.dataset.revealDelay) el.style.setProperty('--reveal-delay', `${el.dataset.revealDelay}ms`);
});

if (reduced || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0 }); // threshold 0: tall elements must still trigger
  revealEls.forEach((el) => io.observe(el));
  // Anything already above the fold appears without waiting
  requestAnimationFrame(() => revealEls.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.92 && r.bottom > 0) el.classList.add('is-in');
  }));
}

/* ---------- Counters ---------- */
const counters = [...document.querySelectorAll<HTMLElement>('[data-count]')];
const runCounter = (el: HTMLElement) => {
  const target = Number(el.dataset.count);
  const decimals = Number(el.dataset.decimals || 0);
  const suffix = el.dataset.suffix || '';
  if (reduced) { el.textContent = target.toFixed(decimals) + suffix; return; }
  const dur = 1600; const t0 = performance.now();
  const tick = (now: number) => {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = (target * eased).toFixed(decimals) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
if (counters.length) {
  const cio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { runCounter(e.target as HTMLElement); cio.unobserve(e.target); }
  }), { threshold: 0.5 });
  counters.forEach((c) => cio.observe(c));
}

/* ---------- Scroll-linked effects (parallax, zoom, progress) ---------- */
type Linked = { el: HTMLElement; kind: 'parallax' | 'zoom' | 'progress'; amount: number; visible: boolean };
const linked: Linked[] = [];
if (!reduced) {
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => linked.push({ el, kind: 'parallax', amount: Number(el.dataset.parallax) || 0.15, visible: false }));
  document.querySelectorAll<HTMLElement>('[data-zoom]').forEach((el) => linked.push({ el, kind: 'zoom', amount: Number(el.dataset.zoom) || 1.18, visible: false }));
}
document.querySelectorAll<HTMLElement>('[data-scroll-progress]').forEach((el) => linked.push({ el, kind: 'progress', amount: 0, visible: false }));

const bar = document.querySelector<HTMLElement>('[data-reading-bar]');
let ticking = false;
const update = () => {
  ticking = false;
  const vh = innerHeight;
  for (const l of linked) {
    if (!l.visible) continue;
    const r = l.el.getBoundingClientRect();
    // 0 when the element's top enters at the bottom of the screen, 1 when its bottom leaves at the top
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
    if (l.kind === 'parallax') l.el.style.setProperty('--parallax', `${((p - 0.5) * l.amount * -200).toFixed(1)}px`);
    else if (l.kind === 'zoom') l.el.style.setProperty('--zoom', (l.amount - (l.amount - 1) * Math.min(1, p * 1.6)).toFixed(4));
    else {
      // progress across the element itself: 0 at its top reaching mid-screen, 1 at its bottom reaching mid-screen
      const q = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      l.el.style.setProperty('--progress', q.toFixed(4));
    }
  }
  if (bar) {
    const max = document.documentElement.scrollHeight - vh;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  }
  root.style.setProperty('--scroll-y', String(Math.round(scrollY)));
};
const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

if (linked.length) {
  const lio = new IntersectionObserver((entries) => entries.forEach((e) => {
    const l = linked.find((x) => x.el === e.target);
    if (l) l.visible = e.isIntersecting;
  }), { rootMargin: '20% 0px 20% 0px' });
  linked.forEach((l) => lio.observe(l.el));
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });
requestAnimationFrame(update);
setTimeout(update, 120);

/* ---------- 3D tilt with glare ---------- */
if (!reduced && finePointer) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const max = Number(el.dataset.tilt) || 8;
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--rx', `${((0.5 - y) * max).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${((x - 0.5) * max).toFixed(2)}deg`);
        el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
        el.classList.add('is-tilting');
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });

  // Magnetic pull on primary buttons
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px`);
      el.style.setProperty('--my', `${((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1)}px`);
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); });
  });
}
