import { LANG_META, SUPPORTED_LANGS, getCanonicalUrl } from '../constants/seo';
import type { LegalContentBundle } from '../i18n/legalTypes';
import type { TranslationBundle } from '../i18n/types';
import type { PageId, SupportedLang } from '../types/grants';

interface HeaderProps {
  lang: SupportedLang;
  activePage: PageId;
  onChangeLang: (lang: SupportedLang) => void;
  onNavigatePage: (page: PageId, anchorId?: string) => void;
  t: TranslationBundle;
  legal: LegalContentBundle;
}

export function Header({
  lang,
  activePage,
  onChangeLang,
  onNavigatePage,
  t,
  legal,
}: HeaderProps) {
  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, anchorId: string) => {
    e.preventDefault();
    onNavigatePage('home', anchorId);
  };

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        <a
          href={getCanonicalUrl(lang, 'home')}
          onClick={(e) => {
            e.preventDefault();
            onNavigatePage('home', 'top');
          }}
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
            onClick={(e) => handleSectionLink(e, 'buscador')}
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.catalog}
          </a>
          <a
            href="#checklist"
            onClick={(e) => handleSectionLink(e, 'checklist')}
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.checklist}
          </a>
          <a
            href="#resumen"
            onClick={(e) => handleSectionLink(e, 'resumen')}
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.summary}
          </a>
          <a
            href="#guia"
            onClick={(e) => handleSectionLink(e, 'guia')}
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.guide}
          </a>
          <a
            href={getCanonicalUrl(lang, 'about')}
            onClick={(e) => {
              e.preventDefault();
              onNavigatePage('about');
            }}
            className={`hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              activePage === 'about' ? 'font-semibold text-[#1E40AF]' : ''
            }`}
          >
            {legal.footerLinks.about}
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
