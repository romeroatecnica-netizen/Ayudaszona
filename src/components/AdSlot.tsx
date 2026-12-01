import { useEffect } from 'react';
import type { TranslationBundle } from '../i18n/types';

interface AdSlotProps {
  slotId: string;
  minHeightClass?: string;
  t: TranslationBundle;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({ slotId, minHeightClass = 'min-h-[112px]', t }: AdSlotProps) {
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && Array.isArray(window.adsbygoogle)) {
        window.adsbygoogle.push({});
      }
    } catch {
      // AdSense script blocked or not yet active in preview
    }
  }, [slotId]);

  return (
    <aside
      aria-label={t.ads.reservedLabel}
      className={`no-print flex w-full flex-col items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 text-center ${minHeightClass}`}
    >
      <span className="mb-1 text-[11px] font-medium text-slate-400">
        {t.ads.reservedLabel}
      </span>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: 'block', minHeight: '90px' }}
        data-ad-client="ca-pub-4319665628083464"
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
