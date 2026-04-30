import type { Language } from "@/lib/registration/translations"
import type { Locale } from "@/lib/types"

const PRISMA_LOCALES = new Set<string>(["en", "he", "de", "es", "it", "fr", "ar", "ru"])

/** Maps UI language to Prisma `Locale` enum (falls back to `en`). */
export function toApiLocale(lang: Language): Locale {
  return PRISMA_LOCALES.has(lang) ? (lang as Locale) : "en"
}
