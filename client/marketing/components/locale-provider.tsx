"use client";

import { createContext, useContext, useState, useLayoutEffect, type ReactNode } from "react";
import type { Language } from "@/lib/types";
import { languages } from "@/lib/types";

const STORAGE_KEY = "mentalica_lang";

interface LocaleContextValue {
  locale: Language;
  setLocale: (lang: Language) => void;
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Language>("en");

  useLayoutEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (saved && languages.some((l) => l.code === saved)) {
      setLocaleState(saved);
    }
  }, []);

  const setLocale = (lang: Language) => {
    setLocaleState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  return ctx;
}
