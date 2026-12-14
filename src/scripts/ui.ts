// Lehké interakce bez knihoven: odhalení při scrollu, lesk karet, počítadla, menu, hlavička.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Odhalení při scrollu
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

// Lesk sledující kurzor
if (!reduce && matchMedia('(hover: hover)').matches) {
  document.addEventListener('pointermove', (ev) => {
    const card = (ev.target as Element)?.closest?.('.card, [data-shine]') as HTMLElement | null;
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${ev.clientX - r.left}px`);
    card.style.setProperty('--my', `${ev.clientY - r.top}px`);
  }, { passive: true });
}

// Animovaná počítadla
const fmt = new Intl.NumberFormat('cs-CZ');
const cio = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const el = e.target as HTMLElement; cio.unobserve(el);
    const to = Number(el.dataset.count); const plus = el.dataset.plus === '1';
    if (reduce) { el.textContent = fmt.format(to) + (plus ? '+' : ''); continue; }
    const dur = 1800; const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur); const v = Math.round(to * (1 - Math.pow(1 - p, 4)));
      el.textContent = fmt.format(v) + (plus && p === 1 ? '+' : '');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}, { threshold: 0.4 });
document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));

// Hlavička: stav po odscrollování
const header = document.querySelector('.site-header');
const onScroll = () => header?.classList.toggle('is-scrolled', scrollY > 24);
onScroll(); addEventListener('scroll', onScroll, { passive: true });

// Mobilní menu
const toggle = document.querySelector('[data-menu-toggle]');
toggle?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  toggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.mobile-nav a').forEach((a) => a.addEventListener('click', () => document.body.classList.remove('menu-open')));

// Rozbalovací FAQ: plynulé otevření
document.querySelectorAll<HTMLDetailsElement>('details.faq-item').forEach((d) => {
  d.addEventListener('toggle', () => {
    if (d.open) document.querySelectorAll<HTMLDetailsElement>('details.faq-item[open]').forEach((o) => { if (o !== d && o.closest('[data-accordion]') === d.closest('[data-accordion]')) o.open = false; });
  });
});

// Odkazy „Poptat školení / revizi“ na stránce, kde už formulář je: přepnout typ a sjet k němu (bez načtení stránky)
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="poptavka"]');
  const form = document.querySelector<HTMLElement>('[data-inquiry]');
  if (!a || !form || !form.querySelector('[data-tab]')) return;
  const typ = new URL(a.href, location.href).searchParams.get('typ');
  e.preventDefault();
  if (typ) form.querySelector<HTMLButtonElement>(`[data-tab="${typ}"]`)?.click();
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
