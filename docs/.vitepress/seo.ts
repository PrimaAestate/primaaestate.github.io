import type { HeadConfig, PageData } from 'vitepress';
import { APP_NAMES } from '../components/changelog.js';
import { LOCALES, localeOfPath, prefixOf } from '../i18n/locales.js';
import { loadStrings } from '../i18n/load.js';

export const SITE = 'https://www.primaaestate.cloud';
// Bump this when replacing docs/public/og-default.jpg so crawlers refetch the card.
const OG_DEFAULT = `${SITE}/og-default.jpg?v=20270101`;

// "zh-cn/apps/nomedia.md" -> "apps/nomedia"
function pageOf(relativePath: string) {
  const { code } = localeOfPath(relativePath);
  const path = code === 'en' ? relativePath : relativePath.slice(code.length + 1);
  return path.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
}

const appSlug = (page: string) => (page.startsWith('apps/') ? page.slice('apps/'.length) : '');

export function pageMeta(pageData: PageData) {
  const t = loadStrings(localeOfPath(pageData.relativePath).code);
  const page = pageOf(pageData.relativePath);
  const slug = appSlug(page);
  if (page === '') return { title: 'Prima Aestate', titleTemplate: t.site.homeTitleTemplate, description: t.site.homeDescription };
  if (slug) return { title: APP_NAMES[slug], description: t.apps[slug].description };
  if (page === 'updates') return { title: t.updates.title, description: t.updates.description };
  if (page === 'Feedback') return { title: t.feedback.title, description: t.site.description };
  return { description: t.site.description };
}

export function headTags(pageData: PageData): HeadConfig[] {
  if (pageData.isNotFound) return [];
  const locale = localeOfPath(pageData.relativePath);
  const page = pageOf(pageData.relativePath);
  const slug = appSlug(page);
  const urlFor = (code: string) => `${SITE}${prefixOf(code)}/${page}`;
  const title = page === ''
    ? `Prima Aestate | ${loadStrings(locale.code).site.homeTitleTemplate}`
    : `${pageData.title} | Prima Aestate`;
  const image = slug ? `${SITE}/img/apps/${slug}/og.jpg` : OG_DEFAULT;
  const tags: HeadConfig[] = [
    ['link', { rel: 'canonical', href: urlFor(locale.code) }],
    ...LOCALES.map((l): HeadConfig => ['link', { rel: 'alternate', hreflang: l.lang, href: urlFor(l.code) }]),
    ['link', { rel: 'alternate', hreflang: 'x-default', href: urlFor('en') }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: locale.lang.replace('-', '_') }],
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:description', content: pageData.description }],
    ['meta', { property: 'og:url', content: urlFor(locale.code) }],
    ['meta', { property: 'og:image', content: image }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: title }],
    ['meta', { name: 'twitter:description', content: pageData.description }],
    ['meta', { name: 'twitter:image', content: image }],
  ];
  if (page === '') {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: 'Prima Aestate',
          url: SITE,
          logo: `${SITE}/favicon.svg`,
          email: 'support@primaaestate.cloud',
          sameAs: [
            'https://github.com/PrimaAestate',
            'https://x.com/Bellis_Light',
          ],
        },
        {
          '@type': 'WebSite',
          name: 'Prima Aestate',
          url: urlFor(locale.code),
          description: pageData.description,
          inLanguage: locale.lang,
          publisher: {
            '@type': 'Organization',
            name: 'Prima Aestate',
            url: SITE,
          },
        },
      ],
    };
    tags.push(['script', { type: 'application/ld+json' }, JSON.stringify(jsonLd).replace(/</g, '\\u003c')]);
  }
  return tags;
}
