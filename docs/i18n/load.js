// Build-time (Node) helpers: read strings and localize release notes.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const i18nDir = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(i18nDir, '..', 'data');
const readJSON = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

export const APP_SLUGS = readJSON(path.join(dataDir, 'apps.json'))
  .map((a) => a.slug)
  .filter((slug) => slug !== 'other');

export const loadStrings = (code) => readJSON(path.join(i18nDir, `${code}.json`));

// Translations are keyed by the English text, so edited notes fall back to English.
export const noteKey = (text) => crypto.createHash('sha1').update(text).digest('hex').slice(0, 10);

export function noteTranslator(code) {
  const file = path.join(i18nDir, 'notes', `${code}.json`);
  const dict = code !== 'en' && fs.existsSync(file) ? readJSON(file) : {};
  return (text) => (text && dict[noteKey(text)]) || text;
}

export function localizeRows(rows, translate) {
  return rows.map((row) => {
    const out = { ...row, notes: translate(row.notes) };
    if (row.extras) {
      out.extras = Object.fromEntries(Object.entries(row.extras).map(([slug, text]) => [slug, translate(text)]));
    }
    return out;
  });
}

export function loadChangelog(slug, translate) {
  return localizeRows(readJSON(path.join(dataDir, 'changelogs', `${slug}.json`)), translate);
}

export function loadServerUpdates(translate) {
  return localizeRows(readJSON(path.join(dataDir, 'server-updates', 'shared.json')), translate);
}
