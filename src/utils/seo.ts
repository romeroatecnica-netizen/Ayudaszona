import {
  CANONICAL_ORIGIN,
  LANG_META,
  SUPPORTED_LANGS,
  SUPPORTED_PAGES,
  getCanonicalUrl,
} from '../constants/seo';
import type { LegalContentBundle } from '../i18n/legalTypes';
import type { TranslationBundle } from '../i18n/types';
import type { PageId, SupportedLang } from '../types/grants';

const LANG_PREF_KEY = 'ayudaszona_lang_v1';

export function isSupportedLang(value: string | null | undefined): value is SupportedLang {
  if (!value) return false;
  return (SUPPORTED_LANGS as readonly string[]).includes(value);
}

export function isSupportedPage(value: string | null | undefined): value is PageId {
  if (!value) return false;
  return (SUPPORTED_PAGES as readonly string[]).includes(value);
}

export function detectInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  try {
    const params = new URLSearchParams(window.location.search);
    const paramPage = params.get('page')?.toLowerCase();
    if (isSupportedPage(paramPage)) {
      return paramPage;
    }
  } catch {
    // ignore URL parsing errors
  }
  return 'home';
}

export function detectInitialLang(): SupportedLang {
  if (typeof window === 'undefined') return 'es';

  // 1. Check ?lang= query parameter
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang')?.toLowerCase();
    if (isSupportedLang(paramLang)) {
      return paramLang;
    }
  } catch {
    // ignore URL parsing issues
  }

  // 2. Check saved preference
  try {
    const saved = window.localStorage.getItem(LANG_PREF_KEY);
    if (isSupportedLang(saved)) {
      return saved;
    }
  } catch {
    // ignore storage issues
  }

  // 3. Check navigator.language
  try {
    const navLang = (window.navigator.language || '').toLowerCase();
    if (navLang.startsWith('ar-ma') || navLang === 'ary') return 'ary';
    if (navLang.startsWith('ar')) return 'ar';
    if (navLang.startsWith('en')) return 'en';
    if (navLang.startsWith('ro')) return 'ro';
    if (navLang.startsWith('zh')) return 'zh';
    if (navLang.startsWith('fr')) return 'fr';
  } catch {
    // ignore navigator issues
  }

  return 'es';
}

export function saveLangPreference(lang: SupportedLang): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANG_PREF_KEY, lang);
  } catch {
    // ignore
  }
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

function setLinkHref(selector: string, href: string): void {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('href', href);
  }
}

function resolvePageTitle(
  page: PageId,
  bundle: TranslationBundle,
  legal: LegalContentBundle
): string {
  switch (page) {
    case 'about':
      return `${legal.about.title} | AyudasZona`;
    case 'privacy':
      return `${legal.privacy.title} | AyudasZona`;
    case 'cookies':
      return `${legal.cookies.title} | AyudasZona`;
    case 'legal':
      return `${legal.legal.title} | AyudasZona`;
    case 'contact':
      return `${legal.contact.title} | AyudasZona`;
    default:
      return bundle.seo.title;
  }
}

export function syncDocumentSeo(
  lang: SupportedLang,
  bundle: TranslationBundle,
  page: PageId = 'home',
  legal?: LegalContentBundle
): void {
  if (typeof document === 'undefined') return;

  const meta = LANG_META[lang];
  const canonicalUrl = getCanonicalUrl(lang, page);
  const pageTitle = legal ? resolvePageTitle(page, bundle, legal) : bundle.seo.title;

  // Language & Direction
  document.documentElement.lang = lang;
  document.documentElement.dir = meta.dir;

  // Title & Meta Description
  document.title = pageTitle;
  setMetaContent('meta[name="description"]', bundle.seo.description);

  // Canonical & Hreflang (strictly tied to CANONICAL_ORIGIN)
  setLinkHref('link[rel="canonical"]', canonicalUrl);
  for (const code of SUPPORTED_LANGS) {
    setLinkHref(`link[rel="alternate"][hreflang="${code}"]`, getCanonicalUrl(code, page));
  }
  setLinkHref(
    'link[rel="alternate"][hreflang="x-default"]',
    page === 'home' ? `${CANONICAL_ORIGIN}/` : getCanonicalUrl('es', page)
  );

  // OpenGraph & Twitter
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[property="og:locale"]', meta.ogLocale);
  setMetaContent('meta[property="og:title"]', page === 'home' ? bundle.seo.ogTitle : pageTitle);
  setMetaContent('meta[property="og:description"]', bundle.seo.ogDescription);
  setMetaContent('meta[name="twitter:title"]', page === 'home' ? bundle.seo.ogTitle : pageTitle);
  setMetaContent('meta[name="twitter:description"]', bundle.seo.ogDescription);

  // Dynamic JSON-LD (WebApplication + HowTo + FAQPage)
  const jsonLdEl = document.getElementById('ayudaszona-jsonld');
  if (jsonLdEl) {
    const graph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          '@id': `${canonicalUrl}#webapp`,
          name: 'AyudasZona',
          url: canonicalUrl,
          mainEntityOfPage: canonicalUrl,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
          inLanguage: lang,
          isAccessibleForFree: true,
          description: bundle.seo.description,
        },
        {
          '@type': 'HowTo',
          name: bundle.seo.howToName,
          inLanguage: lang,
          step: bundle.seo.howToSteps.map((s) => ({
            '@type': 'HowToStep',
            name: s.name,
            text: s.text,
          })),
        },
        {
          '@type': 'FAQPage',
          inLanguage: lang,
          mainEntity: bundle.editorial.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
    jsonLdEl.textContent = JSON.stringify(graph);
  }
}
