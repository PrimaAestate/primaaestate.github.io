import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'node:child_process';
import {
  changelogEntries, newestFirst, entryLabel, entryMeta, entryNotes,
  resolveServerNotes, serverUpdatesForApp, updatesFeed, entryNotesWithExtras, APP_NAMES,
} from '../docs/components/changelog.js';
import { LOCALES } from '../docs/i18n/locales.js';
import { loadStrings, localizeRows, noteTranslator, noteKey } from '../docs/i18n/load.js';
import { appRoutes } from '../docs/i18n/routes.js';
const root = fileURLToPath(new URL('../', import.meta.url));
const readJSON = p => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const app = {version: '1.2.3', date: '2026-11-09', platforms: ['iOS', 'macOS'], notes: 'App release'};
const server = {date: '2026-11-11', notes: 'Service rollout'};
const CARBON_NOTES = "Features\n\n- Gemini 4 Carbon is now available alongside Gemini 4 Argon. Gemini 3.5 Flash-Lite remains the default model.\n- In app versions that support the server model list, Carbon appears after that list refreshes. Older versions may not show it.\n- Carbon uses the same component-based token pricing as Argon: introductory reference 11× until December 1, 2026 at 08:00 China Standard Time (UTC+8), then standard 23×. Actual deductions distinguish input, output/thinking, and cached tokens rather than applying one flat multiplier.\n- In-app purchase prices are unchanged.";
const PRICING_COMMON = "Features\n\n- Text-token deductions are lower: server reference multipliers change from 5× to 3× for Gemini 3.5 Flash-Lite, 9× to 5× for Gemini 3.8 Flash, and 23× to 11× for Gemini 4 Argon during its introductory period (standard: 46× to 23×). The reductions differ by model, not a uniform 50% discount.\n- Actual deductions still price input, output (including thinking), and cached tokens separately; the reference multiplier is not one flat rate for every token.\n- In-app purchase prices are unchanged.";
const HH_VOICE = "- Voice-reply pricing has increased. Text input and generated audio are now charged separately, replacing the previous total-token rule.";
const HH_PRICING = "Features\n\n- Text-token deductions are lower: server reference multipliers change from 5× to 3× for Gemini 3.5 Flash-Lite, 9× to 5× for Gemini 3.8 Flash, and 23× to 11× for Gemini 4 Argon during its introductory period (standard: 46× to 23×). The reductions differ by model, not a uniform 50% discount.\n- Actual deductions still price input, output (including thinking), and cached tokens separately; the reference multiplier is not one flat rate for every token.\n- Voice-reply pricing has increased. Text input and generated audio are now charged separately, replacing the previous total-token rule.\n- In-app purchase prices are unchanged.";
const HYDROGEN_NOTES = "Features\n\n- Gemini 4 Hydrogen is now available as an optional chat model, with a server reference multiplier of 7×. Gemini 3.5 Flash-Lite remains the default model.\n- Gemini 4 Argon is no longer listed. If an older version still requests Argon, the service uses Flash-Lite instead.\n- Default thinking levels now follow each model's official defaults. Hydrogen defaults to high and also allows an extra-high option.\n- Carbon's introductory and standard pricing is unchanged. In-app purchase prices are unchanged.";

test('existing app-only history retains its input order and presentation', () => {
  const initial = {version: '1.0', date: '2020-01-01', platforms: ['iOS'], notes: ''};
  const rows = changelogEntries([initial, app]);
  assert.deepEqual(rows.map(r => r.version), ['1.0', '1.2.3']);
  assert.equal(entryLabel(rows[1]), '1.2.3');
  assert.equal(entryMeta(rows[1]), '2026-11-09 · iOS, macOS');
  assert.equal(entryNotes(rows[0]), 'Initial release.');
});
test('server updates are dated and labelled without inventing an app version or platform', () => {
  const rows = changelogEntries([app], [server]);
  assert.equal(rows[0].kind, 'server');
  assert.equal(rows[0].version, undefined);
  assert.equal(entryLabel(rows[0]), 'Server update');
  assert.equal(entryMeta(rows[0]), '2026-11-11');
  assert.equal(entryNotes(rows[0]), 'Service rollout');
  assert.equal(rows[1].kind, 'app');
});
test('an optional future verified server tag is clearly separate from an app version', () => {
  const rows = changelogEntries([app], [{...server, version: 'v1.2.3'}]);
  assert.equal(entryLabel(rows[0]), 'Server update · v1.2.3');
  assert.notEqual(rows[0].key, rows[1].key);
  assert.equal(entryNotes({...rows[0], version: '1.0', notes: ''}), '');
});
test('mixed history sorts newest first while retaining same-day stable app ordering', () => {
  const sameDay = {...app, version: '1.2.4', date: server.date};
  const rows = changelogEntries([sameDay, app], [{date: '2026-11-10', notes: 'Pricing'}, server]);
  assert.deepEqual(rows.map(r => [r.kind, r.date]), [['app', '2026-11-11'], ['server', '2026-11-11'], ['server', '2026-11-10'], ['app', '2026-11-09']]);
  assert.equal(newestFirst(server, server), 0);
  assert.equal(newestFirst({date: null}, server) > 0, true);
});
test('shared extras are inserted before the last shared bullet', () => {
  const entry = {notes: '- Common one\n- Closing', extras: {'hello-hero': '- Voice only'}};
  assert.equal(resolveServerNotes(entry, 'hello-hero'), '- Common one\n- Voice only\n- Closing');
  assert.equal(resolveServerNotes(entry, 'web-copilot'), '- Common one\n- Closing');
});
test('sectioned extras render as their own separated section on app pages and /updates', () => {
  const entry = {
    apps: ['hello-hero', 'cashier-desk'],
    notes: 'Performance\n\n- Faster checks.\n- Balances unchanged.',
    extras: {'cashier-desk': 'Features\n\n- Dish photos.'},
  };
  assert.equal(
    resolveServerNotes(entry, 'cashier-desk'),
    'Performance\n\n- Faster checks.\n- Balances unchanged.\n\nFeatures\n\n- Dish photos.',
  );
  assert.equal(
    entryNotesWithExtras(entry),
    'Performance\n\n- Faster checks.\n- Balances unchanged.\n\nCashier Desk · Features\n\n- Dish photos.',
  );
});
test('HH/WC app pages keep pre-migration Carbon and 11-10 wording after the shared-file move', () => {
  const shared = readJSON('docs/data/server-updates/shared.json');
  assert.deepEqual(shared.map(r => r.date), [...shared].sort(newestFirst).map(r => r.date));
  assert.deepEqual(shared.slice(-3).map(r => r.date), ['2026-11-13', '2026-11-11', '2026-11-10']);
  for (const slug of ['hello-hero', 'web-copilot']) {
    const rows = serverUpdatesForApp(shared, slug);
    assert.deepEqual(rows.slice(-3).map(r => r.date), ['2026-11-13', '2026-11-11', '2026-11-10']);
    const r1113 = rows.find(r => r.date === '2026-11-13');
    const r1111 = rows.find(r => r.date === '2026-11-11');
    const r1110 = rows.find(r => r.date === '2026-11-10');
    assert.equal(r1113.version, 'v0.1.4');
    assert.equal(r1111.version, 'v0.1.3');
    assert.equal(r1110.version, undefined);
    assert.equal(r1111.notes, CARBON_NOTES);
    assert.equal(r1110.notes, slug === 'hello-hero' ? HH_PRICING : PRICING_COMMON);
    assert.match(r1110.notes, /In-app purchase prices are unchanged/);
    assert.doesNotMatch(JSON.stringify(rows), /https?:|tencentscf|SCF|digest|live\d+|[0-9a-f]{40}|sales|requestId|installId/i);
    const apps = readJSON(`docs/data/changelogs/${slug}.json`);
    const combined = changelogEntries(apps, rows);
    assert.equal(combined.length, apps.length + rows.length);
    assert.equal(new Set(combined.map(r => r.key)).size, combined.length);
    assert.deepEqual(combined.filter(r => r.kind === 'app').map(({kind, key, ...r}) => r).sort((a,b) => a.version.localeCompare(b.version)), [...apps].sort((a,b) => a.version.localeCompare(b.version)));
  }
});
test('pricing notices distinguish model-specific discounts and disclose HH voice increases only', () => {
  const shared = readJSON('docs/data/server-updates/shared.json');
  const hh = serverUpdatesForApp(shared, 'hello-hero').find(r => r.date === '2026-11-10').notes;
  const wc = serverUpdatesForApp(shared, 'web-copilot').find(r => r.date === '2026-11-10').notes;
  for (const text of [hh, wc]) {
    for (const snippet of ['5× to 3×', '9× to 5×', '23× to 11×', '46× to 23×', 'not a uniform 50%', 'cached tokens separately']) assert.ok(text.includes(snippet));
  }
  assert.match(hh, /Voice-reply pricing has increased/);
  assert.match(hh, /Text input and generated audio are now charged separately/);
  assert.doesNotMatch(wc, /Voice-reply/);
  assert.ok(hh.indexOf('Voice-reply') < hh.indexOf('In-app purchase prices are unchanged'));
});
test('Carbon notice retains Argon/Lite, conditions client availability and gives the switch time zone', () => {
  const shared = readJSON('docs/data/server-updates/shared.json');
  for (const slug of ['hello-hero', 'web-copilot']) {
    const text = serverUpdatesForApp(shared, slug).find(r => r.date === '2026-11-11').notes;
    for (const snippet of ['Carbon', 'alongside Gemini 4 Argon', 'Flash-Lite remains the default', 'In app versions that support', 'after that list refreshes', 'Older versions may not show it', 'introductory reference 11× until December 1, 2026 at 08:00 China Standard Time (UTC+8)', 'then standard 23×']) assert.ok(text.includes(snippet));
  }
});
test('Hydrogen notice is a short 7× / Argon / official-thinking / unchanged-price entry', () => {
  const shared = readJSON('docs/data/server-updates/shared.json');
  for (const slug of ['hello-hero', 'web-copilot']) {
    const row = serverUpdatesForApp(shared, slug).find(r => r.date === '2026-11-13');
    assert.equal(row.version, 'v0.1.4');
    assert.equal(row.notes, HYDROGEN_NOTES);
    assert.match(row.notes, /^Features\n\n-/);
    assert.doesNotMatch(row.notes, /Improvements/);
    assert.equal(row.notes.split('\n').filter(l => l.startsWith('- ')).length, 4);
    assert.doesNotMatch(row.notes, /7\/18|profit|margin|SCF|hello-hero-prod|after that list refreshes|component-based|cached tokens/i);
  }
});
test('/updates lists each shared server row once and keeps per-app extras', () => {
  const shared = readJSON('docs/data/server-updates/shared.json');
  const files = {
    'hello-hero': readJSON('docs/data/changelogs/hello-hero.json'),
    'web-copilot': readJSON('docs/data/changelogs/web-copilot.json'),
    'cashier-desk': readJSON('docs/data/changelogs/cashier-desk.json'),
  };
  const feed = updatesFeed(files, shared);
  const servers = feed.filter(r => r.kind === 'server');
  const sharedByKey = new Map(shared.map(r => [`server:${r.date}:${r.version || ''}`, r]));
  assert.deepEqual(servers.slice(-3).map(r => r.date), ['2026-11-13', '2026-11-11', '2026-11-10']);
  assert.equal(servers.length, shared.length);
  for (const row of servers) {
    assert.ok(row.apps.length > 0);
    assert.ok(row.apps.every(slug => Boolean(APP_NAMES[slug])));
    assert.deepEqual(row.apps, sharedByKey.get(row.key).apps);
    assert.equal(feed.filter(r => r.key === row.key).length, 1);
  }
  for (const row of servers.slice(-3)) {
    assert.deepEqual(row.apps, ['hello-hero', 'web-copilot']);
  }
  const priced = entryNotesWithExtras(servers.find(r => r.date === '2026-11-10'));
  assert.match(priced, /Voice-reply pricing has increased/);
  assert.match(priced, /Hello, Hero/);
  assert.match(priced, /^Features\n/m);
  assert.ok(priced.indexOf('Features') < priced.indexOf('Voice-reply'));
  assert.ok(priced.indexOf('Voice-reply') < priced.indexOf('In-app purchase prices are unchanged'));
  assert.doesNotMatch(entryNotesWithExtras(servers.find(r => r.date === '2026-11-13')), /Hello, Hero\n-/);
  assert.equal(APP_NAMES['hello-hero'], 'Hello, Hero');
});
test('server release upserts update shared.json idempotently and reject internal terms', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-server-update-test-'));
  t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
  for (const rel of ['scripts/merge-server-update.py', 'scripts/fetch-changelogs.py', 'docs/data/changelogs/hello-hero.json', 'docs/data/server-updates/shared.json']) {
    const dest = path.join(dir, rel); fs.mkdirSync(path.dirname(dest), {recursive:true}); fs.copyFileSync(path.join(root, rel), dest);
  }
  const appPath = path.join(dir, 'docs/data/changelogs/hello-hero.json');
  const appBefore = fs.readFileSync(appPath);
  const servicePath = path.join(dir, 'docs/data/server-updates/shared.json');
  const initialCount = JSON.parse(fs.readFileSync(servicePath, 'utf8')).length;
  const payload = path.join(dir, 'server-fixture.json');

  fs.writeFileSync(payload, JSON.stringify({
    version: '99.0.0',
    date: '2099-01-01',
    apps: ['hello-hero', 'web-copilot'],
    notes: 'Features\n\n- Synthetic server fixture.\n- In-app purchase prices are unchanged.',
    extras: {'hello-hero': '- Voice-reply reference rates updated.'}
  }));
  let r = spawnSync('python3', [path.join(dir, 'scripts/merge-server-update.py'), payload], {encoding:'utf8'});
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /server-update v99\.0\.0 \(2099-01-01\): added/);

  let rows = JSON.parse(fs.readFileSync(servicePath, 'utf8'));
  assert.equal(rows.length, initialCount + 1);
  assert.equal(rows[0].version, 'v99.0.0');
  assert.equal(rows[0].date, '2099-01-01');
  assert.deepEqual(rows[0].apps, ['hello-hero', 'web-copilot']);
  assert.equal(rows[0].extras['hello-hero'], '- Voice-reply reference rates updated.');

  // Upserting the same version updates in place without adding a duplicate row.
  fs.writeFileSync(payload, JSON.stringify({
    version: 'v99.0.0',
    date: '2099-01-01',
    apps: ['hello-hero', 'web-copilot'],
    notes: 'Features\n\n- Synthetic server fixture (11×).\n- In-app purchase prices are unchanged.'
  }));
  r = spawnSync('python3', [path.join(dir, 'scripts/merge-server-update.py'), payload], {encoding:'utf8'});
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /server-update v99\.0\.0 \(2099-01-01\): updated/);
  rows = JSON.parse(fs.readFileSync(servicePath, 'utf8'));
  assert.equal(rows.length, initialCount + 1);
  assert.equal(rows[0].extras, undefined);
  assert.match(rows[0].notes, /11×/);

  // Forbidden internal terms are rejected before modifying shared.json.
  fs.writeFileSync(payload, JSON.stringify({
    version: 'v99.0.1',
    date: '2099-01-02',
    notes: 'Features\n\n- Deployed to SCF live2'
  }));
  r = spawnSync('python3', [path.join(dir, 'scripts/merge-server-update.py'), payload], {encoding:'utf8'});
  assert.notEqual(r.status, 0);
  assert.equal(JSON.parse(fs.readFileSync(servicePath, 'utf8')).length, initialCount + 1);
  assert.deepEqual(fs.readFileSync(appPath), appBefore);
});
test('app release upserts preserve separate server history without any dispatch or network call', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-changelog-test-'));
  t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
  for (const rel of ['scripts/merge-changelog.py', 'scripts/fetch-changelogs.py', 'docs/data/changelogs/hello-hero.json', 'docs/data/server-updates/shared.json']) {
    const dest = path.join(dir, rel); fs.mkdirSync(path.dirname(dest), {recursive:true}); fs.copyFileSync(path.join(root, rel), dest);
  }
  const servicePath = path.join(dir, 'docs/data/server-updates/shared.json');
  const before = fs.readFileSync(servicePath);
  const payload = path.join(dir, 'fixture.json');
  fs.writeFileSync(payload, JSON.stringify({slug:'hello-hero', version:'99.0.0', date:'2099-01-01', notes:'Features\n\n- Synthetic fixture only'}));
  const r = spawnSync('python3', [path.join(dir, 'scripts/merge-changelog.py'), payload], {encoding:'utf8'});
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(fs.readFileSync(servicePath), before);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'docs/data/changelogs/hello-hero.json')))[0].version, '99.0.0');
});
test('every website locale has complete strings and both existing renderers include the shared server path', () => {
  const shape = v => Array.isArray(v) ? v.map(shape)
    : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])]))
    : (v.match(/\{\w+\}/g) || []).sort().join();
  const english = loadStrings('en');
  for (const {code} of LOCALES) {
    assert.deepEqual(shape(loadStrings(code)), shape(english), code);
    if (code === 'en') continue;
    for (const page of ['PrivacyPolicy', 'TermsOfService']) assert.ok(fs.existsSync(path.join(root, `docs/${code}/${page}.md`)), `${code}/${page}`);
  }
  for (const {params} of appRoutes().filter(r => ['hello-hero', 'web-copilot', 'cashier-desk'].includes(r.params.app))) {
    assert.ok(params.data.serverItems.length > 0, `${params.locale}/${params.app}`);
  }
  for (const component of ['Changelog.vue','Updates.vue']) {
    const source = fs.readFileSync(path.join(root, 'docs/components', component), 'utf8');
    assert.ok(source.includes('changelog.js'));
  }
  assert.ok(!fs.existsSync(path.join(root, 'docs/data/server-updates/hello-hero.json')));
  assert.ok(!fs.existsSync(path.join(root, 'docs/data/server-updates/web-copilot.json')));
});
test('translated notes are keyed by the English text and fall back to it', () => {
  const [row] = localizeRows([{notes: 'A', extras: {'hello-hero': 'B'}}], text => ({A: '甲'})[text] || text);
  assert.equal(row.notes, '甲');
  assert.equal(row.extras['hello-hero'], 'B');
  assert.equal(noteTranslator('zh-cn')('Not translated yet'), 'Not translated yet');
});
test('release payload translations are stored for the site locales, except for Aestate', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-i18n-test-'));
  t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
  for (const rel of ['scripts/merge-changelog.py', 'scripts/fetch-changelogs.py', 'docs/data/changelogs/hello-hero.json', 'docs/data/changelogs/aestate.json', 'docs/i18n/zh-cn.json']) {
    const dest = path.join(dir, rel); fs.mkdirSync(path.dirname(dest), {recursive:true}); fs.copyFileSync(path.join(root, rel), dest);
  }
  const payload = path.join(dir, 'fixture.json');
  const store = path.join(dir, 'docs/i18n/notes/zh-cn.json');
  const run = body => {
    fs.writeFileSync(payload, JSON.stringify({version:'99.0.0', date:'2099-01-01', notes:'Fixes\n\n- Fixture', ...body}));
    return spawnSync('python3', [path.join(dir, 'scripts/merge-changelog.py'), payload], {encoding:'utf8'});
  };
  assert.equal(run({slug:'aestate', i18n:{'zh-cn':'修复'}}).status, 0);
  assert.ok(!fs.existsSync(store));
  assert.equal(run({slug:'hello-hero', i18n:{'zh-cn':'修复'}}).status, 0);
  assert.deepEqual(JSON.parse(fs.readFileSync(store, 'utf8')), {[noteKey('Fixes\n\n- Fixture')]: '修复'});
  assert.notEqual(run({slug:'hello-hero', i18n:{'xx':'?'}}).status, 0);
});
test('translate-notes script detects missing notes, validates outputs, and degrades safely under --best-effort', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-translate-test-'));
  t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
  for (const rel of [
    'scripts/translate-notes.py', 'scripts/fetch-changelogs.py',
    'docs/i18n/locales.js', 'docs/i18n/zh-cn.json', 'docs/i18n/ja.json',
  ]) {
    const dest = path.join(dir, rel); fs.mkdirSync(path.dirname(dest), {recursive:true}); fs.copyFileSync(path.join(root, rel), dest);
  }
  // Keep locales.js minimal (en + zh-cn + ja) in fixture so validation stays fast and focused.
  fs.writeFileSync(path.join(dir, 'docs/i18n/locales.js'),
    "export const LOCALES = [\n  { code: 'en', lang: 'en-US', label: 'English' },\n  { code: 'zh-cn', lang: 'zh-CN', label: '简体中文' },\n  { code: 'ja', lang: 'ja-JP', label: '日本語' },\n];\n");
  fs.mkdirSync(path.join(dir, 'docs/data/changelogs'), {recursive:true});
  fs.mkdirSync(path.join(dir, 'docs/data/server-updates'), {recursive:true});
  const appNote = 'Fixes\n\n- Improved DNS caching.';
  const srvNote = 'Features\n\n- Faster responses.';
  const srvExtra = '- Voice rates unchanged.';
  fs.writeFileSync(path.join(dir, 'docs/data/changelogs/aestate.json'), JSON.stringify([{version:'1.0.0', date:'2026-12-27', platforms:['iOS'], notes: appNote}]));
  fs.writeFileSync(path.join(dir, 'docs/data/server-updates/shared.json'), JSON.stringify([{date:'2026-12-27', apps:['hello-hero'], notes: srvNote, extras: {'hello-hero': srvExtra}}]));

  const script = path.join(dir, 'scripts/translate-notes.py');
  const envNoKey = {...process.env, GEMINI_API_KEY: ''};

  // --check --strict exits non-zero when notes are missing.
  let r = spawnSync('python3', [script, '--check', '--strict'], {encoding:'utf8', env: envNoKey});
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, new RegExp(noteKey(appNote)));
  assert.match(r.stdout, new RegExp(noteKey(srvExtra)));

  // --best-effort exits 0 with warning when GEMINI_API_KEY is missing.
  r = spawnSync('python3', [script, '--best-effort'], {encoding:'utf8', env: envNoKey});
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stderr, /GEMINI_API_KEY is not set/);

  // Validate mocked Gemini translation + rejection rules (bullet mismatch, Aestate terms, server internal terms).
  const pyCheck = `
import importlib.util, json, os, sys
spec = importlib.util.spec_from_file_location("tn", ${JSON.stringify(script)})
tn = importlib.util.module_from_spec(spec); spec.loader.exec_module(tn)
fc = tn.load_fetch_module()
assert tn.validate_translation("- Bullet", "Heading\\n\\n- Bullet", ["server:hello-hero"], fc)[1] is not None
assert tn.validate_translation("Features\\n\\n- A", "- A", ["app:aestate"], fc)[1] is not None
assert tn.validate_translation("Fixes\\n\\n- A", "修复\\n\\n- VPN 连接", ["app:aestate"], fc)[1] is not None
assert tn.validate_translation("Features\\n\\n- A", "功能\\n\\n- SCF live2", ["server:shared"], fc)[1] is not None
def fake_gemini(api_key, models, api_base, prompt, target_locales):
    if "Improved DNS caching." in prompt:
        return {"zh-cn": "修复\\n\\n- 优化 DNS 缓存。", "ja": "不具合の修正\\n\\n- DNSキャッシュを改善しました。"}, models[0]
    if "Faster responses." in prompt:
        return {"zh-cn": "功能\\n\\n- 响应更快。", "ja": "機能\\n\\n- 応答を高速化しました。"}, models[0]
    return {"zh-cn": "- 语音费率不变。", "ja": "- 音声料金に変更はありません。"}, models[0]
tn.call_gemini = fake_gemini
os.environ["GEMINI_API_KEY"] = "test-key"
sys.argv = ["translate-notes.py"]
assert tn.main() == 0
`;
  r = spawnSync('python3', ['-c', pyCheck], {encoding:'utf8'});
  assert.equal(r.status, 0, r.stderr);

  const zh = JSON.parse(fs.readFileSync(path.join(dir, 'docs/i18n/notes/zh-cn.json'), 'utf8'));
  const ja = JSON.parse(fs.readFileSync(path.join(dir, 'docs/i18n/notes/ja.json'), 'utf8'));
  assert.equal(zh[noteKey(appNote)], '修复\n\n- 优化 DNS 缓存。');
  assert.equal(ja[noteKey(srvExtra)], '- 音声料金に変更はありません。');

  // Now --check --strict passes with 0 missing notes.
  r = spawnSync('python3', [script, '--check', '--strict'], {encoding:'utf8', env: envNoKey});
  assert.equal(r.status, 0, r.stderr);

  // Neutralizer rewrites Aestate notes and fc.clean remains a hard regex safeguard.
  const pyNeutral = `
import importlib.util
spec = importlib.util.spec_from_file_location("tn", ${JSON.stringify(script)})
tn = importlib.util.module_from_spec(spec); spec.loader.exec_module(tn)
fc = tn.load_fetch_module()
tn.call_gemini = lambda *a, **kw: ({"notes": "Bug Fixes\\n\\n- Support IPv6 addresses.\\n- Fix VPN leak."}, "gemini-helium")
rewritten = tn.neutralize_english("Bug Fixes\\n\\n- Support IPv6 proxy servers.", api_key="test-key")
_, cleaned = fc.clean("aestate", "2.0.3 (2026-12-27)\\n" + rewritten)
assert cleaned == "Bug Fixes\\n\\n- Support IPv6 addresses.", cleaned
`;
  r = spawnSync('python3', ['-c', pyNeutral], {encoding:'utf8'});
  assert.equal(r.status, 0, r.stderr);
});
