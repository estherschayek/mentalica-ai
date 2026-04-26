'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { translations, getDirection, type TranslationKey } from '@/lib/i18n'

type LanguageContextType = {
  language: string
  setLanguage: (lang: string) => void
  t: (key: TranslationKey) => string
  dir: 'ltr' | 'rtl'
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState('en')

  const setLanguage = useCallback((lang: string) => {
    setLanguageState(lang)
  }, [])

  const t = useCallback((key: TranslationKey): string => {
    const langTranslations = translations[language as keyof typeof translations] || translations.en
    return langTranslations[key] || translations.en[key]
  }, [language])

  const dir = getDirection(language)

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
