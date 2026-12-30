import { routes, servicePaths, absolute, langs, htmlLang, type Lang } from '../i18n';
import services from '../data/services.json';
import site from '../data/site.json';

export function GET() {
  const pages: Record<Lang, string>[] = [routes.home, routes.services, ...services.map((s) => servicePaths(s.slug)), routes.photos];
  if (site.productsConfirmed) pages.push(routes.shop);
  const urls = pages.flatMap((page) => langs.map((lang) => `<url><loc>${absolute(page[lang])}</loc>${langs
    .map((l) => `<xhtml:link rel="alternate" hreflang="${htmlLang[l]}" href="${absolute(page[l])}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${absolute(page.es)}"/></url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
