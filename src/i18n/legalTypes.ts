import type { SupportedLang } from '../types/grants';

export interface CookieRow {
  name: string;
  provider: string;
  purpose: string;
  duration: string;
  type: string;
}

export interface LegalContentBundle {
  backToTool: string;
  footerLinks: {
    about: string;
    legal: string;
    privacy: string;
    cookies: string;
    contact: string;
    cookieSettings: string;
  };
  consentBanner: {
    title: string;
    description: string;
    tcfNote: string;
    acceptAll: string;
    rejectNonEssential: string;
    configure: string;
    savePreferences: string;
    essentialLabel: string;
    essentialDesc: string;
    adsLabel: string;
    adsDesc: string;
    privacyLink: string;
    cookiesLink: string;
  };
  about: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    methodologyHeading: string;
    methodologyPoints: string[];
  };
  privacy: {
    title: string;
    updated: string;
    intro: string;
    adsenseHeading: string;
    adsenseParagraphs: string[];
    adSettingsLabel: string;
    aboutAdsLabel: string;
    localStorageHeading: string;
    localStorageBody: string;
    rightsHeading: string;
    rightsBody: string;
  };
  cookies: {
    title: string;
    updated: string;
    intro: string;
    reopenConsentBtn: string;
    tableHeaders: {
      name: string;
      provider: string;
      purpose: string;
      duration: string;
      type: string;
    };
    rows: CookieRow[];
    browserNote: string;
  };
  legal: {
    title: string;
    updated: string;
    identityHeading: string;
    identityRows: { label: string; value: string }[];
    termsHeading: string;
    termsParagraphs: string[];
  };
  contact: {
    title: string;
    subtitle: string;
    topicsHeading: string;
    topicsList: string[];
    directEmailLabel: string;
    formHeading: string;
    topicField: string;
    topics: string[];
    nameField: string;
    namePlaceholder: string;
    emailField: string;
    emailPlaceholder: string;
    messageField: string;
    messagePlaceholder: string;
    sendMailtoBtn: string;
    copyMessageBtn: string;
    copiedNotice: string;
    formNote: string;
  };
}

export type LegalTranslationMap = Record<SupportedLang, LegalContentBundle>;
