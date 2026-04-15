export type Language = {
  code: string
  name: string
  nativeName: string
  dir: 'ltr' | 'rtl'
}

export const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', dir: 'rtl' },
]

export const translations = {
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

export type TranslationKey = keyof typeof translations.en

export function getDirection(lang: string): 'ltr' | 'rtl' {
  const language = languages.find((l) => l.code === lang)
  return language?.dir || 'ltr'
}
