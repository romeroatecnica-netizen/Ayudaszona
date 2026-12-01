import { BookOpen, CalendarClock, CreditCard, ExternalLink, FolderKanban } from 'lucide-react';
import type { TranslationBundle } from '../i18n/types';

interface AffiliationBlockProps {
  t: TranslationBundle;
}

const ITEM_ICONS = [FolderKanban, CreditCard, BookOpen, CalendarClock];

export function AffiliationBlock({ t }: AffiliationBlockProps) {
  return (
    <section className="no-print rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            {t.affiliation.heading}
          </h2>
          <p className="mt-1 text-xs text-slate-600">{t.affiliation.subtitle}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.affiliation.items.map((item, idx) => {
          const Icon = ITEM_ICONS[idx % ITEM_ICONS.length];
          const url = `https://www.amazon.es/s?k=${encodeURIComponent(item.searchQuery)}&tag=bastelar-21`;

          return (
            <div
              key={item.searchQuery}
              className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4"
            >
              <div>
                <Icon className="h-5 w-5 text-[#1E40AF]" aria-hidden="true" />
                <h3 className="mt-2.5 font-display text-sm font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
              <a
                href={url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-2 whitespace-nowrap"
              >
                <span>{item.cta}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-[11px] text-slate-500">{t.affiliation.disclosure}</p>
    </section>
  );
}
