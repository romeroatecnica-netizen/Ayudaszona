import { getCanonicalUrl } from '../constants/seo';
import type {
  ActiveFilters,
  GrantDraftData,
  SharedStatePayload,
  SupportedLang,
} from '../types/grants';
import { isSupportedLang } from './seo';
import { DEFAULT_FILTERS, EMPTY_DRAFT } from './storage';

function encodeBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64Url(encoded: string): string {
  const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padLength = (4 - (base64.length % 4)) % 4;
  const padded = base64 + '='.repeat(padLength);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function buildShareHash(params: {
  lang: SupportedLang;
  filters: ActiveFilters;
  selectedGrantId: string;
  checkedDocIds: string[];
  draft: GrantDraftData;
}): string {
  const payload: SharedStatePayload = {
    v: 1,
    l: params.lang,
    f: params.filters,
    g: params.selectedGrantId,
    c: params.checkedDocIds,
    d: params.draft,
  };
  return `#a=${encodeBase64Url(JSON.stringify(payload))}`;
}

export function buildCanonicalShareUrl(params: {
  lang: SupportedLang;
  filters: ActiveFilters;
  selectedGrantId: string;
  checkedDocIds: string[];
  draft: GrantDraftData;
}): string {
  const base = getCanonicalUrl(params.lang);
  const hash = buildShareHash(params);
  return `${base}${hash}`;
}

export function parseShareHashFromWindow(): SharedStatePayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#a=')) return null;
    const rawEncoded = hash.slice(3);
    if (!rawEncoded) return null;
    const json = decodeBase64Url(rawEncoded);
    const parsed = JSON.parse(json) as Partial<SharedStatePayload>;
    if (!parsed || parsed.v !== 1) return null;

    const lang: SupportedLang = isSupportedLang(parsed.l) ? parsed.l : 'es';
    const filters: ActiveFilters = {
      territory: parsed.f?.territory || DEFAULT_FILTERS.territory,
      province: typeof parsed.f?.province === 'string' ? parsed.f.province : '',
      profile: parsed.f?.profile || DEFAULT_FILTERS.profile,
      query: typeof parsed.f?.query === 'string' ? parsed.f.query : '',
    };
    const draft: GrantDraftData = {
      projectTitle: typeof parsed.d?.projectTitle === 'string' ? parsed.d.projectTitle : EMPTY_DRAFT.projectTitle,
      municipalityProvince:
        typeof parsed.d?.municipalityProvince === 'string'
          ? parsed.d.municipalityProvince
          : EMPTY_DRAFT.municipalityProvince,
      estimatedAmount:
        typeof parsed.d?.estimatedAmount === 'string'
          ? parsed.d.estimatedAmount
          : EMPTY_DRAFT.estimatedAmount,
      targetDate: typeof parsed.d?.targetDate === 'string' ? parsed.d.targetDate : EMPTY_DRAFT.targetDate,
      notes: typeof parsed.d?.notes === 'string' ? parsed.d.notes : EMPTY_DRAFT.notes,
    };

    return {
      v: 1,
      l: lang,
      f: filters,
      g: typeof parsed.g === 'string' ? parsed.g : '',
      c: Array.isArray(parsed.c) ? parsed.c.filter((x): x is string => typeof x === 'string') : [],
      d: draft,
    };
  } catch {
    return null;
  }
}
