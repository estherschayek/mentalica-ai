"use client";

import { useState, useRef, useEffect } from "react";
import { type Locale, localeNames } from "@/lib/translations";
import { Globe, Menu, X, Check } from "lucide-react";

interface LanguageSelectorProps {
  currentLocale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function LanguageSelector({
  currentLocale,
  onLocaleChange,
}: LanguageSelectorProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const locales = Object.entries(localeNames) as [Locale, string][];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-lg bg-primary-foreground/15 px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/25"
        aria-label="Select language"
        aria-expanded={open}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        <Globe className="h-4 w-4" />
        <span>{localeNames[currentLocale]}</span>
      </button>

      {open && (
        <div className="absolute top-full mt-2 end-0 z-50 min-w-48 rounded-xl border border-border bg-card p-1.5 shadow-lg">
          {locales.map(([code, name]) => (
            <button
              key={code}
              onClick={() => {
                onLocaleChange(code);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                currentLocale === code
                  ? "bg-primary text-primary-foreground"
                  : "text-card-foreground hover:bg-secondary"
              }`}
            >
              <span className="flex-1 text-start">{name}</span>
              {currentLocale === code && <Check className="h-4 w-4 shrink-0" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
