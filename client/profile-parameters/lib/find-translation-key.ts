import { translations, type TranslationKey } from '@/lib/i18n'

/** Maps a free-text name to a translation key when it matches a known translation. */
export function findTranslationKey(value: string): TranslationKey | undefined {
  const normalizedValue = value.toLowerCase().trim()
  for (const langCode of Object.keys(translations)) {
    const langTranslations = translations[langCode as keyof typeof translations]
    for (const [key, translatedValue] of Object.entries(langTranslations)) {
      if (
        typeof translatedValue === 'string' &&
        translatedValue.toLowerCase().trim() === normalizedValue
      ) {
        return key as TranslationKey
      }
    }
  }
  return undefined
}
