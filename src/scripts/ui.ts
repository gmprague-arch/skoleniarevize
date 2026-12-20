// Lehké interakce bez knihoven: odhalení při scrollu, lesk karet, počítadla, menu, hlavička.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Odhalení při scrollu
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px 12% 0px', threshold: 0 });
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

// Lesk sledující kurzor
if (!reduce && matchMedia('(hover: hover)').matches) {
  // jen karty, které lesk opravdu kreslí (.card); max. jednou za snímek, ať se nic netřese
  let raf = 0, last: PointerEvent | null = null;
  document.addEventListener('pointermove', (ev) => {
    last = ev; if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0; const e = last!; const card = (e.target as Element)?.closest?.('.card') as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
      card.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
    });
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

// ===== Poptávka jako košík (localStorage) =====
export type Polozka = { id: string; nazev: string; typ: 'revize' | 'skoleni'; jednotka: string; pocet: number };
const KEY = 'poptavka-v1';
export const cart = {
  get(): Polozka[] { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } },
  set(items: Polozka[]) { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} document.dispatchEvent(new CustomEvent('cart:change')); },
  add(p: Omit<Polozka, 'pocet'>, pocet = 1) { const it = cart.get(); const f = it.find((x) => x.id === p.id); if (f) f.pocet = Math.max(1, pocet); else it.push({ ...p, pocet }); cart.set(it); },
  qty(id: string, pocet: number, meta?: Omit<Polozka, 'pocet'>) { let it = cart.get(); const f = it.find((x) => x.id === id); if (pocet <= 0) it = it.filter((x) => x.id !== id); else if (f) f.pocet = pocet; else if (meta) it.push({ ...meta, pocet }); cart.set(it); },
  clear() { cart.set([]); },
};
(window as any).srCart = cart;

const poptavkaUrl = () => document.querySelector<HTMLAnchorElement>('[data-cart-link]')?.href || 'poptavka';
const syncCart = () => {
  const items = cart.get();
  const n = items.length;
  document.querySelectorAll<HTMLElement>('[data-cart-count]').forEach((el) => { el.textContent = String(n); el.hidden = n === 0; });
  document.querySelectorAll<HTMLElement>('[data-cart-link]').forEach((el) => el.classList.toggle('has-items', n > 0));
  document.querySelectorAll<HTMLButtonElement>('[data-add]').forEach((b) => b.classList.toggle('is-added', items.some((x) => x.id === b.dataset.add)));
};
document.addEventListener('cart:change', syncCart);
addEventListener('storage', (e) => { if (e.key === KEY) syncCart(); });
syncCart();

let toastT: number | undefined;
const toast = (txt: string) => {
  let t = document.querySelector<HTMLElement>('.cart-toast');
  if (!t) {
    t = document.createElement('div'); t.className = 'cart-toast'; t.setAttribute('role', 'status');
    t.innerHTML = '<span class="cart-toast__ico">✓</span><span class="cart-toast__txt"></span><a class="cart-toast__go"></a>';
    document.body.appendChild(t);
  }
  t.querySelector('.cart-toast__txt')!.textContent = txt;
  const go = t.querySelector<HTMLAnchorElement>('.cart-toast__go')!; go.href = poptavkaUrl(); go.textContent = `Zobrazit poptávku (${cart.get().length})`;
  t.classList.add('is-on'); clearTimeout(toastT); toastT = window.setTimeout(() => t!.classList.remove('is-on'), 4200);
};

document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-add]');
  if (!b) return;
  e.preventDefault();
  const id = b.dataset.add!;
  if (cart.get().some((x) => x.id === id)) { location.href = poptavkaUrl(); return; }
  cart.add({ id, nazev: b.dataset.nazev!, typ: b.dataset.typ as Polozka['typ'], jednotka: b.dataset.jednotka || 'ks' });
  document.querySelectorAll<HTMLElement>('[data-cart-link]').forEach((hb) => { hb.classList.remove('bump'); void hb.offsetWidth; hb.classList.add('bump'); });
  toast(`Přidáno: ${b.dataset.nazev}`);
});

// Galerie: šipky, posuvník, jemné automatické posouvání
document.querySelectorAll<HTMLElement>('[data-gal]').forEach((g) => {
  const tr = g.querySelector<HTMLElement>('[data-gal-track]')!; const bar = g.querySelector<HTMLElement>('[data-gal-bar]');
  const prev = g.querySelector<HTMLButtonElement>('[data-gal-prev]'); const next = g.querySelector<HTMLButtonElement>('[data-gal-next]');
  const step = () => (tr.querySelector<HTMLElement>('.gal__item')?.offsetWidth || 300) + 16;
  let raf = 0;
  const upd = () => { raf = 0; const max = tr.scrollWidth - tr.clientWidth; const p = max > 0 ? tr.scrollLeft / max : 0;
    if (bar) { const w = Math.max(.12, tr.clientWidth / tr.scrollWidth); bar.style.width = (w * 100) + '%'; bar.style.transform = `translateX(${p * (1 / w - 1) * 100}%)`; }
    if (prev) prev.disabled = tr.scrollLeft < 4; if (next) next.disabled = tr.scrollLeft > max - 4; };
  tr.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
  addEventListener('resize', upd); upd();
  prev?.addEventListener('click', () => tr.scrollBy({ left: -step() * 2 }));
  next?.addEventListener('click', () => tr.scrollBy({ left: step() * 2 }));
  if (reduce) return;
  let hold = false; let vis = false;
  ['pointerenter', 'touchstart', 'focusin'].forEach((ev) => g.addEventListener(ev, () => { hold = true; }, { passive: true }));
  ['pointerleave', 'focusout'].forEach((ev) => g.addEventListener(ev, () => { hold = false; }));
  new IntersectionObserver((es) => { vis = es[0].isIntersecting; }).observe(g);
  setInterval(() => { if (hold || !vis || document.hidden) return; const max = tr.scrollWidth - tr.clientWidth;
    tr.scrollTo({ left: tr.scrollLeft >= max - 4 ? 0 : Math.min(max, tr.scrollLeft + step()) }); }, 3500);
});
