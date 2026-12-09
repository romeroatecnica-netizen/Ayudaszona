export type SupportedLang = 'es' | 'en' | 'ar' | 'ary' | 'ro' | 'zh' | 'fr';

export type PageId = 'home' | 'about' | 'privacy' | 'cookies' | 'legal' | 'contact';

export type TerritoryId =
  | 'all'
  | 'madrid'
  | 'cataluna'
  | 'andalucia'
  | 'valencia'
  | 'euskadi'
  | 'galicia'
  | 'cyl'
  | 'otras';

export type ProfileId =
  | 'all'
  | 'autonomos'
  | 'pymes'
  | 'vivienda'
  | 'jovenes'
  | 'familias';

export type DocCategoryId =
  | 'certificado'
  | 'memoria'
  | 'justificantes'
  | 'declaraciones';

export type GrantScope = 'estatal' | 'autonomico' | 'provincial';

export type GrantStatusType = 'periodic' | 'check_portal';

export interface GrantDocumentItem {
  id: string;
  category: DocCategoryId;
  text: Record<SupportedLang, string>;
}

export interface GrantItem {
  id: string;
  scope: GrantScope;
  territories: TerritoryId[];
  provinces?: string[];
  profile: Exclude<ProfileId, 'all'>;
  status: GrantStatusType;
  officialSearchUrl: string;
  officialSourceLabel: string;
  indicativeAmount: Record<SupportedLang, string>;
  indicativeDeadline: Record<SupportedLang, string>;
  title: Record<SupportedLang, string>;
  summary: Record<SupportedLang, string>;
  requirements: Record<SupportedLang, string[]>;
  draftHints: Record<SupportedLang, string>;
  documents: GrantDocumentItem[];
}

export interface GrantDraftData {
  projectTitle: string;
  municipalityProvince: string;
  estimatedAmount: string;
  targetDate: string;
  notes: string;
}

export interface GrantProgressRecord {
  checkedDocIds: string[];
  draft: GrantDraftData;
  updatedAt: string;
}

export interface ActiveFilters {
  territory: TerritoryId;
  province: string;
  profile: ProfileId;
  query: string;
}

export interface PersistedAppState {
  version: 1;
  lang: SupportedLang;
  filters: ActiveFilters;
  selectedGrantId: string;
  recordsByGrant: Record<string, GrantProgressRecord>;
}

export interface SharedStatePayload {
  v: 1;
  l: SupportedLang;
  f: ActiveFilters;
  g: string;
  c: string[];
  d: GrantDraftData;
}
