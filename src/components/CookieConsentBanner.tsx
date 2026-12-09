import { Check, Settings2, Shield } from 'lucide-react';
import { useState } from 'react';
import type { LegalContentBundle } from '../i18n/legalTypes';
import type { PageId } from '../types/grants';

export interface ConsentPreferences {
  version: 1;
  tcfVersion: '2.2';
  essential: true;
  personalizedAds: boolean;
  updatedAt: string;
}

const CONSENT_STORAGE_KEY = 'ayudaszona_consent_v1';

export function loadConsentPreferences(): ConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (!parsed || parsed.version !== 1 || typeof parsed.personalizedAds !== 'boolean') {
      return null;
    }
    return {
      version: 1,
      tcfVersion: '2.2',
      essential: true,
      personalizedAds: parsed.personalizedAds,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveConsentPreferences(personalizedAds: boolean): ConsentPreferences {
  const prefs: ConsentPreferences = {
    version: 1,
    tcfVersion: '2.2',
    essential: true,
    personalizedAds,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage errors
    }

    // Signal Google Consent Mode v2 state when gtag/dataLayer is present
    const win = window as unknown as {
      dataLayer?: unknown[];
      gtag?: (...args: unknown[]) => void;
    };
    const consentValue = personalizedAds ? 'granted' : 'denied';
    const consentPayload = {
      ad_storage: consentValue,
      ad_user_data: consentValue,
      ad_personalization: consentValue,
      analytics_storage: consentValue,
    };
    try {
      if (typeof win.gtag === 'function') {
        win.gtag('consent', 'update', consentPayload);
      } else {
        win.dataLayer = win.dataLayer || [];
        win.dataLayer.push(['consent', 'update', consentPayload]);
      }
    } catch {
      // ignore
    }
  }

  return prefs;
}

interface CookieConsentBannerProps {
  legal: LegalContentBundle;
  isOpen: boolean;
  initialAdsConsent: boolean;
  onClose: (prefs: ConsentPreferences) => void;
  onNavigatePage: (page: PageId) => void;
}

export function CookieConsentBanner({
  legal,
  isOpen,
  initialAdsConsent,
  onClose,
  onNavigatePage,
}: CookieConsentBannerProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [adsEnabled, setAdsEnabled] = useState(initialAdsConsent);

  if (!isOpen) return null;

  const c = legal.consentBanner;

  const handleAcceptAll = () => {
    const saved = saveConsentPreferences(true);
    onClose(saved);
  };

  const handleReject = () => {
    const saved = saveConsentPreferences(false);
    onClose(saved);
  };

  const handleSaveCustom = () => {
    const saved = saveConsentPreferences(adsEnabled);
    onClose(saved);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E8F0] bg-[#FFFFFF] shadow-lg"
    >
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-1.5">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 shrink-0 text-[#1E40AF]" aria-hidden="true" />
              <h2
                id="cookie-consent-title"
                className="font-display text-sm font-bold text-slate-900"
              >
                {c.title}
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">{c.description}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
              <span>{c.tcfNote}</span>
              <button
                type="button"
                onClick={() => onNavigatePage('privacy')}
                className="font-semibold text-[#1E40AF] underline underline-offset-2 cursor-pointer"
              >
                {c.privacyLink}
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('cookies')}
                className="font-semibold text-[#1E40AF] underline underline-offset-2 cursor-pointer"
              >
                {c.cookiesLink}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowDetails((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{c.configure}</span>
            </button>
            <button
              type="button"
              onClick={handleReject}
              className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {c.rejectNonEssential}
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{c.acceptAll}</span>
            </button>
          </div>
        </div>

        {showDetails && (
          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-4 md:grid-cols-2">
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">{c.essentialLabel}</span>
                <span className="text-[11px] font-semibold text-[#059669]">ON</span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                {c.essentialDesc}
              </p>
            </div>

            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <label className="flex cursor-pointer items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">{c.adsLabel}</span>
                <input
                  type="checkbox"
                  checked={adsEnabled}
                  onChange={(e) => setAdsEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[#1E40AF] cursor-pointer"
                />
              </label>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{c.adsDesc}</p>
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={handleSaveCustom}
                className="rounded-lg bg-[#059669] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {c.savePreferences}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
