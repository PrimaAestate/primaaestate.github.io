// Route params for the dynamic pages. Each generated page carries only its own language.
import { LOCALES } from './locales.js';
import { APP_SLUGS, loadStrings, noteTranslator, loadChangelog, loadServerUpdates } from './load.js';
import { serverUpdatesForApp, updatesFeed } from '../components/changelog.js';

const perLocale = (data) => () => LOCALES.map(({ code }) => ({ params: { locale: code, data: data(code) } }));

const SAFARI_APPS = new Set(['nomedia', 'web-copilot', 'console-mini', 'url-editor-portable']);

function briefNote(entry, labels) {
  const text = (entry.notes || '').trim();
  if (!text) return entry.kind === 'app' && entry.version === '1.0' ? labels.initialRelease : '';
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const bullet = lines.find((l) => l.startsWith('- '));
  return bullet ? bullet.slice(2) : (lines[0] || '');
}

function homeData(code) {
  const t = loadStrings(code);
  const translate = noteTranslator(code);
  const changelogs = Object.fromEntries(APP_SLUGS.map((slug) => [slug, loadChangelog(slug, translate)]));
  const recentUpdates = updatesFeed(changelogs, loadServerUpdates(translate))
    .slice(0, 3)
    .map((e) => ({
      kind: e.kind,
      key: e.key,
      slug: e.slug,
      name: e.name,
      apps: e.apps,
      version: e.version,
      date: e.date,
      summary: briefNote(e, t.changelog),
    }));
  return {
    t: t.home,
    changelogT: t.changelog,
    apps: APP_SLUGS.map((slug) => ({
      slug,
      description: t.apps[slug].description,
      platforms: [
        ...(changelogs[slug][0]?.platforms || []),
        ...(SAFARI_APPS.has(slug) ? ['Safari'] : []),
      ],
    })),
    recentUpdates,
  };
}

function appData(code, slug) {
  const t = loadStrings(code);
  const translate = noteTranslator(code);
  return {
    t: t.app,
    changelogT: t.changelog,
    app: t.apps[slug],
    items: loadChangelog(slug, translate),
    serverItems: serverUpdatesForApp(loadServerUpdates(translate), slug),
  };
}

function updatesData(code) {
  const t = loadStrings(code);
  const translate = noteTranslator(code);
  const changelogs = Object.fromEntries(APP_SLUGS.map((slug) => [slug, loadChangelog(slug, translate)]));
  return {
    t: t.updates,
    changelogT: t.changelog,
    feed: updatesFeed(changelogs, loadServerUpdates(translate)),
  };
}

const feedbackData = (code) => ({ t: loadStrings(code).feedback });

export const homeRoutes = perLocale(homeData);
export const updatesRoutes = perLocale(updatesData);
export const feedbackRoutes = perLocale(feedbackData);
export const appRoutes = () =>
  LOCALES.flatMap(({ code }) => APP_SLUGS.map((app) => ({ params: { locale: code, app, data: appData(code, app) } })));
