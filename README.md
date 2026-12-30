# Patitas, spa de mascotas

Website for patitasixtapa.com in Mexican Spanish (`/`), English (`/en/`) and French (`/fr/`).
Astro builds static pages, and a small Cloudflare Worker (`worker/index.ts`) opens Stripe Checkout.

## Change something

| What | Where |
| --- | --- |
| Service text and approximate prices (`guide`) | `src/data/services.json` |
| Products and prices | `src/data/products.json` |
| Phone, WhatsApp, Facebook, Instagram, map, delivery | `src/data/site.json` |
| Photos | add the file to `src/assets/photos/`, then a line in `src/data/gallery.json` |
| All other text | `src/i18n.ts` |

Phone photos carry the GPS position where they were taken. Remove it before adding them
(`mogrify -strip photo.jpg`), because this repository is public.

## Video capsule

The front page shows `public/media/capsule-<lang>.mp4` with its poster `capsule-<lang>.jpg` (`es`, `en`, `fr`). A language
without those two files shows the service circle instead. Keep each video 720 x 1280 and under about 5 MB:
`ffmpeg -i in.mp4 -vf scale=720:-2 -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart out.mp4`

## Placeholder pictures

The pictures in `src/assets/concepts/` are temporary concepts, not photos of the place. To swap in real ones, replace
`bath.jpg`, `grooming.jpg` and `yard.jpg` there, and `public/media/boarding.jpg` (square, 800 px) for the front page.
Then update `placeAlt` in `src/i18n.ts`.

## Service prices

The ranges in `services.json` are estimates from other Mexican pet businesses, checked in December 2026.
Karla has not confirmed them yet.

## Sample products

The shop's products and prices are made up for now. In `src/data/site.json`, `productsConfirmed: true`
removes the labels from the shop, lets Google index it, and lets a live Stripe key charge.
Until then the Worker refuses live keys, so nobody can pay for a sample product.

## Run and deploy

`npm ci`, then `npm run dev` for the pages, or `npm start` for the pages and the Worker. `npm test` checks the checkout.

Cloudflare Workers Builds deploys `main`. Deploy command: `npx wrangler deploy`. It builds the site itself, so the
build command can stay empty. The Worker in Cloudflare must be named `patitas`, like in `wrangler.jsonc`.

## Turn on payments

1. Open the Stripe account in Mexico, and switch on cards and OXXO under Settings > Payment methods.
2. In Cloudflare, open the Worker > Settings > Variables and Secrets, and add the secret `STRIPE_SECRET_KEY`.
   Start with a test key (`sk_test_...`) and place a test order. Never put a key in this repository.
3. Publish the privacy notice and the shop's terms, which Mexican law asks of an online shop.
4. Replace the sample products, set `productsConfirmed` to `true`, then switch to the live key.

Orders and payments appear in the Stripe dashboard. An OXXO order is paid only once Stripe marks it as succeeded.
Delivery is off, so orders are pickup only. Turn it on under `delivery` in `src/data/site.json`.
