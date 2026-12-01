import type { DocCategoryId, GrantScope, GrantStatusType, SupportedLang } from '../types/grants';

export interface EditorialSection {
  title: string;
  body: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface AffiliateCategory {
  title: string;
  description: string;
  cta: string;
  searchQuery: string;
}

export interface TranslationBundle {
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    howToName: string;
    howToSteps: { name: string; text: string }[];
  };
  nav: {
    catalog: string;
    checklist: string;
    summary: string;
    guide: string;
    langLabel: string;
  };
  hero: {
    kicker: string;
    h1: string;
    subtitle: string;
    privacyNote: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  svgDiagram: {
    title: string;
    desc: string;
    step1Title: string;
    step1Sub: string;
    step2Title: string;
    step2Sub: string;
    step3Title: string;
    step3Sub: string;
    badgeNote: string;
  };
  filters: {
    sectionTitle: string;
    territoryLabel: string;
    provinceLabel: string;
    allProvinces: string;
    profileLabel: string;
    searchLabel: string;
    searchPlaceholder: string;
    resetFilters: string;
    matchingCountSuffix: string;
    emptyTitle: string;
    emptySubtitle: string;
    scopeLabels: Record<GrantScope, string>;
    statusLabels: Record<GrantStatusType, string>;
    selectGrantBtn: string;
    selectedGrantBtn: string;
    officialSearchBtn: string;
    amountLabel: string;
    deadlineLabel: string;
  };
  workspace: {
    sectionTitle: string;
    checklistTabTitle: string;
    draftTabTitle: string;
    progressLabel: string;
    docsReadyLabel: string;
    clearChecklist: string;
    requirementsTitle: string;
    validityWarning: string;
    docCategories: Record<DocCategoryId, string>;
    draftSecurityBanner: string;
    sensitiveWarningDetected: string;
    fields: {
      projectTitle: string;
      projectTitlePlaceholder: string;
      municipalityProvince: string;
      municipalityProvincePlaceholder: string;
      estimatedAmount: string;
      estimatedAmountPlaceholder: string;
      targetDate: string;
      notes: string;
      notesPlaceholder: string;
    };
    draftHintPrefix: string;
    clearDraft: string;
  };
  summary: {
    sectionTitle: string;
    subtitle: string;
    printBtn: string;
    copySummaryBtn: string;
    copiedFeedback: string;
    whatsappBtn: string;
    copyLinkBtn: string;
    linkCopiedFeedback: string;
    exportJsonBtn: string;
    importJsonBtn: string;
    exportCsvBtn: string;
    importSuccess: string;
    importError: string;
    docHeaderTitle: string;
    generatedLabel: string;
    activeTerritoryLabel: string;
    activeProvinceLabel: string;
    activeProfileLabel: string;
    selectedGrantLabel: string;
    officialSourceLabel: string;
    checklistStatusLabel: string;
    checkedDocsHeading: string;
    pendingDocsHeading: string;
    noneLabel: string;
    draftSectionHeading: string;
    whatsappIntro: string;
  };
  ads: {
    reservedLabel: string;
  };
  affiliation: {
    heading: string;
    subtitle: string;
    disclosure: string;
    items: AffiliateCategory[];
  };
  editorial: {
    heading: string;
    intro: string;
    sections: EditorialSection[];
    faqHeading: string;
    faqs: FaqEntry[];
    disclaimerTitle: string;
    disclaimerBody: string;
  };
  footer: {
    brandNote: string;
    canonicalLabel: string;
  };
}

export type TranslationMap = Record<SupportedLang, TranslationBundle>;
