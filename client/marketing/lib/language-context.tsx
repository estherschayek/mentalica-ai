"use client";

import { createContext, useContext, useState, useLayoutEffect, type ReactNode } from 'react';
import { useLocale } from '@/components/locale-provider';
import { languages, type Language, type SiteContent } from './types';
import { defaultContent } from './content-store';

const ALL_LANGUAGES: Language[] = languages.map((l) => l.code);

function normalizeTranslatedString(
  obj: Record<string, string> | undefined,
  fallback: string
): Record<Language, string> {
  const result = {} as Record<Language, string>;
  for (const lang of ALL_LANGUAGES) {
    result[lang] = obj?.[lang] ?? obj?.en ?? fallback;
  }
  return result;
}

function normalizeContent(partial: Partial<SiteContent>): SiteContent {
  const def = defaultContent;
  return {
    headline: normalizeTranslatedString(partial?.headline as Record<string, string>, def.headline.en),
    subheadline: normalizeTranslatedString(partial?.subheadline as Record<string, string>, def.subheadline.en),
    menuItems: {
      home: normalizeTranslatedString(partial?.menuItems?.home as Record<string, string>, def.menuItems.home.en),
      about: normalizeTranslatedString(partial?.menuItems?.about as Record<string, string>, def.menuItems.about.en),
      services: normalizeTranslatedString(partial?.menuItems?.services as Record<string, string>, def.menuItems.services.en),
      faq: normalizeTranslatedString(partial?.menuItems?.faq as Record<string, string>, def.menuItems.faq.en),
      contact: normalizeTranslatedString(partial?.menuItems?.contact as Record<string, string>, def.menuItems.contact.en),
    },
    contentRows: (partial?.contentRows ?? def.contentRows).map((row, idx) => ({
      ...row,
      id: row.id ?? def.contentRows[idx]?.id ?? `row-${idx + 1}`,
      leftSquare: {
        type: row.leftSquare?.type ?? 'text',
        content: normalizeTranslatedString(row.leftSquare?.content as Record<string, string>, ''),
        imageUrl: row.leftSquare?.imageUrl,
      },
      rightSquare: {
        type: row.rightSquare?.type ?? 'text',
        content: normalizeTranslatedString(row.rightSquare?.content as Record<string, string>, ''),
        imageUrl: row.rightSquare?.imageUrl,
      },
    })),
    faqItems: (partial?.faqItems ?? def.faqItems).map((item, i) => {
      const defItem = def.faqItems[i];
      return {
        ...item,
        id: item.id ?? defItem?.id ?? `faq-${i + 1}`,
        question: normalizeTranslatedString(item.question as Record<string, string>, defItem?.question?.en ?? ''),
        answer: normalizeTranslatedString(item.answer as Record<string, string>, defItem?.answer?.en ?? ''),
      };
    }),
    footer: {
      rules: normalizeTranslatedString(partial?.footer?.rules as Record<string, string>, def.footer.rules.en),
      rulesContent: normalizeTranslatedString(partial?.footer?.rulesContent as Record<string, string>, def.footer.rulesContent.en),
      disclaimer: normalizeTranslatedString(partial?.footer?.disclaimer as Record<string, string>, def.footer.disclaimer.en),
    },
  };
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  content: SiteContent;
  updateContent: (content: SiteContent) => void;
  resetToDefault: () => void;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'mentalica-content';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const localeCtx = useLocale();
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [mounted, setMounted] = useState(false);

  // Use shared LocaleProvider as source of truth for language (synced with main page)
  const language = localeCtx?.locale ?? 'en';
  const setLanguage = localeCtx
    ? (lang: Language) => localeCtx.setLocale(lang)
    : () => {};

  useLayoutEffect(() => {
    setMounted(true);
    // Load saved content from localStorage
    const savedContent = localStorage.getItem(STORAGE_KEY);
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent) as Partial<SiteContent>;
        setContent(normalizeContent(parsed));
      } catch (e) {
        console.error('Failed to parse saved content:', e);
      }
    }
  }, []);

  const updateContent = (newContent: SiteContent) => {
    setContent(newContent);
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newContent));
    }
  };

  const resetToDefault = () => {
    setContent(defaultContent);
    if (mounted) {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const isRTL = languages.find(l => l.code === language)?.rtl ?? false;

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        content,
        updateContent,
        resetToDefault,
        isRTL,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
