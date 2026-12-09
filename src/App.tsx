import { ArrowDown, FileText, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AffiliationBlock } from './components/AffiliationBlock';
import { AyudasZonaSvg } from './components/AyudasZonaSvg';
import { ChecklistWorkspace } from './components/ChecklistWorkspace';
import {
  CookieConsentBanner,
  loadConsentPreferences,
  type ConsentPreferences,
} from './components/CookieConsentBanner';
import { EditorialSeoSection } from './components/EditorialSeoSection';
import { GrantCatalog } from './components/GrantCatalog';
import { Header } from './components/Header';
import { LegalPages } from './components/LegalPages';
import { SummaryDocument } from './components/SummaryDocument';
import { CANONICAL_ORIGIN, getCanonicalUrl, isRtlLang } from './constants/seo';
import { GRANTS_CATALOG } from './data/grantsData';
import { TERRITORIES } from './data/territories';
import { LEGAL_TRANSLATIONS } from './i18n/legalTranslations';
import { TRANSLATIONS } from './i18n/translations';
import type {
  ActiveFilters,
  GrantDraftData,
  PageId,
  PersistedAppState,
  SupportedLang,
  TerritoryId,
} from './types/grants';
import {
  detectInitialLang,
  detectInitialPage,
  isSupportedLang,
  saveLangPreference,
  syncDocumentSeo,
} from './utils/seo';
import { parseShareHashFromWindow } from './utils/shareHash';
import {
  DEFAULT_FILTERS,
  EMPTY_DRAFT,
  createDefaultState,
  getGrantRecord,
  loadPersistedState,
  savePersistedState,
} from './utils/storage';

const DEFAULT_GRANT_ID = GRANTS_CATALOG[0].id;

function resolveInitialState(): PersistedAppState {
  const initialLang = detectInitialLang();
  const base = createDefaultState(initialLang, DEFAULT_GRANT_ID);
  const stored = loadPersistedState();

  if (stored) {
    if (isSupportedLang(stored.lang)) {
      base.lang = stored.lang;
    }
    if (stored.filters) {
      base.filters = {
        territory: stored.filters.territory || DEFAULT_FILTERS.territory,
        province: typeof stored.filters.province === 'string' ? stored.filters.province : '',
        profile: stored.filters.profile || DEFAULT_FILTERS.profile,
        query: typeof stored.filters.query === 'string' ? stored.filters.query : '',
      };
    }
    if (
      typeof stored.selectedGrantId === 'string' &&
      GRANTS_CATALOG.some((g) => g.id === stored.selectedGrantId)
    ) {
      base.selectedGrantId = stored.selectedGrantId;
    }
    if (stored.recordsByGrant && typeof stored.recordsByGrant === 'object') {
      base.recordsByGrant = stored.recordsByGrant;
    }
  }

  // Override with #a=... shared hash if present (non-sensitive shared workspace)
  const shared = parseShareHashFromWindow();
  if (shared) {
    base.lang = shared.l;
    base.filters = shared.f;
    const validGrantId = GRANTS_CATALOG.some((g) => g.id === shared.g)
      ? shared.g
      : base.selectedGrantId;
    base.selectedGrantId = validGrantId;
    base.recordsByGrant = {
      ...base.recordsByGrant,
      [validGrantId]: {
        checkedDocIds: shared.c,
        draft: shared.d,
        updatedAt: new Date().toISOString(),
      },
    };
  }

  return base;
}

function findTerritoryForProvince(province: string): TerritoryId | null {
  if (!province) return null;
  for (const terr of TERRITORIES) {
    if (terr.id !== 'all' && terr.provinces.includes(province)) {
      return terr.id;
    }
  }
  return null;
}

function updateBrowserQuery(lang: SupportedLang, page: PageId): void {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams();
    if (page !== 'home') {
      params.set('page', page);
    }
    if (lang !== 'es') {
      params.set('lang', lang);
    }
    const qs = params.toString();
    const hash = page === 'home' ? window.location.hash : '';
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${hash}`;
    window.history.pushState(null, '', nextUrl);
  } catch {
    // ignore history errors
  }
}

export default function App() {
  const [appState, setAppState] = useState<PersistedAppState>(() => resolveInitialState());
  const [activePage, setActivePage] = useState<PageId>(() => detectInitialPage());
  const [consentPrefs, setConsentPrefs] = useState<ConsentPreferences | null>(() =>
    loadConsentPreferences()
  );
  const [consentBannerOpen, setConsentBannerOpen] = useState<boolean>(
    () => loadConsentPreferences() === null
  );

  const lang = appState.lang;
  const t = TRANSLATIONS[lang];
  const legal = LEGAL_TRANSLATIONS[lang];
  const isRtl = isRtlLang(lang);

  // Sync HTML lang/dir, canonical, hreflang, meta tags, and JSON-LD
  useEffect(() => {
    syncDocumentSeo(lang, t, activePage, legal);
    saveLangPreference(lang);
  }, [lang, t, activePage, legal]);

  // Listen to browser back/forward navigation for ?page= and ?lang=
  useEffect(() => {
    const handlePopState = () => {
      setActivePage(detectInitialPage());
      const params = new URLSearchParams(window.location.search);
      const paramLang = params.get('lang')?.toLowerCase();
      if (isSupportedLang(paramLang)) {
        setAppState((prev) => ({ ...prev, lang: paramLang }));
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Persist workspace to localStorage
  useEffect(() => {
    savePersistedState(appState);
  }, [appState]);

  const filteredGrants = useMemo(() => {
    const q = appState.filters.query.trim().toLowerCase();
    const effectiveTerritory =
      appState.filters.territory !== 'all'
        ? appState.filters.territory
        : findTerritoryForProvince(appState.filters.province) || 'all';

    return GRANTS_CATALOG.filter((grant) => {
      if (effectiveTerritory !== 'all') {
        const matchesTerritory =
          grant.territories.includes('all') ||
          grant.territories.includes(effectiveTerritory);
        if (!matchesTerritory) return false;
      }

      if (appState.filters.province && grant.provinces && grant.provinces.length > 0) {
        if (!grant.provinces.includes(appState.filters.province)) {
          return false;
        }
      }

      if (appState.filters.profile !== 'all' && grant.profile !== appState.filters.profile) {
        return false;
      }

      if (q) {
        const haystack = [
          grant.title[lang],
          grant.summary[lang],
          grant.title.es,
          grant.summary.es,
          grant.officialSourceLabel,
          ...grant.requirements[lang],
          ...grant.documents.map((d) => d.text[lang]),
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [appState.filters, lang]);

  const selectedGrant = useMemo(() => {
    return (
      GRANTS_CATALOG.find((g) => g.id === appState.selectedGrantId) || GRANTS_CATALOG[0]
    );
  }, [appState.selectedGrantId]);

  const activeRecord = useMemo(() => {
    return getGrantRecord(appState.recordsByGrant, selectedGrant.id);
  }, [appState.recordsByGrant, selectedGrant.id]);

  const handleChangeLang = (nextLang: SupportedLang) => {
    setAppState((prev) => ({
      ...prev,
      lang: nextLang,
    }));
    updateBrowserQuery(nextLang, activePage);
  };

  const handleNavigatePage = (page: PageId, anchorId?: string) => {
    setActivePage(page);
    updateBrowserQuery(lang, page);
    if (typeof window !== 'undefined') {
      if (page === 'home' && anchorId) {
        requestAnimationFrame(() => {
          const el = document.getElementById(anchorId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleChangeFilters = (nextFilters: ActiveFilters) => {
    setAppState((prev) => ({
      ...prev,
      filters: nextFilters,
    }));
  };

  const handleSelectGrant = (grantId: string) => {
    setAppState((prev) => ({
      ...prev,
      selectedGrantId: grantId,
    }));
    if (typeof document !== 'undefined') {
      const target = document.getElementById('checklist');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleToggleDoc = (docId: string) => {
    setAppState((prev) => {
      const current = getGrantRecord(prev.recordsByGrant, selectedGrant.id);
      const exists = current.checkedDocIds.includes(docId);
      const nextChecked = exists
        ? current.checkedDocIds.filter((id) => id !== docId)
        : [...current.checkedDocIds, docId];

      return {
        ...prev,
        recordsByGrant: {
          ...prev.recordsByGrant,
          [selectedGrant.id]: {
            ...current,
            checkedDocIds: nextChecked,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleClearChecklist = () => {
    setAppState((prev) => {
      const current = getGrantRecord(prev.recordsByGrant, selectedGrant.id);
      return {
        ...prev,
        recordsByGrant: {
          ...prev.recordsByGrant,
          [selectedGrant.id]: {
            ...current,
            checkedDocIds: [],
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleUpdateDraft = (nextDraft: GrantDraftData) => {
    setAppState((prev) => {
      const current = getGrantRecord(prev.recordsByGrant, selectedGrant.id);
      return {
        ...prev,
        recordsByGrant: {
          ...prev.recordsByGrant,
          [selectedGrant.id]: {
            ...current,
            draft: nextDraft,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleClearDraft = () => {
    handleUpdateDraft({ ...EMPTY_DRAFT });
  };

  const handleImportState = (imported: PersistedAppState) => {
    setAppState({
      version: 1,
      lang: isSupportedLang(imported.lang) ? imported.lang : lang,
      filters: imported.filters || DEFAULT_FILTERS,
      selectedGrantId: GRANTS_CATALOG.some((g) => g.id === imported.selectedGrantId)
        ? imported.selectedGrantId
        : DEFAULT_GRANT_ID,
      recordsByGrant: imported.recordsByGrant || {},
    });
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <Header
        lang={lang}
        activePage={activePage}
        onChangeLang={handleChangeLang}
        onNavigatePage={handleNavigatePage}
        t={t}
        legal={legal}
      />

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
        {activePage !== 'home' ? (
          <LegalPages
            page={activePage}
            legal={legal}
            onBackHome={() => handleNavigatePage('home', 'top')}
            onReopenConsent={() => setConsentBannerOpen(true)}
          />
        ) : (
          <>
            {/* Hero */}
            <section className="no-print space-y-6">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8">
                <p className="text-xs font-semibold text-[#1E40AF]">{t.hero.kicker}</p>
                <h1 className="text-balance mt-2 max-w-4xl font-display text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                  {t.hero.h1}
                </h1>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  {t.hero.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="#buscador"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E3A8A] whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#resumen"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1E40AF]/40 hover:bg-slate-100 whitespace-nowrap shrink-0"
                  >
                    <FileText className="h-4 w-4 text-[#1E40AF]" aria-hidden="true" />
                    <span>{t.hero.ctaSecondary}</span>
                  </a>
                </div>

                <div className="mt-5 flex items-start gap-2 border-t border-[#E2E8F0] pt-4 text-xs text-slate-600">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                    aria-hidden="true"
                  />
                  <span>{t.hero.privacyNote}</span>
                </div>
              </div>

              <AyudasZonaSvg t={t} isRtl={isRtl} />
            </section>

            {/* 1. Interactive Filter & Catalog */}
            <GrantCatalog
              lang={lang}
              t={t}
              filters={appState.filters}
              onChangeFilters={handleChangeFilters}
              filteredGrants={filteredGrants}
              selectedGrantId={selectedGrant.id}
              onSelectGrant={handleSelectGrant}
              recordsByGrant={appState.recordsByGrant}
            />

            {/* 2. Checklist & Draft Workspace */}
            <ChecklistWorkspace
              lang={lang}
              t={t}
              grant={selectedGrant}
              checkedDocIds={activeRecord.checkedDocIds}
              onToggleDoc={handleToggleDoc}
              onClearChecklist={handleClearChecklist}
              draft={activeRecord.draft}
              onUpdateDraft={handleUpdateDraft}
              onClearDraft={handleClearDraft}
            />

            {/* 3. Printable Summary, Share & JSON/CSV */}
            <SummaryDocument
              lang={lang}
              t={t}
              filters={appState.filters}
              grant={selectedGrant}
              checkedDocIds={activeRecord.checkedDocIds}
              draft={activeRecord.draft}
              fullState={appState}
              onImportState={handleImportState}
            />

            {/* Contextual Affiliation (discreet & helpful) */}
            <AffiliationBlock t={t} />

            {/* Editorial SEO Guide, Interactive FAQ & Disclaimer */}
            <EditorialSeoSection t={t} />
          </>
        )}
      </main>

      <footer className="no-print border-t border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl space-y-4 px-4 py-7 text-xs text-slate-600 sm:px-6">
          <nav
            aria-label="Enlaces legales y de confianza"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#E2E8F0] pb-4 font-medium"
          >
            <a
              href={getCanonicalUrl(lang, 'about')}
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage('about');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {legal.footerLinks.about}
            </a>
            <a
              href={getCanonicalUrl(lang, 'legal')}
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage('legal');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {legal.footerLinks.legal}
            </a>
            <a
              href={getCanonicalUrl(lang, 'privacy')}
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage('privacy');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {legal.footerLinks.privacy}
            </a>
            <a
              href={getCanonicalUrl(lang, 'cookies')}
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage('cookies');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {legal.footerLinks.cookies}
            </a>
            <a
              href={getCanonicalUrl(lang, 'contact')}
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage('contact');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {legal.footerLinks.contact}
            </a>
            <button
              type="button"
              onClick={() => setConsentBannerOpen(true)}
              className="text-slate-600 hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              {legal.footerLinks.cookieSettings}
            </button>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3 text-slate-500">
            <p>{t.footer.brandNote}</p>
            <p>
              {t.footer.canonicalLabel}{' '}
              <a
                href={`${CANONICAL_ORIGIN}/`}
                className="font-medium text-[#1E40AF] hover:underline"
              >
                {CANONICAL_ORIGIN}/
              </a>
            </p>
          </div>
        </div>
      </footer>

      <CookieConsentBanner
        legal={legal}
        isOpen={consentBannerOpen}
        initialAdsConsent={consentPrefs ? consentPrefs.personalizedAds : true}
        onClose={(prefs) => {
          setConsentPrefs(prefs);
          setConsentBannerOpen(false);
        }}
        onNavigatePage={(p) => handleNavigatePage(p)}
      />
    </div>
  );
}
