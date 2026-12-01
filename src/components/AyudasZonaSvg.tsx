import type { TranslationBundle } from '../i18n/types';

interface AyudasZonaSvgProps {
  t: TranslationBundle;
  isRtl: boolean;
}

export function AyudasZonaSvg({ t, isRtl }: AyudasZonaSvgProps) {
  const s = t.svgDiagram;

  return (
    <figure className="no-print rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-6">
      <figcaption className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span className="font-display font-semibold text-slate-800">{s.title}</span>
        <span>{s.badgeNote}</span>
      </figcaption>

      <div className="w-full overflow-x-auto" dir={isRtl ? 'rtl' : 'ltr'}>
        <svg
          viewBox="0 0 920 144"
          className="h-auto w-full min-w-[620px]"
          role="img"
          aria-labelledby="ayudaszona-svg-title ayudaszona-svg-desc"
        >
          <title id="ayudaszona-svg-title">{s.title}</title>
          <desc id="ayudaszona-svg-desc">{s.desc}</desc>

          <defs>
            <marker
              id="az-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
            </marker>
          </defs>

          {/* Step 1: Zone & Profile */}
          <g transform={isRtl ? 'translate(632, 14)' : 'translate(12, 14)'}>
            <rect
              x="0"
              y="0"
              width="276"
              height="112"
              rx="10"
              fill="#F8FAFC"
              stroke="#E2E8F0"
              strokeWidth="1.5"
            />
            <rect x={isRtl ? 224 : 16} y="18" width="36" height="36" rx="8" fill="#1E40AF" />
            <path
              d="M34 26c-4.4 0-8 3.4-8 7.6 0 5.5 8 13.4 8 13.4s8-7.9 8-13.4c0-4.2-3.6-7.6-8-7.6zm0 10.4a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6z"
              fill="#FFFFFF"
              transform={isRtl ? 'translate(208, 0)' : undefined}
            />
            <text
              x={isRtl ? 212 : 64}
              y="33"
              fill="#0F172A"
              fontSize="14"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              textAnchor={isRtl ? 'end' : 'start'}
            >
              {s.step1Title}
            </text>
            <text
              x={isRtl ? 212 : 64}
              y="53"
              fill="#475569"
              fontSize="12"
              fontFamily="Inter, sans-serif"
              textAnchor={isRtl ? 'end' : 'start'}
            >
              {s.step1Sub}
            </text>
            <line x1="16" y1="74" x2="260" y2="74" stroke="#E2E8F0" strokeWidth="1" />
            <text
              x="16"
              y="95"
              fill="#1E40AF"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
              textAnchor="start"
            >
              CC. AA. · Provincia · Perfil
            </text>
          </g>

          {/* Connector 1 -> 2 */}
          <line
            x1={isRtl ? '624' : '296'}
            y1="70"
            x2={isRtl ? '602' : '318'}
            y2="70"
            stroke="#1E40AF"
            strokeWidth="2"
            markerEnd="url(#az-arrow)"
          />

          {/* Step 2: Checklist & Draft */}
          <g transform="translate(322, 14)">
            <rect
              x="0"
              y="0"
              width="276"
              height="112"
              rx="10"
              fill="#F8FAFC"
              stroke="#E2E8F0"
              strokeWidth="1.5"
            />
            <rect x={isRtl ? 224 : 16} y="18" width="36" height="36" rx="8" fill="#059669" />
            <path
              d="M27 36.5l4.2 4.2 9.8-9.8"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform={isRtl ? 'translate(208, 0)' : undefined}
            />
            <text
              x={isRtl ? 212 : 64}
              y="33"
              fill="#0F172A"
              fontSize="14"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              textAnchor={isRtl ? 'end' : 'start'}
            >
              {s.step2Title}
            </text>
            <text
              x={isRtl ? 212 : 64}
              y="53"
              fill="#475569"
              fontSize="12"
              fontFamily="Inter, sans-serif"
              textAnchor={isRtl ? 'end' : 'start'}
            >
              {s.step2Sub}
            </text>
            <line x1="16" y1="74" x2="260" y2="74" stroke="#E2E8F0" strokeWidth="1" />
            <text
              x="16"
              y="95"
              fill="#059669"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
              textAnchor="start"
            >
              localStorage · 0% – 100%
            </text>
          </g>

          {/* Connector 2 -> 3 */}
          <line
            x1={isRtl ? '314' : '606'}
            y1="70"
            x2={isRtl ? '292' : '628'}
            y2="70"
            stroke="#1E40AF"
            strokeWidth="2"
            markerEnd="url(#az-arrow)"
          />

          {/* Step 3: Printable Summary & WhatsApp */}
          <g transform={isRtl ? 'translate(12, 14)' : 'translate(632, 14)'}>
            <rect
              x="0"
              y="0"
              width="276"
              height="112"
              rx="10"
              fill="#F8FAFC"
              stroke="#E2E8F0"
              strokeWidth="1.5"
            />
            <rect x={isRtl ? 224 : 16} y="18" width="36" height="36" rx="8" fill="#D97706" />
            <path
              d="M26 27h11l5 5v13a1.5 1.5 0 0 1-1.5 1.5h-14.5a1.5 1.5 0 0 1-1.5-1.5v-16.5a1.5 1.5 0 0 1 1.5-1.5zm10 1.5v4.5h4.5"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform={isRtl ? 'translate(208, 0)' : undefined}
            />
            <text
              x={isRtl ? 212 : 64}
              y="33"
              fill="#0F172A"
              fontSize="14"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              textAnchor={isRtl ? 'end' : 'start'}
            >
              {s.step3Title}
            </text>
            <text
              x={isRtl ? 212 : 64}
              y="53"
              fill="#475569"
              fontSize="12"
              fontFamily="Inter, sans-serif"
              textAnchor={isRtl ? 'end' : 'start'}
            >
              {s.step3Sub}
            </text>
            <line x1="16" y1="74" x2="260" y2="74" stroke="#E2E8F0" strokeWidth="1" />
            <text
              x="16"
              y="95"
              fill="#B45309"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
              textAnchor="start"
            >
              @media print · #a=... · wa.me
            </text>
          </g>
        </svg>
      </div>
    </figure>
  );
}
