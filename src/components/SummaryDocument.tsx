import {
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Link2,
  MessageCircle,
  Printer,
  Upload,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { PROFILES, TERRITORIES } from '../data/territories';
import type { TranslationBundle } from '../i18n/types';
import type {
  ActiveFilters,
  GrantDraftData,
  GrantItem,
  PersistedAppState,
  SupportedLang,
} from '../types/grants';
import {
  buildCsvSummary,
  buildPlainTextSummary,
  downloadFile,
  parseImportedJsonState,
} from '../utils/exportSummary';
import { buildCanonicalShareUrl, buildShareHash } from '../utils/shareHash';

interface SummaryDocumentProps {
  lang: SupportedLang;
  t: TranslationBundle;
  filters: ActiveFilters;
  grant: GrantItem;
  checkedDocIds: string[];
  draft: GrantDraftData;
  fullState: PersistedAppState;
  onImportState: (imported: PersistedAppState) => void;
}

export function SummaryDocument({
  lang,
  t,
  filters,
  grant,
  checkedDocIds,
  draft,
  fullState,
  onImportState,
}: SummaryDocumentProps) {
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [importNotice, setImportNotice] = useState<{
    type: 'ok' | 'err';
    msg: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const territoryName =
    TERRITORIES.find((item) => item.id === filters.territory)?.names[lang] ||
    filters.territory;
  const provinceName = filters.province || t.filters.allProvinces;
  const profileName =
    PROFILES.find((item) => item.id === filters.profile)?.names[lang] ||
    filters.profile;

  const checkedDocs = grant.documents.filter((d) => checkedDocIds.includes(d.id));
  const pendingDocs = grant.documents.filter((d) => !checkedDocIds.includes(d.id));
  const totalDocs = grant.documents.length;
  const pct = totalDocs > 0 ? Math.round((checkedDocs.length / totalDocs) * 100) : 0;

  const summaryCtx = {
    lang,
    bundle: t,
    grant,
    filters,
    territoryLabel: territoryName,
    provinceLabel: provinceName,
    profileLabel: profileName,
    checkedDocIds,
    draft,
  };

  const getShareUrl = () => {
    const hash = buildShareHash({
      lang,
      filters,
      selectedGrantId: grant.id,
      checkedDocIds,
      draft,
    });
    if (typeof window !== 'undefined') {
      try {
        window.history.replaceState(null, '', hash);
      } catch {
        // ignore history restrictions
      }
    }
    return buildCanonicalShareUrl({
      lang,
      filters,
      selectedGrantId: grant.id,
      checkedDocIds,
      draft,
    });
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleCopySummary = async () => {
    const text = buildPlainTextSummary(summaryCtx);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // Fallback ignored in headless environments
    }
  };

  const handleCopyLink = async () => {
    const url = getShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // ignore
    }
  };

  const whatsappUrl = (() => {
    const shareUrl = buildCanonicalShareUrl({
      lang,
      filters,
      selectedGrantId: grant.id,
      checkedDocIds,
      draft,
    });
    const message = [
      t.summary.whatsappIntro,
      `• ${grant.title[lang]}`,
      `• ${territoryName}${filters.province ? ` (${filters.province})` : ''}`,
      `• ${t.summary.checklistStatusLabel}: ${checkedDocs.length}/${totalDocs} (${pct}%)`,
      draft.projectTitle ? `• ${t.workspace.fields.projectTitle}: ${draft.projectTitle}` : '',
      shareUrl,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  })();

  const handleExportJson = () => {
    downloadFile(
      `ayudaszona-${grant.id}.json`,
      JSON.stringify(fullState, null, 2),
      'application/json;charset=utf-8'
    );
  };

  const handleExportCsv = () => {
    const csv = buildCsvSummary(summaryCtx);
    downloadFile(
      `ayudaszona-${grant.id}.csv`,
      csv,
      'text/csv;charset=utf-8'
    );
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const content = await file.text();
      const parsed = parseImportedJsonState(content);
      if (!parsed) {
        setImportNotice({ type: 'err', msg: t.summary.importError });
      } else {
        onImportState(parsed);
        setImportNotice({ type: 'ok', msg: t.summary.importSuccess });
      }
    } catch {
      setImportNotice({ type: 'err', msg: t.summary.importError });
    } finally {
      e.target.value = '';
      setTimeout(() => setImportNotice(null), 3500);
    }
  };

  const todayStr = new Date().toLocaleDateString(lang === 'ary' ? 'ar-MA' : lang, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <section id="resumen" className="space-y-4">
      <div className="no-print space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
          {t.summary.sectionTitle}
        </h2>
        <p className="max-w-3xl text-sm text-slate-600">{t.summary.subtitle}</p>
      </div>

      {/* Action Toolbar */}
      <div className="no-print flex flex-wrap items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>{t.summary.printBtn}</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            getShareUrl();
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-[#D97706] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B45309] whitespace-nowrap shrink-0"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{t.summary.whatsappBtn}</span>
        </a>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1E40AF]/40 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copiedLink ? (
            <Check className="h-4 w-4 text-[#059669]" aria-hidden="true" />
          ) : (
            <Link2 className="h-4 w-4 text-[#1E40AF]" aria-hidden="true" />
          )}
          <span>{copiedLink ? t.summary.linkCopiedFeedback : t.summary.copyLinkBtn}</span>
        </button>

        <button
          type="button"
          onClick={handleCopySummary}
          className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1E40AF]/40 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copiedSummary ? (
            <Check className="h-4 w-4 text-[#059669]" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 text-slate-600" aria-hidden="true" />
          )}
          <span>{copiedSummary ? t.summary.copiedFeedback : t.summary.copySummaryBtn}</span>
        </button>

        <button
          type="button"
          onClick={handleExportJson}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.summary.exportJsonBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.summary.importJsonBtn}</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleImportFile}
          className="hidden"
          aria-label={t.summary.importJsonBtn}
        />

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.summary.exportCsvBtn}</span>
        </button>
      </div>

      {importNotice && (
        <div
          role="status"
          className={`no-print rounded-lg border px-4 py-2.5 text-xs font-semibold ${
            importNotice.type === 'ok'
              ? 'border-[#059669]/40 bg-emerald-50 text-emerald-900'
              : 'border-red-300 bg-red-50 text-red-900'
          }`}
        >
          {importNotice.msg}
        </div>
      )}

      {/* Printable Structured Summary Document */}
      <article
        id="print-summary-document"
        className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div>
            <p className="text-xs font-semibold text-[#1E40AF]">AyudasZona</p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900 sm:text-xl">
              {t.summary.docHeaderTitle}
            </h3>
          </div>
          <p className="tabular-nums text-xs text-slate-500">
            {t.summary.generatedLabel}: <strong className="text-slate-800">{todayStr}</strong>
          </p>
        </div>

        {/* Metadata Table */}
        <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 border-b border-[#E2E8F0] pb-5 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs font-medium text-slate-500">{t.summary.activeTerritoryLabel}</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">{territoryName}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">{t.summary.activeProvinceLabel}</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">{provinceName}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">{t.summary.activeProfileLabel}</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">{profileName}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-medium text-slate-500">{t.summary.selectedGrantLabel}</dt>
            <dd className="mt-0.5 font-semibold text-[#1E40AF]">{grant.title[lang]}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">{t.summary.checklistStatusLabel}</dt>
            <dd
              className={`tabular-nums mt-0.5 font-bold ${
                pct === 100 ? 'text-[#059669]' : 'text-slate-900'
              }`}
            >
              {checkedDocs.length}/{totalDocs} ({pct}%)
            </dd>
          </div>
          <div className="sm:col-span-3">
            <dt className="text-xs font-medium text-slate-500">{t.summary.officialSourceLabel}</dt>
            <dd className="mt-0.5 text-xs text-slate-700 break-all">
              {grant.officialSourceLabel} —{' '}
              <a
                href={grant.officialSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1E40AF] underline"
              >
                {grant.officialSearchUrl}
              </a>
            </dd>
          </div>
        </dl>

        {/* Checklist Summary */}
        <div className="mt-5 grid grid-cols-1 gap-6 border-b border-[#E2E8F0] pb-5 md:grid-cols-2 print-break-inside-avoid">
          <div>
            <h4 className="text-xs font-bold text-[#059669]">
              {t.summary.checkedDocsHeading} ({checkedDocs.length})
            </h4>
            {checkedDocs.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">{t.summary.noneLabel}</p>
            ) : (
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-800">
                {checkedDocs.map((doc) => (
                  <li key={doc.id} className="flex items-start gap-2">
                    <span className="font-bold text-[#059669]" aria-hidden="true">
                      ✓
                    </span>
                    <span>{doc.text[lang]}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#D97706]">
              {t.summary.pendingDocsHeading} ({pendingDocs.length})
            </h4>
            {pendingDocs.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">{t.summary.noneLabel}</p>
            ) : (
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
                {pendingDocs.map((doc) => (
                  <li key={doc.id} className="flex items-start gap-2">
                    <span className="font-bold text-slate-400" aria-hidden="true">
                      □
                    </span>
                    <span>{doc.text[lang]}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Draft Summary */}
        <div className="mt-5 border-b border-[#E2E8F0] pb-5 print-break-inside-avoid">
          <h4 className="text-xs font-bold text-slate-800">{t.summary.draftSectionHeading}</h4>
          <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">{t.workspace.fields.projectTitle}</dt>
              <dd className="mt-0.5 font-medium text-slate-900">
                {draft.projectTitle || '—'}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">{t.workspace.fields.municipalityProvince}</dt>
              <dd className="mt-0.5 font-medium text-slate-900">
                {draft.municipalityProvince || '—'}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">{t.workspace.fields.estimatedAmount}</dt>
              <dd className="tabular-nums mt-0.5 font-medium text-slate-900">
                {draft.estimatedAmount ? `${draft.estimatedAmount} €` : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">{t.workspace.fields.targetDate}</dt>
              <dd className="tabular-nums mt-0.5 font-medium text-slate-900">
                {draft.targetDate || '—'}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-slate-500">{t.workspace.fields.notes}</dt>
              <dd className="mt-0.5 whitespace-pre-wrap leading-relaxed text-slate-800">
                {draft.notes || '—'}
              </dd>
            </div>
          </dl>
        </div>

        {/* Footer Disclaimer in Printed Dossier */}
        <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
          {t.editorial.disclaimerBody}
        </p>
      </article>
    </section>
  );
}
