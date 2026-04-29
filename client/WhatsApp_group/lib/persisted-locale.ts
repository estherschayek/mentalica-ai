import type { Locale } from "./i18n"

const STORAGE_KEY = "mentalica-whatsapp-group-locale"

const VALID_LOCALES: readonly Locale[] = ["en", "he", "de", "es", "it", "fr", "ar", "ru"]

function isLocale(value: string): value is Locale {
  return (VALID_LOCALES as readonly string[]).includes(value)
}

export function getPersistedLocale(): Locale | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw && isLocale(raw)) return raw
  } catch {
    /* private mode / blocked storage */
  }
  return null
}

export function setPersistedLocale(locale: Locale): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    /* ignore */
  }
}
