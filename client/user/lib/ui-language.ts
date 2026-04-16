import type { Locale } from "@/lib/chatbot/i18n"
import { languages, type Language } from "@/lib/registration/translations"

export const UI_LANGUAGE_STORAGE_KEY = "mentalica_ui_language"

const LANGUAGE_CODES = new Set(languages.map((l) => l.code))

const CHATBOT_LOCALES = new Set<string>(["en", "he", "de", "es", "it", "fr", "ar", "ru"])

export function isUiLanguage(code: string): code is Language {
  return LANGUAGE_CODES.has(code as Language)
}

/** Site-wide UI language: default English, or last choice from localStorage. */
export function readStoredUiLanguage(): Language {
  if (typeof window === "undefined") return "en"
  const raw = localStorage.getItem(UI_LANGUAGE_STORAGE_KEY)
  if (raw && isUiLanguage(raw)) return raw
  return "en"
}

export function writeStoredUiLanguage(lang: Language): void {
  localStorage.setItem(UI_LANGUAGE_STORAGE_KEY, lang)
}

/** Chatbot only ships strings for a subset of locales; map the rest to English. */
export function toChatbotLocale(lang: Language): Locale {
  if (CHATBOT_LOCALES.has(lang)) return lang as Locale
  return "en"
}
