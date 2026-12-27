// Single list of site languages. English lives at the root; the others under /<code>/.
export const LOCALES = [
  { code: 'en', lang: 'en-US', label: 'English' },
  { code: 'zh-cn', lang: 'zh-CN', label: '简体中文' },
  { code: 'zh-tw', lang: 'zh-TW', label: '繁體中文' },
  { code: 'ja', lang: 'ja-JP', label: '日本語' },
  { code: 'ko', lang: 'ko-KR', label: '한국어' },
  { code: 'de', lang: 'de-DE', label: 'Deutsch' },
  { code: 'fr', lang: 'fr-FR', label: 'Français' },
  { code: 'es', lang: 'es-ES', label: 'Español' },
  { code: 'pt-br', lang: 'pt-BR', label: 'Português (Brasil)' },
  { code: 'ru', lang: 'ru-RU', label: 'Русский' },
];

export const prefixOf = (code) => (code === 'en' ? '' : `/${code}`);

export function localeOfPath(relativePath) {
  const first = relativePath.split('/')[0];
  return LOCALES.find((l) => l.code === first) || LOCALES[0];
}

export function format(text, values) {
  return text.replace(/\{(\w+)\}/g, (all, key) => (key in values ? String(values[key]) : all));
}
