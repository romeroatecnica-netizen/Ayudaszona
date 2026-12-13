import type { PageId, SupportedLang } from '../types/grants';

export const CANONICAL_ORIGIN = 'https://bastelar.com/es/ayudaszona';

export const SUPPORTED_LANGS: readonly SupportedLang[] = [
  'es',
  'en',
  'ar',
  'ary',
  'ro',
  'zh',
  'fr',
] as const;

export const SUPPORTED_PAGES: readonly PageId[] = [
  'home',
  'about',
  'privacy',
  'cookies',
  'legal',
  'contact',
] as const;

export const RTL_LANGS: ReadonlySet<SupportedLang> = new Set(['ar', 'ary']);

export function isRtlLang(lang: SupportedLang): boolean {
  return RTL_LANGS.has(lang);
}

export function getCanonicalUrl(lang: SupportedLang, page: PageId = 'home'): string {
  const params = new URLSearchParams();
  if (page !== 'home') {
    params.set('page', page);
  }
  if (lang !== 'es') {
    params.set('lang', lang);
  }
  const qs = params.toString();
  return qs ? `${CANONICAL_ORIGIN}/?${qs}` : `${CANONICAL_ORIGIN}/`;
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
