import type { SupportedLang } from '../types/grants';

export const CANONICAL_ORIGIN = 'https://ayudaszona.bastelar.com';

export const SUPPORTED_LANGS: readonly SupportedLang[] = [
  'es',
  'en',
  'ar',
  'ary',
  'ro',
  'zh',
  'fr',
] as const;

export const RTL_LANGS: ReadonlySet<SupportedLang> = new Set(['ar', 'ary']);

export function isRtlLang(lang: SupportedLang): boolean {
  return RTL_LANGS.has(lang);
}

export function getCanonicalUrl(lang: SupportedLang): string {
  if (lang === 'es') {
    return `${CANONICAL_ORIGIN}/`;
  }
  return `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export const LANG_META: Record<
  SupportedLang,
  { code: SupportedLang; label: string; shortLabel: string; ogLocale: string; dir: 'ltr' | 'rtl' }
> = {
  es: {
    code: 'es',
    label: 'Español (España)',
    shortLabel: 'ES',
    ogLocale: 'es_ES',
    dir: 'ltr',
  },
  en: {
    code: 'en',
    label: 'English',
    shortLabel: 'EN',
    ogLocale: 'en_GB',
    dir: 'ltr',
  },
  ar: {
    code: 'ar',
    label: 'العربية (Árabe)',
    shortLabel: 'AR',
    ogLocale: 'ar_AR',
    dir: 'rtl',
  },
  ary: {
    code: 'ary',
    label: 'الدارجة المغربية (Darija / Marroquí)',
    shortLabel: 'ARY',
    ogLocale: 'ary_MA',
    dir: 'rtl',
  },
  ro: {
    code: 'ro',
    label: 'Română (Rumano)',
    shortLabel: 'RO',
    ogLocale: 'ro_RO',
    dir: 'ltr',
  },
  zh: {
    code: 'zh',
    label: '中文 (Chino)',
    shortLabel: 'ZH',
    ogLocale: 'zh_CN',
    dir: 'ltr',
  },
  fr: {
    code: 'fr',
    label: 'Français (Francés)',
    shortLabel: 'FR',
    ogLocale: 'fr_FR',
    dir: 'ltr',
  },
};
