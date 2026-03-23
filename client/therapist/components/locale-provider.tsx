"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { type Locale, translations, isRtl, localeNames } from "@/lib/translations";

const STORAGE_KEY = "mentalica_lang";

const validLocales: Locale[] = Object.keys(localeNames) as Locale[];

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof translations)["en"];
  rtl: boolean;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && validLocales.includes(stored as Locale)) {
      setLocaleState(stored as Locale);
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, newLocale);
    }
  };

  const value: LocaleContextValue = {
    locale,
    setLocale,
    t: translations[locale],
    rtl: isRtl(locale),
  };

  return (
    <LocaleContext.Provider value={value}>
      <div dir={value.rtl ? "rtl" : "ltr"} className="min-h-screen bg-background font-sans">
        {children}
      </div>
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within a LocaleProvider");
  return ctx;
}
