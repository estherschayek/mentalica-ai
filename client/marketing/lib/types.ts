export type Language = 'en' | 'es' | 'fr' | 'de' | 'ar' | 'he' | 'ru' | 'zh' | 'ja' | 'pt';

export interface LanguageInfo {
  code: Language;
  name: string;
  nativeName: string;
  rtl?: boolean;
}

export const languages: LanguageInfo[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Espanol' },
  { code: 'fr', name: 'French', nativeName: 'Francais' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', rtl: true },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', rtl: true },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Portugues' },
];

export type TranslatedString = Record<Language, string>;

export interface ContentSquare {
  type: 'text' | 'image';
  content: TranslatedString;
  imageUrl?: string;
}

export interface ContentRow {
  id: string;
  leftSquare: ContentSquare;
  rightSquare: ContentSquare;
}

export interface FAQItem {
  id: string;
  question: TranslatedString;
  answer: TranslatedString;
}

export interface SiteContent {
  headline: TranslatedString;
  subheadline: TranslatedString;
  menuItems: {
    home: TranslatedString;
    about: TranslatedString;
    services: TranslatedString;
    faq: TranslatedString;
    contact: TranslatedString;
  };
  contentRows: ContentRow[];
  faqItems: FAQItem[];
  footer: {
    rules: TranslatedString;
    rulesContent: TranslatedString;
    disclaimer: TranslatedString;
  };
}
