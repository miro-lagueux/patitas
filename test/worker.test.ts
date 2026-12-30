import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import worker, { buildSession, paymentsOpen } from '../worker/index.ts';
import products from '../src/data/products.json' with { type: 'json' };
import site from '../src/data/site.json' with { type: 'json' };

const origin = 'https://patitasixtapa.com';
const [p] = products;
const cart = { lang: 'fr', items: [{ id: p.id, variant: p.variants[0].id, qty: 2, price: 1 }] };
const post = (body: unknown, headers: Record<string, string> = { Origin: origin }) =>
  new Request(`${origin}/api/checkout`, { method: 'POST', headers, body: JSON.stringify(body) });

test('prices come from the catalogue, not the browser', () => {
  const form = buildSession(cart, origin)!;
  assert.equal(form.get('line_items[0][price_data][unit_amount]'), String(p.variants[0].price * 100));
  assert.equal(form.get('line_items[0][price_data][currency]'), 'mxn');
  assert.equal(form.get('success_url'), `${origin}/fr/merci/`);
});

test('bad carts are refused', () => {
  const item = cart.items[0];
  for (const items of [[], null, [null], [{ ...item, id: 'x' }], [{ ...item, variant: 'x' }], [{ ...item, qty: 0 }], [{ ...item, qty: 1.5 }], [{ ...item, qty: 11 }], Array(21).fill(item)]) {
    assert.equal(buildSession({ lang: 'es', items }, origin), null);
  }
  assert.equal(buildSession({ ...cart, lang: 'de' }, origin), null);
  assert.equal(buildSession(null, origin), null);
});

test('delivery adds an address and a rate only when switched on', () => {
  assert.equal(buildSession(cart, origin, { productsConfirmed: true, delivery: { enabled: false, price: 0 } })!.has('shipping_address_collection[allowed_countries][0]'), false);
  const on = buildSession(cart, origin, { productsConfirmed: true, delivery: { enabled: true, price: 80 } })!;
  assert.equal(on.get('shipping_options[0][shipping_rate_data][fixed_amount][amount]'), '8000');
});

test('a live key cannot charge for sample products', () => {
  const sample = { ...site, productsConfirmed: false }, real = { ...site, productsConfirmed: true };
  assert.equal(paymentsOpen({}, real), false);
  assert.equal(paymentsOpen({ STRIPE_SECRET_KEY: 'sk_test_1' }, sample), true);
  assert.equal(paymentsOpen({ STRIPE_SECRET_KEY: 'sk_live_1' }, sample), false);
  assert.equal(paymentsOpen({ STRIPE_SECRET_KEY: 'sk_live_1' }, real), true);
});

test('checkout answers', async () => {
  const env = { STRIPE_SECRET_KEY: 'sk_test_1' };
  assert.equal((await worker.fetch(post(cart), {})).status, 503);
  assert.equal((await worker.fetch(post(cart, { Origin: 'https://evil.example' }), env)).status, 403);
  assert.equal((await worker.fetch(post({}), env)).status, 400);
  assert.equal((await worker.fetch(post(cart), { ...env, CHECKOUT_LIMIT: { limit: async () => ({ success: false }) } })).status, 429);
  const stripe = mock.method(globalThis, 'fetch', async () => Response.json({ url: 'https://checkout.stripe.com/x' }));
  assert.deepEqual(await (await worker.fetch(post(cart), env)).json(), { url: 'https://checkout.stripe.com/x' });
  stripe.mock.mockImplementation(async () => Response.json({ error: { type: 'invalid_request_error' } }, { status: 400 }));
  assert.equal((await worker.fetch(post(cart), env)).status, 502);
  stripe.mock.restore();
});
