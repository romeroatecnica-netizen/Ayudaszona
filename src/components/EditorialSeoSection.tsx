import { ChevronDown, Info } from 'lucide-react';
import type { TranslationBundle } from '../i18n/types';

interface EditorialSeoSectionProps {
  t: TranslationBundle;
}

export function EditorialSeoSection({ t }: EditorialSeoSectionProps) {
  return (
    <section id="guia" className="no-print space-y-8">
      {/* Editorial Guide (directly in initial DOM with H2/H3 structure) */}
      <article className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8">
        <h2 className="text-balance font-display text-xl font-bold text-slate-900 sm:text-2xl">
          {t.editorial.heading}
        </h2>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {t.editorial.intro}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E2E8F0] pt-6 md:grid-cols-2">
          {t.editorial.sections.map((sec, idx) => (
            <div key={idx} className="space-y-2">
              <h3 className="font-display text-base font-bold text-slate-900">
                {sec.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">{sec.body}</p>
            </div>
          ))}
        </div>
      </article>

      {/* Interactive FAQ using native <details> so all answers exist in initial DOM */}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8">
        <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
          {t.editorial.faqHeading}
        </h2>

        <div className="mt-4 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
          {t.editorial.faqs.map((faq, idx) => (
            <details key={idx} open={idx === 0} className="group">
              <summary className="flex w-full list-none items-center justify-between gap-4 py-4 text-start transition-colors hover:text-[#1E40AF] cursor-pointer [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-sm font-semibold text-slate-900 sm:text-base">
                  {faq.question}
                </h3>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[#1E40AF]"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-4 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>

      {/* Transparent Client-Side Disclaimer */}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1E40AF]" aria-hidden="true" />
          <div>
            <h2 className="font-display text-sm font-bold text-slate-900">
              {t.editorial.disclaimerTitle}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {t.editorial.disclaimerBody}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
