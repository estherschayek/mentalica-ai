export type Language =
  | 'en'
  | 'he'
  | 'de'
  | 'es'
  | 'it'
  | 'fr'
  | 'ar'
  | 'ru'
  | 'pt'
  | 'zh'
  | 'ja'
  | 'ko'
  | 'nl'
  | 'pl'
  | 'tr'
  | 'el'
  | 'ro'
  | 'hu'
  | 'sv';

export interface LanguageInfo {
  code: Language;
  name: string;
  nativeName: string;
  rtl?: boolean;
}

export const languages: LanguageInfo[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', rtl: true },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', rtl: true },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'ko', name: 'Korean', nativeName: '한국어' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română' },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska' },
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
