import { AlertTriangle, CheckSquare, ExternalLink, ShieldAlert, Square, Trash2 } from 'lucide-react';
import type { TranslationBundle } from '../i18n/types';
import type {
  DocCategoryId,
  GrantDraftData,
  GrantItem,
  SupportedLang,
} from '../types/grants';
import { hasSensitivePattern } from '../utils/storage';

interface ChecklistWorkspaceProps {
  lang: SupportedLang;
  t: TranslationBundle;
  grant: GrantItem;
  checkedDocIds: string[];
  onToggleDoc: (docId: string) => void;
  onClearChecklist: () => void;
  draft: GrantDraftData;
  onUpdateDraft: (next: GrantDraftData) => void;
  onClearDraft: () => void;
}

const DOC_CATEGORY_ORDER: DocCategoryId[] = [
  'certificado',
  'memoria',
  'justificantes',
  'declaraciones',
];

export function ChecklistWorkspace({
  lang,
  t,
  grant,
  checkedDocIds,
  onToggleDoc,
  onClearChecklist,
  draft,
  onUpdateDraft,
  onClearDraft,
}: ChecklistWorkspaceProps) {
  const totalDocs = grant.documents.length;
  const readyCount = grant.documents.filter((d) => checkedDocIds.includes(d.id)).length;
  const progressPct = totalDocs > 0 ? Math.round((readyCount / totalDocs) * 100) : 0;
  const isComplete = totalDocs > 0 && readyCount === totalDocs;
  const sensitiveDetected = hasSensitivePattern(draft);

  return (
    <section id="checklist" className="no-print space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
          {t.workspace.sectionTitle}
        </h2>
        <div className="tabular-nums text-sm font-semibold text-slate-700">
          <span className={isComplete ? 'text-[#059669]' : 'text-[#1E40AF]'}>
            {readyCount}/{totalDocs}
          </span>{' '}
          {t.workspace.docsReadyLabel} ·{' '}
          <span className={isComplete ? 'text-[#059669]' : 'text-[#1E40AF]'}>
            {progressPct}%
          </span>
        </div>
      </div>

      {/* Selected Grant Context & Requirements */}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#1E40AF]">
              {t.filters.scopeLabels[grant.scope]} · {grant.officialSourceLabel}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900 sm:text-xl">
              {grant.title[lang]}
            </h3>
          </div>
          <a
            href={grant.officialSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#1E40AF] transition-colors hover:border-[#1E40AF]/40 hover:bg-slate-100 whitespace-nowrap shrink-0"
          >
            <span>{t.filters.officialSearchBtn}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Validity Reminder (Amber) */}
        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#D97706]/30 bg-amber-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]"
            aria-hidden="true"
          />
          <span>{t.workspace.validityWarning}</span>
        </div>

        {/* Requirements list */}
        <div className="mt-4 border-t border-[#E2E8F0] pt-4">
          <h4 className="text-xs font-bold text-slate-700">
            {t.workspace.requirementsTitle}
          </h4>
          <ul className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-3">
            {grant.requirements[lang].map((req, idx) => (
              <li
                key={idx}
                className="text-xs leading-relaxed text-slate-600 flex items-start gap-2"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 2-Column Workspace: Checklist + Non-Sensitive Form Draft */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left: Checklist */}
        <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-slate-900">
                {t.workspace.checklistTabTitle}
              </h3>
              <span
                className={`tabular-nums text-sm font-bold ${
                  isComplete ? 'text-[#059669]' : 'text-[#1E40AF]'
                }`}
              >
                {progressPct}%
              </span>
            </div>

            {/* Progress bar */}
            <div
              className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={t.workspace.progressLabel}
            >
              <div
                className={`h-full transition-all duration-200 ${
                  isComplete ? 'bg-[#059669]' : 'bg-[#1E40AF]'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Grouped documents */}
            <div className="mt-5 space-y-5">
              {DOC_CATEGORY_ORDER.map((catId) => {
                const docsInCat = grant.documents.filter((d) => d.category === catId);
                if (docsInCat.length === 0) return null;

                return (
                  <div key={catId}>
                    <h4 className="mb-2 text-xs font-semibold text-slate-500">
                      {t.workspace.docCategories[catId]}
                    </h4>
                    <ul className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                      {docsInCat.map((doc) => {
                        const checked = checkedDocIds.includes(doc.id);
                        return (
                          <li key={doc.id}>
                            <button
                              type="button"
                              onClick={() => onToggleDoc(doc.id)}
                              aria-pressed={checked}
                              className="flex w-full items-start gap-3 py-3 text-start transition-colors hover:bg-[#F8FAFC] cursor-pointer"
                            >
                              {checked ? (
                                <CheckSquare
                                  className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Square
                                  className="mt-0.5 h-5 w-5 shrink-0 text-slate-400"
                                  aria-hidden="true"
                                />
                              )}
                              <span
                                className={`text-sm leading-snug ${
                                  checked
                                    ? 'font-medium text-[#059669]'
                                    : 'text-slate-800'
                                }`}
                              >
                                {doc.text[lang]}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {readyCount > 0 && (
            <div className="mt-5 flex justify-end border-t border-[#E2E8F0] pt-3">
              <button
                type="button"
                onClick={onClearChecklist}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t.workspace.clearChecklist}
              </button>
            </div>
          )}
        </div>

        {/* Right: Non-Sensitive Draft Form */}
        <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-6">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              {t.workspace.draftTabTitle}
            </h3>

            <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-[#1E40AF]"
                aria-hidden="true"
              />
              <span>{t.workspace.draftSecurityBanner}</span>
            </div>

            {sensitiveDetected && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-2.5 rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>{t.workspace.sensitiveWarningDetected}</span>
              </div>
            )}

            <p className="mt-3 text-xs text-slate-600">
              <span className="font-semibold text-slate-800">{t.workspace.draftHintPrefix}</span>{' '}
              {grant.draftHints[lang]}
            </p>

            <div className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="draft-project-title"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  {t.workspace.fields.projectTitle}
                </label>
                <input
                  id="draft-project-title"
                  type="text"
                  value={draft.projectTitle}
                  onChange={(e) =>
                    onUpdateDraft({ ...draft, projectTitle: e.target.value })
                  }
                  placeholder={t.workspace.fields.projectTitlePlaceholder}
                  className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="draft-municipality"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    {t.workspace.fields.municipalityProvince}
                  </label>
                  <input
                    id="draft-municipality"
                    type="text"
                    value={draft.municipalityProvince}
                    onChange={(e) =>
                      onUpdateDraft({ ...draft, municipalityProvince: e.target.value })
                    }
                    placeholder={t.workspace.fields.municipalityProvincePlaceholder}
                    className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="draft-amount"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    {t.workspace.fields.estimatedAmount}
                  </label>
                  <input
                    id="draft-amount"
                    type="text"
                    inputMode="decimal"
                    value={draft.estimatedAmount}
                    onChange={(e) =>
                      onUpdateDraft({ ...draft, estimatedAmount: e.target.value })
                    }
                    placeholder={t.workspace.fields.estimatedAmountPlaceholder}
                    className="tabular-nums h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="draft-target-date"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  {t.workspace.fields.targetDate}
                </label>
                <input
                  id="draft-target-date"
                  type="date"
                  value={draft.targetDate}
                  onChange={(e) =>
                    onUpdateDraft({ ...draft, targetDate: e.target.value })
                  }
                  className="tabular-nums h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="draft-notes"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  {t.workspace.fields.notes}
                </label>
                <textarea
                  id="draft-notes"
                  rows={4}
                  value={draft.notes}
                  onChange={(e) => onUpdateDraft({ ...draft, notes: e.target.value })}
                  placeholder={t.workspace.fields.notesPlaceholder}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {(draft.projectTitle ||
            draft.municipalityProvince ||
            draft.estimatedAmount ||
            draft.targetDate ||
            draft.notes) && (
            <div className="mt-5 flex justify-end border-t border-[#E2E8F0] pt-3">
              <button
                type="button"
                onClick={onClearDraft}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t.workspace.clearDraft}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
