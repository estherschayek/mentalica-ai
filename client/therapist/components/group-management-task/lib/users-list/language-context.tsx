"use client";

import React, { createContext, useContext, useCallback, useMemo } from "react";
import { useLocale } from "@/components/locale-provider";
import { type Language, translations, rtlLanguages } from "./translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { locale, setLocale, rtl } = useLocale();

  // Map global app locale to users-list language (currently en/he)
  const language: Language = locale === "he" ? "he" : "en";

  const setLanguage = useCallback(
    (lang: Language) => {
      // Keep global locale in sync with users-list selection
      setLocale(lang === "he" ? "he" : "en");
    },
    [setLocale]
  );

  const t = useCallback(
    (key: string): string => {
      return translations[language][key] || translations.en[key] || key;
    },
    [language]
  );

  const isRTL = useMemo(() => rtlLanguages.includes(language) || rtl, [language, rtl]);
  const dir = useMemo(() => (isRTL ? "rtl" : "ltr"), [isRTL]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t,
      isRTL,
      dir,
    }),
    [language, setLanguage, t, isRTL, dir]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

