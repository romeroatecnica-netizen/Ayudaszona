import type {
  ActiveFilters,
  GrantDraftData,
  GrantProgressRecord,
  PersistedAppState,
  SupportedLang,
} from '../types/grants';

const STORAGE_KEY = 'ayudaszona_state_v1';

export const EMPTY_DRAFT: GrantDraftData = {
  projectTitle: '',
  municipalityProvince: '',
  estimatedAmount: '',
  targetDate: '',
  notes: '',
};

export const DEFAULT_FILTERS: ActiveFilters = {
  territory: 'all',
  province: '',
  profile: 'all',
  query: '',
};

export function createDefaultState(defaultLang: SupportedLang, defaultGrantId: string): PersistedAppState {
  return {
    version: 1,
    lang: defaultLang,
    filters: { ...DEFAULT_FILTERS },
    selectedGrantId: defaultGrantId,
    recordsByGrant: {},
  };
}

export function loadPersistedState(): Partial<PersistedAppState> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedAppState>;
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function savePersistedState(state: PersistedAppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota or privacy-mode storage errors
  }
}

export function getGrantRecord(
  recordsByGrant: Record<string, GrantProgressRecord>,
  grantId: string
): GrantProgressRecord {
  const existing = recordsByGrant[grantId];
  if (!existing) {
    return {
      checkedDocIds: [],
      draft: { ...EMPTY_DRAFT },
      updatedAt: new Date().toISOString(),
    };
  }
  return {
    checkedDocIds: Array.isArray(existing.checkedDocIds) ? existing.checkedDocIds : [],
    draft: {
      projectTitle: existing.draft?.projectTitle || '',
      municipalityProvince: existing.draft?.municipalityProvince || '',
      estimatedAmount: existing.draft?.estimatedAmount || '',
      targetDate: existing.draft?.targetDate || '',
      notes: existing.draft?.notes || '',
    },
    updatedAt: existing.updatedAt || new Date().toISOString(),
  };
}

/**
 * Checks whether user text accidentally resembles a Spanish DNI/NIE or IBAN
 * so the UI can remind them not to enter sensitive identifiers.
 */
export function hasSensitivePattern(draft: GrantDraftData): boolean {
  const combined = `${draft.projectTitle} ${draft.municipalityProvince} ${draft.notes}`;
  const dniNieRegex = /\b[XYZ]?\d{7,8}[-\s]?[A-HJ-NP-TV-Z]\b/i;
  const ibanRegex = /\b[A-Z]{2}\d{2}[\s-]?(?:[A-Z0-9]{4}[\s-]?){2,6}[A-Z0-9]{1,4}\b/i;
  return dniNieRegex.test(combined) || ibanRegex.test(combined);
}
