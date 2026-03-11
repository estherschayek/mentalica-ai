"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { languages, type Language, type SiteContent } from './types';
import { defaultContent } from './content-store';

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
const LANGUAGE_KEY = 'mentalica-language';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load saved content from localStorage
    const savedContent = localStorage.getItem(STORAGE_KEY);
    if (savedContent) {
      try {
        setContent(JSON.parse(savedContent));
      } catch (e) {
        console.error('Failed to parse saved content:', e);
      }
    }

    // Load saved language preference
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY) as Language | null;
    if (savedLanguage && languages.some(l => l.code === savedLanguage)) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (mounted) {
      localStorage.setItem(LANGUAGE_KEY, lang);
    }
  };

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
