import site from '../src/data/site.json' with { type: 'json' };
import products from '../src/data/products.json' with { type: 'json' };

export interface Env {
  ASSETS?: { fetch(request: Request): Promise<Response> };
  CHECKOUT_LIMIT?: { limit(options: { key: string }): Promise<{ success: boolean }> };
  STRIPE_SECRET_KEY?: string;
}
type Lang = 'es' | 'en' | 'fr';
export type Settings = Pick<typeof site, 'productsConfirmed' | 'delivery'>;

const STRIPE_VERSION = '2026-12-16.endive';
const pages: Record<Lang, { shop: string; thanks: string; locale: string; pickup: string; delivery: string }> = {
  es: { shop: '/tienda/', thanks: '/gracias/', locale: 'es-419', pickup: 'Recoges en Ixtapa-Zihuatanejo. Te escribimos para acordar el día.', delivery: 'Entrega local' },
  en: { shop: '/en/shop/', thanks: '/en/thank-you/', locale: 'en', pickup: "Pickup in Ixtapa-Zihuatanejo. We'll message you to agree on a day.", delivery: 'Local delivery' },
  fr: { shop: '/fr/boutique/', thanks: '/fr/merci/', locale: 'fr', pickup: 'Retrait à Ixtapa-Zihuatanejo. Nous vous écrirons pour convenir du jour.', delivery: 'Livraison locale' },
};

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

const isLiveKey = (key: string) => !/^(sk|rk)_test_/.test(key);

/** Payments open only with a key, and live money only once the real catalogue is confirmed. */
export function paymentsOpen(env: Env, settings: Settings = site): boolean {
  const key = env.STRIPE_SECRET_KEY;
  return !!key && (settings.productsConfirmed || !isLiveKey(key));
}

/** Builds the Stripe form from ids only. Prices always come from products.json, never from the browser. */
export function buildSession(input: unknown, origin: string, settings: Settings = site): URLSearchParams | null {
  const { lang, items } = (input ?? {}) as { lang?: unknown; items?: unknown };
  if (lang !== 'es' && lang !== 'en' && lang !== 'fr') return null;
  if (!Array.isArray(items) || items.length < 1 || items.length > 20) return null;
  const page = pages[lang];
  const form = new URLSearchParams({
    mode: 'payment',
    locale: page.locale,
    success_url: origin + page.thanks,
    cancel_url: origin + page.shop,
    'phone_number_collection[enabled]': 'true',
    'metadata[lang]': lang,
  });
  for (const [i, item] of items.entries()) {
    const product = products.find((p) => p.id === item?.id);
    const variant = product?.variants.find((v) => v.id === item?.variant);
    const qty = item?.qty;
    if (!product || !variant || !Number.isInteger(qty) || qty < 1 || qty > 10) return null;
    const line = `line_items[${i}]`;
    form.set(`${line}[quantity]`, String(qty));
    form.set(`${line}[price_data][currency]`, 'mxn');
    form.set(`${line}[price_data][unit_amount]`, String(Math.round(variant.price * 100)));
    form.set(`${line}[price_data][product_data][name]`, `${product.name[lang]} (${variant.label})`);
    form.set(`${line}[price_data][product_data][metadata][sku]`, `${product.id}/${variant.id}`);
  }
  if (settings.delivery.enabled) {
    form.set('shipping_address_collection[allowed_countries][0]', 'MX');
    form.set('shipping_options[0][shipping_rate_data][type]', 'fixed_amount');
    form.set('shipping_options[0][shipping_rate_data][display_name]', page.delivery);
    form.set('shipping_options[0][shipping_rate_data][fixed_amount][amount]', String(Math.round(settings.delivery.price * 100)));
    form.set('shipping_options[0][shipping_rate_data][fixed_amount][currency]', 'mxn');
  } else {
    form.set('custom_text[submit][message]', page.pickup);
  }
  return form;
}

async function checkout(request: Request, env: Env): Promise<Response> {
  const { origin } = new URL(request.url);
  if (request.headers.get('Origin') !== origin) return json({ error: 'forbidden' }, 403);
  if (!paymentsOpen(env)) return json({ error: 'payments_closed' }, 503);
  const key = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  if (env.CHECKOUT_LIMIT && !(await env.CHECKOUT_LIMIT.limit({ key })).success) return json({ error: 'slow_down' }, 429);

  const form = buildSession(await request.json().catch(() => null), origin);
  if (!form) return json({ error: 'bad_cart' }, 400);

  const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, 'Stripe-Version': STRIPE_VERSION },
    body: form,
  });
  const session = (await response.json().catch(() => ({}))) as { url?: string; error?: { type?: string; code?: string } };
  if (!response.ok || !session.url) {
    console.error('Stripe refused the checkout', response.status, session.error?.type, session.error?.code);
    return json({ error: 'stripe' }, 502);
  }
  return json({ url: session.url });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/status' && request.method === 'GET') return json({ payments: paymentsOpen(env) });
    if (pathname === '/api/checkout') {
      return request.method === 'POST' ? checkout(request, env) : json({ error: 'method' }, 405);
    }
    if (pathname.startsWith('/api/') || !env.ASSETS) return json({ error: 'not_found' }, 404);
    return env.ASSETS.fetch(request);
  },
};
