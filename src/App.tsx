import { ArrowDown, FileText, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { AffiliationBlock } from './components/AffiliationBlock';
import { AyudasZonaSvg } from './components/AyudasZonaSvg';
import { ChecklistWorkspace } from './components/ChecklistWorkspace';
import { EditorialSeoSection } from './components/EditorialSeoSection';
import { GrantCatalog } from './components/GrantCatalog';
import { Header } from './components/Header';
import { SummaryDocument } from './components/SummaryDocument';
import { CANONICAL_ORIGIN, isRtlLang } from './constants/seo';
import { GRANTS_CATALOG } from './data/grantsData';
import { TERRITORIES } from './data/territories';
import { TRANSLATIONS } from './i18n/translations';
import type {
  ActiveFilters,
  GrantDraftData,
  PersistedAppState,
  SupportedLang,
  TerritoryId,
} from './types/grants';
import {
  detectInitialLang,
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

export default function App() {
  const [appState, setAppState] = useState<PersistedAppState>(() => resolveInitialState());

  const lang = appState.lang;
  const t = TRANSLATIONS[lang];
  const isRtl = isRtlLang(lang);

  // Sync HTML lang/dir, canonical, hreflang, meta tags, and JSON-LD
  useEffect(() => {
    syncDocumentSeo(lang, t);
    saveLangPreference(lang);
  }, [lang, t]);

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
      // Territory check
      if (effectiveTerritory !== 'all') {
        const matchesTerritory =
          grant.territories.includes('all') ||
          grant.territories.includes(effectiveTerritory);
        if (!matchesTerritory) return false;
      }

      // Province check (if grant explicitly restricts provinces)
      if (appState.filters.province && grant.provinces && grant.provinces.length > 0) {
        if (!grant.provinces.includes(appState.filters.province)) {
          return false;
        }
      }

      // Profile check
      if (appState.filters.profile !== 'all' && grant.profile !== appState.filters.profile) {
        return false;
      }

      // Keyword search (active language + Spanish fallback)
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
      <Header lang={lang} onChangeLang={handleChangeLang} t={t} />

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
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

        {/* AdSense Slot 1 (between tool/summary and editorial SEO) */}
        <AdSlot slotId="1001001001" minHeightClass="min-h-[112px]" t={t} />

        {/* Contextual Affiliation */}
        <AffiliationBlock t={t} />

        {/* Editorial SEO Guide, Interactive FAQ & Disclaimer */}
        <EditorialSeoSection t={t} />

        {/* AdSense Slot 2 (end of page) */}
        <AdSlot slotId="1001001002" minHeightClass="min-h-[112px]" t={t} />
      </main>

      <footer className="no-print border-t border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:px-6">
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
      </footer>
    </div>
  );
}
