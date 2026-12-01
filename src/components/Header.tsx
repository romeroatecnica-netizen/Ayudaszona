import { LANG_META, SUPPORTED_LANGS } from '../constants/seo';
import type { TranslationBundle } from '../i18n/types';
import type { SupportedLang } from '../types/grants';

interface HeaderProps {
  lang: SupportedLang;
  onChangeLang: (lang: SupportedLang) => void;
  t: TranslationBundle;
}

export function Header({ lang, onChangeLang, t }: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-tight text-[#1E40AF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF]"
        >
          AyudasZona
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#buscador"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.catalog}
          </a>
          <a
            href="#checklist"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.checklist}
          </a>
          <a
            href="#resumen"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.summary}
          </a>
          <a
            href="#guia"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.guide}
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <label htmlFor="ayudaszona-lang-select" className="sr-only">
            {t.nav.langLabel}
          </label>
          <select
            id="ayudaszona-lang-select"
            value={lang}
            onChange={(e) => onChangeLang(e.target.value as SupportedLang)}
            aria-label={t.nav.langLabel}
            className="h-9 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1E40AF]/40 focus:border-[#1E40AF] focus:outline-none whitespace-nowrap shrink-0 cursor-pointer"
          >
            {SUPPORTED_LANGS.map((code) => (
              <option key={code} value={code}>
                {LANG_META[code].label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
