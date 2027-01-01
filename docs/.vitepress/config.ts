import { defineConfig } from "vitepress";
import { LOCALES, prefixOf, format } from '../i18n/locales.js';
import { loadStrings, APP_SLUGS } from '../i18n/load.js';
import { APP_NAMES } from '../components/changelog.js';
import { SITE, pageMeta, headTags } from './seo';

// Google Analytics 4 measurement ID. Set to '' to disable.
const GA_ID = 'G-S66MPLRFJZ';

function themeFor(code: string) {
  const t = loadStrings(code).theme;
  const prefix = prefixOf(code);
  const footerLinks = [
    `<a href="mailto:support@primaaestate.cloud">${t.contact}</a>`,
    `<a href="${prefix}/Feedback">${t.feedback}</a>`,
    `<a href="${prefix}/PrivacyPolicy">${t.privacy}</a>`,
    `<a href="${prefix}/TermsOfService">${t.terms}</a>`,
  ].join('<span class="footer-sep" aria-hidden="true">·</span>');
  return {
    nav: [
      { text: t.home, link: `${prefix}/` },
      { text: t.apps, items: APP_SLUGS.map((slug: string) => ({ text: APP_NAMES[slug], link: `${prefix}/apps/${slug}` })) },
      { text: t.updates, link: `${prefix}/updates` },
      { text: t.feedback, link: `${prefix}/Feedback` },
    ],
    footer: {
      message: `<span class="footer-links">${footerLinks}</span>`,
      copyright: format(t.copyright, { year: new Date().getFullYear() }),
    },
    lastUpdatedText: t.lastUpdated,
    outlineTitle: t.outline,
    returnToTopLabel: t.returnToTop,
    sidebarMenuLabel: t.menu,
    darkModeSwitchLabel: t.appearance,
    langMenuLabel: t.language,
    docFooter: { prev: t.previousPage, next: t.nextPage },
  };
}

export default defineConfig({
  appearance: true,
  title: 'Prima Aestate',
  cleanUrls: true,
  sitemap: { hostname: SITE },
  // English templates live in [locale]/en but are served from the root.
  rewrites: {
    'en/index.md': 'index.md',
    'en/updates.md': 'updates.md',
    'en/Feedback.md': 'Feedback.md',
    ...Object.fromEntries(APP_SLUGS.map((slug: string) => [`en/apps/${slug}.md`, `apps/${slug}.md`])),
  },
  locales: Object.fromEntries(
    LOCALES.map(({ code, lang, label }) => [
      code === 'en' ? 'root' : code,
      { label, lang, description: loadStrings(code).site.description, themeConfig: themeFor(code) },
    ]),
  ),
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { property: 'og:site_name', content: 'Prima Aestate' }],
    ['meta', { name: 'twitter:site', content: '@Bellis_Light' }],
  ],
  transformPageData(pageData) {
    const meta = pageMeta(pageData);
    return { ...meta, title: meta.title || pageData.title };
  },
  transformHead({ pageData }) {
    return headTags(pageData);
  },
  themeConfig: {
    logo: '/logo.svg',
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/PrimaAestate',
      },
      {
        icon: 'x',
        link: 'https://x.com/Bellis_Light',
      },
    ],
  },
  async transformHtml(code) {
    if (!GA_ID) return code;
    return code.replace(
      '</body>',
      `
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${GA_ID}');
</script>
</body>`
    );
  },
});
