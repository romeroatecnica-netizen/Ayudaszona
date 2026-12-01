import type { TranslationBundle } from '../i18n/types';
import type {
  ActiveFilters,
  GrantDraftData,
  GrantItem,
  PersistedAppState,
  SupportedLang,
} from '../types/grants';

export interface SummaryTextContext {
  lang: SupportedLang;
  bundle: TranslationBundle;
  grant: GrantItem;
  filters: ActiveFilters;
  territoryLabel: string;
  provinceLabel: string;
  profileLabel: string;
  checkedDocIds: string[];
  draft: GrantDraftData;
}

export function buildPlainTextSummary(ctx: SummaryTextContext): string {
  const { bundle, grant, lang, checkedDocIds, draft } = ctx;
  const totalDocs = grant.documents.length;
  const checkedDocs = grant.documents.filter((d) => checkedDocIds.includes(d.id));
  const pendingDocs = grant.documents.filter((d) => !checkedDocIds.includes(d.id));
  const pct = totalDocs > 0 ? Math.round((checkedDocs.length / totalDocs) * 100) : 0;

  const lines: string[] = [
    bundle.summary.docHeaderTitle,
    '====================================================',
    `${bundle.summary.activeTerritoryLabel}: ${ctx.territoryLabel}`,
    `${bundle.summary.activeProvinceLabel}: ${ctx.provinceLabel}`,
    `${bundle.summary.activeProfileLabel}: ${ctx.profileLabel}`,
    `${bundle.summary.selectedGrantLabel}: ${grant.title[lang]}`,
    `${bundle.filters.amountLabel}: ${grant.indicativeAmount[lang]}`,
    `${bundle.filters.deadlineLabel}: ${grant.indicativeDeadline[lang]}`,
    `${bundle.summary.officialSourceLabel}: ${grant.officialSourceLabel} (${grant.officialSearchUrl})`,
    `${bundle.summary.checklistStatusLabel}: ${checkedDocs.length}/${totalDocs} (${pct}%)`,
    '',
    `-- ${bundle.summary.checkedDocsHeading} --`,
    ...(checkedDocs.length > 0
      ? checkedDocs.map((d) => `[x] ${d.text[lang]}`)
      : [`- ${bundle.summary.noneLabel}`]),
    '',
    `-- ${bundle.summary.pendingDocsHeading} --`,
    ...(pendingDocs.length > 0
      ? pendingDocs.map((d) => `[ ] ${d.text[lang]}`)
      : [`- ${bundle.summary.noneLabel}`]),
    '',
    `-- ${bundle.summary.draftSectionHeading} --`,
    `${bundle.workspace.fields.projectTitle}: ${draft.projectTitle || '-'}`,
    `${bundle.workspace.fields.municipalityProvince}: ${draft.municipalityProvince || '-'}`,
    `${bundle.workspace.fields.estimatedAmount}: ${draft.estimatedAmount || '-'}`,
    `${bundle.workspace.fields.targetDate}: ${draft.targetDate || '-'}`,
    `${bundle.workspace.fields.notes}: ${draft.notes || '-'}`,
    '',
    bundle.editorial.disclaimerBody,
  ];

  return lines.join('\n');
}

export function downloadFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

function escapeCsvCell(value: string): string {
  const normalized = value.replace(/\r?\n/g, ' ');
  if (normalized.includes(',') || normalized.includes('"') || normalized.includes(';')) {
    return `"${normalized.replace(/"/g, '""')}"`;
  }
  return normalized;
}

export function buildCsvSummary(ctx: SummaryTextContext): string {
  const { bundle, grant, lang, checkedDocIds, draft } = ctx;
  const rows: string[][] = [
    ['Section', 'Field / Category', 'Status / Value'],
    ['Filter', bundle.summary.activeTerritoryLabel, ctx.territoryLabel],
    ['Filter', bundle.summary.activeProvinceLabel, ctx.provinceLabel],
    ['Filter', bundle.summary.activeProfileLabel, ctx.profileLabel],
    ['Grant', bundle.summary.selectedGrantLabel, grant.title[lang]],
    ['Grant', bundle.filters.amountLabel, grant.indicativeAmount[lang]],
    ['Grant', bundle.filters.deadlineLabel, grant.indicativeDeadline[lang]],
    ['Grant', bundle.summary.officialSourceLabel, grant.officialSearchUrl],
    ['Draft', bundle.workspace.fields.projectTitle, draft.projectTitle || ''],
    ['Draft', bundle.workspace.fields.municipalityProvince, draft.municipalityProvince || ''],
    ['Draft', bundle.workspace.fields.estimatedAmount, draft.estimatedAmount || ''],
    ['Draft', bundle.workspace.fields.targetDate, draft.targetDate || ''],
    ['Draft', bundle.workspace.fields.notes, draft.notes || ''],
  ];

  for (const doc of grant.documents) {
    const isChecked = checkedDocIds.includes(doc.id);
    rows.push([
      'Checklist',
      bundle.workspace.docCategories[doc.category],
      `${isChecked ? '[READY]' : '[PENDING]'} ${doc.text[lang]}`,
    ]);
  }

  const csvBody = rows.map((row) => row.map(escapeCsvCell).join(',')).join('\r\n');
  // UTF-8 BOM for proper Excel rendering across Spanish, Arabic, Romanian, Chinese
  return `\uFEFF${csvBody}`;
}

export function parseImportedJsonState(rawText: string): PersistedAppState | null {
  try {
    const parsed = JSON.parse(rawText) as Partial<PersistedAppState>;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
      return null;
    }
    if (!parsed.filters || typeof parsed.selectedGrantId !== 'string' || !parsed.recordsByGrant) {
      return null;
    }
    return parsed as PersistedAppState;
  } catch {
    return null;
  }
}
