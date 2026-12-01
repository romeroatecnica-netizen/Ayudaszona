import { Check, ExternalLink, RotateCcw, Search } from 'lucide-react';
import { PROFILES, TERRITORIES, getProvincesForTerritory } from '../data/territories';
import type { TranslationBundle } from '../i18n/types';
import type {
  ActiveFilters,
  GrantItem,
  GrantProgressRecord,
  ProfileId,
  SupportedLang,
  TerritoryId,
} from '../types/grants';

interface GrantCatalogProps {
  lang: SupportedLang;
  t: TranslationBundle;
  filters: ActiveFilters;
  onChangeFilters: (next: ActiveFilters) => void;
  filteredGrants: GrantItem[];
  selectedGrantId: string;
  onSelectGrant: (grantId: string) => void;
  recordsByGrant: Record<string, GrantProgressRecord>;
}

export function GrantCatalog({
  lang,
  t,
  filters,
  onChangeFilters,
  filteredGrants,
  selectedGrantId,
  onSelectGrant,
  recordsByGrant,
}: GrantCatalogProps) {
  const availableProvinces = getProvincesForTerritory(filters.territory);

  const handleTerritoryChange = (territory: TerritoryId) => {
    const nextProvinces = getProvincesForTerritory(territory);
    const keepProvince = nextProvinces.includes(filters.province) ? filters.province : '';
    onChangeFilters({
      ...filters,
      territory,
      province: keepProvince,
    });
  };

  const handleReset = () => {
    onChangeFilters({
      territory: 'all',
      province: '',
      profile: 'all',
      query: '',
    });
  };

  return (
    <section id="buscador" className="no-print space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
          {t.filters.sectionTitle}
        </h2>
        <p className="tabular-nums text-sm font-semibold text-[#1E40AF]">
          {filteredGrants.length} {t.filters.matchingCountSuffix}
        </p>
      </div>

      {/* Filter Bar */}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="filter-territory"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              {t.filters.territoryLabel}
            </label>
            <select
              id="filter-territory"
              value={filters.territory}
              onChange={(e) => handleTerritoryChange(e.target.value as TerritoryId)}
              className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
            >
              {TERRITORIES.map((terr) => (
                <option key={terr.id} value={terr.id}>
                  {terr.names[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-province"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              {t.filters.provinceLabel}
            </label>
            <select
              id="filter-province"
              value={filters.province}
              onChange={(e) => onChangeFilters({ ...filters, province: e.target.value })}
              className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
            >
              <option value="">{t.filters.allProvinces}</option>
              {availableProvinces.map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-profile"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              {t.filters.profileLabel}
            </label>
            <select
              id="filter-profile"
              value={filters.profile}
              onChange={(e) =>
                onChangeFilters({ ...filters, profile: e.target.value as ProfileId })
              }
              className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
            >
              {PROFILES.map((prof) => (
                <option key={prof.id} value={prof.id}>
                  {prof.names[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-query"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              {t.filters.searchLabel}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="filter-query"
                type="search"
                value={filters.query}
                onChange={(e) => onChangeFilters({ ...filters, query: e.target.value })}
                placeholder={t.filters.searchPlaceholder}
                className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] ps-9 pe-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {(filters.territory !== 'all' ||
          filters.province !== '' ||
          filters.profile !== 'all' ||
          filters.query !== '') && (
          <div className="mt-3 flex justify-end border-t border-[#E2E8F0] pt-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {t.filters.resetFilters}
            </button>
          </div>
        )}
      </div>

      {/* Results Grid */}
      {filteredGrants.length === 0 ? (
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center">
          <p className="font-display text-base font-bold text-slate-900">
            {t.filters.emptyTitle}
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            {t.filters.emptySubtitle}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t.filters.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredGrants.map((grant) => {
            const isSelected = grant.id === selectedGrantId;
            const profileDef = PROFILES.find((p) => p.id === grant.profile);
            const record = recordsByGrant[grant.id];
            const checkedCount = record?.checkedDocIds?.length || 0;
            const totalDocs = grant.documents.length;
            const pct = totalDocs > 0 ? Math.round((checkedCount / totalDocs) * 100) : 0;

            return (
              <article
                key={grant.id}
                className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                  isSelected
                    ? 'border-[#1E40AF] bg-[#FFFFFF] ring-1 ring-[#1E40AF]'
                    : 'border-[#E2E8F0] bg-[#FFFFFF] hover:border-slate-300'
                }`}
              >
                <div>
                  {/* Quiet unboxed metadata line */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className="font-medium text-[#1E40AF]">
                      {t.filters.scopeLabels[grant.scope]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{profileDef?.names[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        grant.status === 'periodic'
                          ? 'text-[#059669] font-medium'
                          : 'text-[#D97706] font-medium'
                      }
                    >
                      {t.filters.statusLabels[grant.status]}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-slate-900">
                    {grant.title[lang]}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {grant.summary[lang]}
                  </p>

                  <dl className="mt-4 space-y-1.5 border-t border-[#E2E8F0] pt-3 text-xs">
                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="text-slate-500 shrink-0">{t.filters.amountLabel}:</dt>
                      <dd className="tabular-nums text-end font-semibold text-slate-800">
                        {grant.indicativeAmount[lang]}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="text-slate-500 shrink-0">{t.filters.deadlineLabel}:</dt>
                      <dd className="text-end text-slate-700">
                        {grant.indicativeDeadline[lang]}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectGrant(grant.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#059669] text-white'
                        : 'bg-[#1E40AF] text-white hover:bg-[#1E3A8A]'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>
                      {isSelected ? t.filters.selectedGrantBtn : t.filters.selectGrantBtn}
                    </span>
                    {checkedCount > 0 && (
                      <span className="tabular-nums opacity-90">({pct}%)</span>
                    )}
                  </button>

                  <a
                    href={grant.officialSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#1E40AF] hover:underline underline-offset-2 whitespace-nowrap shrink-0"
                  >
                    <span>{t.filters.officialSearchBtn}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
