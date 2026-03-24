'use client'

import type { ReactNode } from 'react'
import {
  LanguageProvider as AdminLanguageProvider,
  useLanguage as useAdminLanguage,
  type Language as AdminLanguage,
} from '@/lib/translations'

const profileTranslations = {
  en: {
    profileAdmin: 'Profile Admin',
    searchProfiles: 'Search profiles...',
    addNewTarget: 'Add New Target',
    matrix: 'Matrix',
    name: 'Name',
    score: 'Score',
    save: 'Save',
    cancel: 'Cancel',
    confirm: 'Confirm',
    edit: 'Edit',
    add: 'Add',
    confirmDelete: 'Are you sure you want to delete this item?',
    noTargetsFound: 'No targets found',
    createFirstTarget: 'Create your first target to get started',
    darkMode: 'Dark mode',
    lightMode: 'Light mode',
  },
  he: {
    profileAdmin: 'ניהול פרופילים',
    searchProfiles: 'חיפוש פרופילים...',
    addNewTarget: 'הוסף יעד חדש',
    matrix: 'מטריצה',
    name: 'שם',
    score: 'ציון',
    save: 'שמור',
    cancel: 'ביטול',
    confirm: 'אישור',
    edit: 'ערוך',
    add: 'הוסף',
    confirmDelete: 'האם אתה בטוח שברצונך למחוק פריט זה?',
    noTargetsFound: 'לא נמצאו יעדים',
    createFirstTarget: 'צור את היעד הראשון שלך כדי להתחיל',
    darkMode: 'מצב כהה',
    lightMode: 'מצב בהיר',
  },
} as const

type TranslationKey = keyof typeof profileTranslations.en

type ProfileLanguageContext = {
  language: string
  setLanguage: (lang: string) => void
  t: (key: TranslationKey) => string
  dir: 'ltr' | 'rtl'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  return <AdminLanguageProvider>{children}</AdminLanguageProvider>
}

export function useLanguage(): ProfileLanguageContext {
  const { language, setLanguage: setAdminLanguage, isRTL } = useAdminLanguage()

  const setLanguage = (lang: string) => {
    const normalized: AdminLanguage = lang === 'he' ? 'he' : 'en'
    setAdminLanguage(normalized)
  }

  const t = (key: TranslationKey): string => {
    const table = language === 'he' ? profileTranslations.he : profileTranslations.en
    return table[key] || profileTranslations.en[key] || key
  }

  return {
    language,
    setLanguage,
    t,
    dir: isRTL ? 'rtl' : 'ltr',
  }
}
