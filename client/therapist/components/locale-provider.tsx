"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { type Locale, translations, isRtl } from "@/lib/translations";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof translations)["en"];
  rtl: boolean;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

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
