import { existsSync } from 'node:fs';
import { absolute, htmlLang, t, type Lang } from './i18n';

/** The video capsule in this language, or null while public/media/capsule-<lang>.mp4 (and .jpg) don't exist. */
export function capsule(lang: Lang) {
  const base = `/media/capsule-${lang}`;
  if (!existsSync(`public${base}.mp4`) || !existsSync(`public${base}.jpg`)) return null;
  return { video: `${base}.mp4`, poster: `${base}.jpg` };
}

export function capsuleSchema(lang: Lang) {
  const c = capsule(lang);
  return c && {
    '@context': 'https://schema.org', '@type': 'VideoObject', name: t[lang].capsule.name, description: t[lang].capsule.description,
    thumbnailUrl: absolute(c.poster), contentUrl: absolute(c.video), uploadDate: '2026-12-30T13:00:00-06:00', duration: 'PT42S', inLanguage: htmlLang[lang],
  };
}
