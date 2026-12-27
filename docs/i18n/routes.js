// Route params for the dynamic pages. Each generated page carries only its own language.
import { LOCALES } from './locales.js';
import { APP_SLUGS, loadStrings, noteTranslator, loadChangelog, loadServerUpdates } from './load.js';
import { serverUpdatesForApp, updatesFeed } from '../components/changelog.js';

const perLocale = (data) => () => LOCALES.map(({ code }) => ({ params: { locale: code, data: data(code) } }));

function homeData(code) {
  const t = loadStrings(code);
  return {
    t: t.home,
    apps: APP_SLUGS.map((slug) => ({ slug, description: t.apps[slug].description })),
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
