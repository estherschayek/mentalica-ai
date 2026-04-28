"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type Language = "en" | "he"

interface Translations {
  [key: string]: {
    en: string
    he: string
  }
}

export const translations: Translations = {
  adminPrompts: { en: "Admin Prompts", he: "ניהול פרומפטים" },
  groups: { en: "Groups", he: "קבוצות" },
  prompts: { en: "Prompts", he: "פרומפטים" },
  content: { en: "Content", he: "תוכן" },
  update: { en: "Update", he: "עדכון" },
  cancel: { en: "Cancel", he: "ביטול" },
  add: { en: "Add", he: "הוסף" },
  addGroup: { en: "Add Group", he: "הוסף קבוצה" },
  addPrompt: { en: "Add Prompt", he: "הוסף פרומפט" },
  groupName: { en: "Group Name", he: "שם קבוצה" },
  promptName: { en: "Prompt Name", he: "שם פרומפט" },
  promptContent: { en: "Prompt Content", he: "תוכן הפרומפט" },
  edit: { en: "Edit", he: "עריכה" },
  delete: { en: "Delete", he: "מחיקה" },
  number: { en: "Number", he: "מספר" },
  name: { en: "Name", he: "שם" },
  cancelled: { en: "Cancelled", he: "בוטל" },
  noContent: { en: "No content", he: "אין תוכן" },
  enterGroupName: { en: "Enter group name", he: "הכנס שם קבוצה" },
  enterPromptName: { en: "Enter prompt name", he: "הכנס שם פרומפט" },
  enterPromptContent: { en: "Enter prompt content", he: "הכנס תוכן פרומפט" },
  language: { en: "Language", he: "שפה" },
  english: { en: "English", he: "אנגלית" },
  hebrew: { en: "Hebrew", he: "עברית" },
  confirmCancel: { en: "Confirm Cancel", he: "אישור ביטול" },
  confirmCancelMessage: { en: "Are you sure you want to cancel this item?", he: "האם אתה בטוח שברצונך לבטל פריט זה?" },
  confirmReactivate: { en: "Confirm Reactivate", he: "אישור הפעלה מחדש" },
  confirmReactivateMessage: { en: "Are you sure you want to reactivate this item?", he: "האם אתה בטוח שברצונך להפעיל מחדש פריט זה?" },
  yes: { en: "Yes", he: "כן" },
  no: { en: "No", he: "לא" },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = (key: string): string => {
    return translations[key]?.[language] || key
  }

  const isRTL = language === "he"

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
