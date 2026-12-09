import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Send,
  Settings2,
} from 'lucide-react';
import { useState } from 'react';
import type { LegalContentBundle } from '../i18n/legalTypes';
import type { PageId } from '../types/grants';

interface LegalPagesProps {
  page: Exclude<PageId, 'home'>;
  legal: LegalContentBundle;
  onBackHome: () => void;
  onReopenConsent: () => void;
}

export function LegalPages({
  page,
  legal,
  onBackHome,
  onReopenConsent,
}: LegalPagesProps) {
  const [topic, setTopic] = useState(legal.contact.topics[0]);
  const [name, setName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedContact, setCopiedContact] = useState(false);

  const formattedBody = [
    `${legal.contact.topicField}: ${topic}`,
    name ? `${legal.contact.nameField}: ${name}` : '',
    replyEmail ? `${legal.contact.emailField}: ${replyEmail}` : '',
    '',
    message,
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:contacto@bastelar.com?subject=${encodeURIComponent(
    `[AyudasZona] ${topic}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleCopyContactMessage = async () => {
    try {
      await navigator.clipboard.writeText(
        `Para: contacto@bastelar.com\nAsunto: [AyudasZona] ${topic}\n\n${formattedBody}`
      );
      setCopiedContact(true);
      setTimeout(() => setCopiedContact(false), 2400);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="space-y-6">
      <div>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#1E40AF] transition-colors hover:border-[#1E40AF]/40 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{legal.backToTool}</span>
        </button>
      </div>

      {page === 'about' && (
        <article className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
          <div className="border-b border-[#E2E8F0] pb-4">
            <h1 className="text-balance font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {legal.about.title}
            </h1>
            <p className="mt-2 text-sm text-slate-600">{legal.about.subtitle}</p>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            {legal.about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="border-t border-[#E2E8F0] pt-5">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {legal.about.methodologyHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
              {legal.about.methodologyPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      )}

      {page === 'privacy' && (
        <article className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#E2E8F0] pb-4">
            <h1 className="text-balance font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {legal.privacy.title}
            </h1>
            <p className="mt-1 text-xs text-slate-500">{legal.privacy.updated}</p>
          </div>

          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            {legal.privacy.intro}
          </p>

          <section className="space-y-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {legal.privacy.adsenseHeading}
            </h2>
            {legal.privacy.adsenseParagraphs.map((para, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-slate-700">
                {para}
              </p>
            ))}
            <ul className="space-y-2 pt-1 text-sm">
              <li>
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1E40AF] underline underline-offset-2"
                >
                  <span>{legal.privacy.adSettingsLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.aboutads.info"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1E40AF] underline underline-offset-2"
                >
                  <span>{legal.privacy.aboutAdsLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {legal.privacy.localStorageHeading}
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">
              {legal.privacy.localStorageBody}
            </p>
          </section>

          <section className="space-y-2 border-t border-[#E2E8F0] pt-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {legal.privacy.rightsHeading}
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">
              {legal.privacy.rightsBody}
            </p>
          </section>
        </article>
      )}

      {page === 'cookies' && (
        <article className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
            <div>
              <h1 className="text-balance font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {legal.cookies.title}
              </h1>
              <p className="mt-1 text-xs text-slate-500">{legal.cookies.updated}</p>
            </div>
            <button
              type="button"
              onClick={onReopenConsent}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Settings2 className="h-4 w-4" aria-hidden="true" />
              <span>{legal.cookies.reopenConsentBtn}</span>
            </button>
          </div>

          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            {legal.cookies.intro}
          </p>

          <div className="overflow-x-auto rounded-lg border border-[#E2E8F0]">
            <table className="w-full border-collapse text-start text-xs sm:text-sm">
              <thead className="bg-[#F8FAFC] text-slate-700">
                <tr className="border-b border-[#E2E8F0]">
                  <th className="px-4 py-3 text-start font-semibold">
                    {legal.cookies.tableHeaders.name}
                  </th>
                  <th className="px-4 py-3 text-start font-semibold">
                    {legal.cookies.tableHeaders.provider}
                  </th>
                  <th className="px-4 py-3 text-start font-semibold">
                    {legal.cookies.tableHeaders.purpose}
                  </th>
                  <th className="px-4 py-3 text-start font-semibold">
                    {legal.cookies.tableHeaders.duration}
                  </th>
                  <th className="px-4 py-3 text-start font-semibold">
                    {legal.cookies.tableHeaders.type}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {legal.cookies.rows.map((row) => (
                  <tr key={row.name}>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900">
                      {row.name}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{row.provider}</td>
                    <td className="px-4 py-3 text-slate-600">{row.purpose}</td>
                    <td className="px-4 py-3 text-slate-600">{row.duration}</td>
                    <td className="px-4 py-3 font-medium text-[#1E40AF]">{row.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">{legal.cookies.browserNote}</p>
        </article>
      )}

      {page === 'legal' && (
        <article className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#E2E8F0] pb-4">
            <h1 className="text-balance font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {legal.legal.title}
            </h1>
            <p className="mt-1 text-xs text-slate-500">{legal.legal.updated}</p>
          </div>

          <section className="space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {legal.legal.identityHeading}
            </h2>
            <dl className="divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
              {legal.legal.identityRows.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 gap-1 px-4 py-3 text-sm sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="font-semibold text-slate-700">{item.label}</dt>
                  <dd className="text-slate-800 sm:col-span-2">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-3 border-t border-[#E2E8F0] pt-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {legal.legal.termsHeading}
            </h2>
            {legal.legal.termsParagraphs.map((para, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-slate-700">
                {para}
              </p>
            ))}
          </section>
        </article>
      )}

      {page === 'contact' && (
        <article className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#E2E8F0] pb-4">
            <h1 className="text-balance font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {legal.contact.title}
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {legal.contact.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="font-display text-base font-bold text-slate-900">
                {legal.contact.topicsHeading}
              </h2>
              <ul className="space-y-2 text-sm leading-relaxed text-slate-700">
                {legal.contact.topicsList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E40AF]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <p className="text-xs font-medium text-slate-600">
                  {legal.contact.directEmailLabel}
                </p>
                <a
                  href="mailto:contacto@bastelar.com"
                  className="mt-1 inline-flex items-center gap-2 text-sm font-bold text-[#1E40AF] underline underline-offset-2"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>contacto@bastelar.com</span>
                </a>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = mailtoHref;
              }}
              className="space-y-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 lg:col-span-7"
            >
              <h2 className="font-display text-base font-bold text-slate-900">
                {legal.contact.formHeading}
              </h2>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  {legal.contact.topicField}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                >
                  {legal.contact.topics.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    {legal.contact.nameField}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={legal.contact.namePlaceholder}
                    className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    {legal.contact.emailField}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={replyEmail}
                    onChange={(e) => setReplyEmail(e.target.value)}
                    placeholder={legal.contact.emailPlaceholder}
                    className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  {legal.contact.messageField}
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={legal.contact.messagePlaceholder}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-3 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{legal.contact.sendMailtoBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyContactMessage}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedContact ? (
                    <Check className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copiedContact
                      ? legal.contact.copiedNotice
                      : legal.contact.copyMessageBtn}
                  </span>
                </button>
              </div>

              <p className="text-[11px] leading-relaxed text-slate-500">
                {legal.contact.formNote}
              </p>
            </form>
          </div>
        </article>
      )}
    </section>
  );
}
