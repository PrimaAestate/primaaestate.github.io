// One renderer/data model for app releases and separately maintained server notes.
// Server dates/optional tags are not App Store version numbers.
// Shared service history lives in docs/data/server-updates/shared.json.

export const APP_NAMES = {
  aestate: 'Aestate',
  nomedia: 'NoMedia',
  'web-copilot': 'Web Copilot',
  'hello-hero': 'Hello, Hero',
  'console-mini': 'Console Mini',
  'url-editor-portable': 'URL Editor Portable',
  'json-tree': 'JSON Tree',
  'cashier-desk': 'Cashier Desk',
};

export function newestFirst(a, b) {
  return (b.date || '').localeCompare(a.date || '');
}

const isBulletExtra = (text) => text.trimStart().startsWith('- ');

// Bullet-only app extras are inserted before the last shared bullet so a common
// closing line (for example IAP prices) stays last. Sectioned extras (with their
// own heading, such as "Features\n\n- ...") are appended as a separate section.
export function resolveServerNotes(entry, slug) {
  const notes = entry && entry.notes ? entry.notes : '';
  const extra = entry && entry.extras && slug ? entry.extras[slug] : undefined;
  if (!extra) return notes;
  if (!notes) return extra;
  if (!isBulletExtra(extra)) return `${notes}\n\n${extra}`;
  const lines = notes.split('\n');
  let last = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('- ')) last = i;
  }
  if (last < 0) return `${notes}\n${extra}`;
  return [...lines.slice(0, last), extra, ...lines.slice(last)].join('\n');
}

export function serverUpdatesForApp(shared = [], slug) {
  return shared
    .filter((entry) => Array.isArray(entry.apps) && entry.apps.includes(slug))
    .map((entry) => {
      const row = {date: entry.date, notes: resolveServerNotes(entry, slug)};
      if (entry.version) row.version = entry.version;
      return row;
    });
}

export function changelogEntries(appReleases, serverUpdates = []) {
  const apps = appReleases.map(entry => ({...entry, kind: 'app', key: `app:${entry.version}`}));
  const servers = serverUpdates.map(entry => ({...entry, kind: 'server', key: `server:${entry.date}:${entry.version || ''}`}));
  // Keep existing version order untouched on pages without server updates.
  return servers.length ? [...apps, ...servers].sort(newestFirst) : apps;
}

// Combined /updates feed: each shared server row appears once, with its apps list.
export function updatesFeed(changelogFiles = {}, shared = []) {
  const appRows = Object.entries(changelogFiles).flatMap(([slug, rows]) =>
    changelogEntries(rows, []).map((entry) => ({
      ...entry,
      slug,
      name: APP_NAMES[slug] || slug,
      apps: [slug],
    })),
  );
  const serverRows = shared.map((entry) => ({
    ...entry,
    kind: 'server',
    key: `server:${entry.date}:${entry.version || ''}`,
    apps: Array.isArray(entry.apps) ? entry.apps : [],
  }));
  return [...appRows, ...serverRows].sort(newestFirst);
}

const EN_LABELS = {serverUpdate: 'Server update', initialRelease: 'Initial release.'};

export function entryLabel(entry, labels = EN_LABELS) {
  return entry.kind === 'server'
    ? `${labels.serverUpdate}${entry.version ? ` · ${entry.version}` : ''}`
    : entry.version;
}

export function entryMeta(entry) {
  return entry.kind === 'server' || !entry.platforms?.length
    ? entry.date
    : `${entry.date} · ${entry.platforms.join(', ')}`;
}

export function entryNotes(entry, slug, labels = EN_LABELS) {
  if (entry && entry.kind === 'server' && (entry.extras || slug)) {
    const resolved = slug ? resolveServerNotes(entry, slug) : (entry.notes || '');
    return resolved;
  }
  return entry.notes || (entry.kind === 'app' && entry.version === '1.0' ? labels.initialRelease : '');
}

export function entryNotesWithExtras(entry) {
  const notes = entry && entry.notes ? entry.notes : '';
  const extras = entry && entry.extras ? entry.extras : {};
  const apps = Array.isArray(entry && entry.apps) ? entry.apps : Object.keys(extras);
  const inlineBlocks = [];
  const sectionBlocks = [];
  for (const slug of apps) {
    const extra = extras[slug];
    if (!extra) continue;
    const name = APP_NAMES[slug] || slug;
    if (isBulletExtra(extra)) {
      inlineBlocks.push(`${name}\n${extra}`);
    } else {
      const nl = extra.indexOf('\n');
      sectionBlocks.push(nl >= 0 ? `${name} · ${extra.slice(0, nl)}${extra.slice(nl)}` : `${name} · ${extra}`);
    }
  }
  let out = notes;
  if (inlineBlocks.length) {
    const inlineText = inlineBlocks.join('\n\n');
    if (!out) {
      out = inlineText;
    } else {
      // Keep labeled bullet extras in the same section, before the last shared bullet, with blank-line separation.
      const lines = out.split('\n');
      let last = -1;
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].startsWith('- ')) last = i;
      }
      out = last < 0
        ? `${out}\n\n${inlineText}`
        : [...lines.slice(0, last), '', inlineText, '', ...lines.slice(last)].join('\n');
    }
  }
  if (sectionBlocks.length) {
    const sectionText = sectionBlocks.join('\n\n');
    out = out ? `${out}\n\n${sectionText}` : sectionText;
  }
  return out;
}
