type Variant = [label: string, price: number];
interface Config {
  lang: 'es' | 'en' | 'fr'; whatsapp: string; added: string; cart: Record<string, string>;
  catalog: Record<string, { name: string; variants: Record<string, Variant> }>;
}
interface Line { id: string; variant: string; qty: number }

const $ = <T extends HTMLElement = HTMLElement>(q: string, root: ParentNode = document) => root.querySelector<T>(q);
const $$ = <T extends HTMLElement = HTMLElement>(q: string, root: ParentNode = document) => [...root.querySelectorAll<T>(q)];
const config: Config = JSON.parse($('#config')!.textContent!);
const money = (n: number) => `$${n.toLocaleString(config.lang === 'fr' ? 'fr-CA' : 'en-US')}`;
const whatsapp = (text: string) => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const play = (v: HTMLVideoElement | null) => void v?.play().catch(() => {});

const shrink = () => document.body.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', shrink, { passive: true });
shrink();

const menu = $('[data-menu]')!;
menu.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menu.setAttribute('aria-expanded', String(open));
});

const paw = $('[data-paw]');
if (paw) {
  const ids = $$('[data-pane]', paw).map((p) => p.dataset.pane!);
  const pause = $('[data-pause]', paw)!;
  let current = 0;
  let playing = !calm;
  let rotating = playing;
  const show = (id: string) => {
    current = ids.indexOf(id);
    for (const pane of $$('[data-pane]', paw)) {
      const on = pane.dataset.pane === id;
      pane.hidden = !on;
      const video = $<HTMLVideoElement>('video', pane);
      if (on && playing) play(video); else video?.pause();
    }
    for (const info of $$('[data-info]', paw)) info.hidden = info.dataset.info !== id;
    for (const el of paw.querySelectorAll<HTMLElement | SVGElement>('[data-pick]')) {
      el.classList.toggle('on', el.dataset.pick === id);
      if (el instanceof HTMLButtonElement) el.setAttribute('aria-pressed', String(el.dataset.pick === id));
    }
  };
  const label = () => {
    paw.classList.toggle('paused', !playing);
    pause.setAttribute('aria-label', playing ? pause.dataset.stop! : pause.dataset.play!);
  };
  for (const el of paw.querySelectorAll<HTMLElement | SVGElement>('[data-pick]')) {
    el.addEventListener('click', () => { rotating = false; show(el.dataset.pick!); });
  }
  pause.addEventListener('click', () => { playing = !playing; rotating = playing; label(); show(ids[current]); });
  setInterval(() => { if (rotating && !document.hidden && !paw.matches(':hover, :focus-within')) show(ids[(current + 1) % ids.length]); }, 5500);
  label();
  show(ids[0]);
}

const capsule = $('[data-capsule]');
if (capsule) {
  const video = $<HTMLVideoElement>('video', capsule)!;
  const sound = $('[data-sound]', capsule)!;
  const toggle = $('[data-toggle]', capsule)!;
  let stopped = calm;
  const label = () => {
    capsule.classList.toggle('paused', video.paused);
    toggle.setAttribute('aria-label', video.paused ? toggle.dataset.play! : toggle.dataset.stop!);
    sound.textContent = video.muted ? sound.dataset.off! : sound.dataset.on!;
  };
  for (const event of ['play', 'pause', 'volumechange', 'ended']) video.addEventListener(event, label);
  const flip = () => { stopped = !video.paused; if (video.paused) play(video); else video.pause(); };
  toggle.addEventListener('click', flip);
  video.addEventListener('click', flip);
  // With sound it plays once from the start. Muted, it loops.
  sound.addEventListener('click', () => {
    video.muted = !video.muted;
    video.loop = video.muted;
    if (!video.muted) video.currentTime = 0;
    stopped = false;
    play(video);
  });
  video.addEventListener('ended', () => { stopped = true; });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) video.pause(); else if (!stopped) play(video); }, { threshold: 0.25 }).observe(video);
  label();
}

if (!calm) {
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? play(e.target as HTMLVideoElement) : (e.target as HTMLVideoElement).pause();
  }, { threshold: 0.4 });
  $$('[data-inview]').forEach((v) => seen.observe(v));
}

const booking = $<HTMLFormElement>('[data-booking]');
const writeBooking = () => {
  if (!booking) return;
  const m = JSON.parse(booking.dataset.msg!) as Record<string, string>;
  const data = new FormData(booking);
  const date = String(data.get('date') ?? '');
  const day = date && new Date(`${date}T12:00`).toLocaleDateString(config.lang === 'es' ? 'es-MX' : config.lang, { weekday: 'long', day: 'numeric', month: 'long' });
  const pairs: [string, unknown][] = [[m.service, data.get('service')], [m.pet, String(data.get('pet') ?? '').trim()], [m.kind, data.get('kind')], [m.size, data.get('size')], [m.coat, data.get('coat')], [m.behavior, data.get('behavior')], [m.date, day]];
  const text = [m.hi, ...pairs.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`), ...(data.get('home') ? [m.home] : [])].join('\n');
  $('[data-preview]')!.textContent = text;
  $<HTMLAnchorElement>('[data-send]')!.href = whatsapp(text);
};
if (booking) {
  const now = new Date();
  $<HTMLInputElement>('#b-date')!.min = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  booking.addEventListener('input', writeBooking);
  booking.addEventListener('submit', (e) => { e.preventDefault(); $('[data-send]')!.click(); });
  $$('[data-book]').forEach((a) => a.addEventListener('click', () => {
    const select = $<HTMLSelectElement>('#b-service')!;
    if (!a.dataset.book) return;
    select.selectedIndex = [...select.options].findIndex((o) => o.dataset.id === a.dataset.book);
    writeBooking();
  }));
  writeBooking();
}

const lightbox = $<HTMLDialogElement>('[data-lightbox]');
if (lightbox) {
  const items = $$('[data-gallery] button');
  const stage = $('[data-stage]', lightbox)!;
  let at = 0;
  const show = (i: number) => {
    at = (i + items.length) % items.length;
    const item = items[at];
    const alt = $<HTMLImageElement>('img', item)!.alt;
    const media = document.createElement(item.dataset.type === 'video' ? 'video' : 'img');
    if (media instanceof HTMLVideoElement) Object.assign(media, { controls: true, loop: true, muted: true, playsInline: true, autoplay: !calm });
    else media.alt = alt;
    media.src = item.dataset.full!;
    stage.replaceChildren(media);
    $('[data-caption]', lightbox)!.textContent = alt;
  };
  items.forEach((item, i) => item.addEventListener('click', () => { show(i); lightbox.showModal(); }));
  $('[data-prev]', lightbox)!.addEventListener('click', () => show(at - 1));
  $('[data-next]', lightbox)!.addEventListener('click', () => show(at + 1));
  $('[data-close]', lightbox)!.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('keydown', (e) => {
    if ((e.target as HTMLElement).tagName === 'VIDEO') return;
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
  lightbox.addEventListener('close', () => { stage.replaceChildren(); items[at].focus(); });
}

const KEY = 'patitas-cart';
const load = (): Line[] => {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((l) => config.catalog[l?.id]?.variants[l?.variant] && Number.isInteger(l.qty) && l.qty > 0 && l.qty <= 10) : [];
  } catch { return []; }
};
let lines = load();
const cart = $<HTMLDialogElement>('[data-cart]')!;
const pay = $<HTMLButtonElement>('[data-pay]', cart)!;
const ask = $<HTMLAnchorElement>('[data-ask]', cart)!;
const note = $('[data-cart-note]', cart)!;
const variantOf = (l: Line) => config.catalog[l.id].variants[l.variant];

const button = (text: string, label: string, run: () => void, disabled = false) => {
  const b = document.createElement('button');
  Object.assign(b, { type: 'button', textContent: text, disabled, onclick: run });
  b.setAttribute('aria-label', label);
  return b;
};
const draw = () => {
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const badge = $('[data-cart-count]')!;
  badge.textContent = String(count);
  badge.hidden = !count;
  $('[data-cart-open]')!.setAttribute('aria-label', `${config.cart.open} (${count})`);
  $('[data-cart-empty]', cart)!.hidden = !!count;
  $('[data-cart-foot]', cart)!.hidden = !count;
  $('[data-cart-total]', cart)!.textContent = `${money(lines.reduce((n, l) => n + l.qty * variantOf(l)[1], 0))} MXN`;
  $('[data-cart-list]', cart)!.replaceChildren(...lines.map((l) => {
    const [label, price] = variantOf(l);
    const full = `${config.catalog[l.id].name} (${label})`;
    const li = document.createElement('li');
    const name = Object.assign(document.createElement('span'), { className: 'line-name', textContent: full });
    const qty = Object.assign(document.createElement('span'), { className: 'qty' });
    qty.append(
      button('−', `${config.cart.less}: ${full}`, () => change(l, -1)),
      Object.assign(document.createElement('b'), { textContent: String(l.qty) }),
      button('+', `${config.cart.more}: ${full}`, () => change(l, 1), l.qty >= 10),
    );
    li.append(name, qty, Object.assign(document.createElement('span'), { className: 'line-price', textContent: `${money(price * l.qty)} MXN` }));
    return li;
  }));
  ask.href = whatsapp([config.cart.message, ...lines.map((l) => `${l.qty} x ${config.catalog[l.id].name} (${variantOf(l)[0]})`)].join('\n'));
};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* private mode */ } draw(); };
const change = (l: Line, by: number) => {
  const index = lines.indexOf(l);
  l.qty += by;
  lines = lines.filter((x) => x.qty > 0);
  save();
  (cart.querySelectorAll<HTMLElement>('.qty')[Math.min(index, lines.length - 1)]?.querySelector<HTMLElement>('button:not(:disabled)') ?? $('[data-cart-close]', cart)!).focus();
};

let toastTimer = 0;
const toast = (text: string) => {
  const el = $('[data-toast]')!;
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('show'), 2200);
};
$$('[data-product]').forEach((card) => {
  const chosen = () => $<HTMLInputElement>('input:checked', card)!;
  card.addEventListener('change', () => { $('[data-product-price]', card)!.firstChild!.textContent = `${money(Number(chosen().dataset.price))} `; });
  $('[data-add]', card)!.addEventListener('click', () => {
    const id = card.dataset.product!, variant = chosen().value;
    const line = lines.find((l) => l.id === id && l.variant === variant);
    if (line) line.qty = Math.min(10, line.qty + 1); else lines.push({ id, variant, qty: 1 });
    save();
    toast(config.added);
  });
});

let canPay: boolean | undefined;
const setPayments = (on: boolean) => {
  pay.hidden = !on;
  ask.hidden = on;
  $('[data-pay-info]', cart)!.hidden = !on;
  note.textContent = on ? '' : config.cart.closed;
};
$('[data-cart-open]')!.addEventListener('click', async () => {
  cart.showModal();
  if (canPay === undefined) {
    try { canPay = (await (await fetch('/api/status')).json()).payments === true; } catch { canPay = false; }
  }
  setPayments(canPay);
});
$('[data-cart-close]')!.addEventListener('click', () => cart.close());
cart.addEventListener('click', (e) => { if (e.target === cart) cart.close(); });
pay.addEventListener('click', async () => {
  pay.disabled = true;
  pay.textContent = config.cart.paying;
  try {
    const response = await fetch('/api/checkout', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang: config.lang, items: lines }),
    });
    const { url } = await response.json();
    if (!response.ok || !url) throw new Error('checkout');
    location.assign(url);
  } catch {
    note.textContent = config.cart.error;
    ask.hidden = false;
    pay.disabled = false;
    pay.textContent = config.cart.pay;
  }
});
addEventListener('pageshow', () => { pay.disabled = false; pay.textContent = config.cart.pay; });
if ($('[data-thanks]')) { lines = []; save(); }
draw();
