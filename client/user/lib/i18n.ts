import type { Locale } from "./types"

export type { Locale } from "./types"

const RTL = new Set<Locale>(["he", "ar"])

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return RTL.has(locale) ? "rtl" : "ltr"
}

type ChatbotStringKey =
  | "welcomeMessage"
  | "supportMessage"
  | "copingMessage"
  | "validationMessage"
  | "encourageMessage"

const DEFAULT_EN: Record<ChatbotStringKey, string> = {
  welcomeMessage:
    "Welcome to Mentalica. I'm here to support you on your journey.",
  supportMessage: "I'm here to listen and support you.",
  copingMessage: "Let's explore coping strategies together.",
  validationMessage: "Your feelings are valid.",
  encourageMessage: "You're taking a positive step.",
}

const HE: Record<ChatbotStringKey, string> = {
  welcomeMessage: "ברוכים הבאים ל־Mentalica. אני כאן לתמוך במסע שלך.",
  supportMessage: "אני כאן להקשיב ולתמוך בך.",
  copingMessage: "בואו נבחן יחד אסטרטגיות התמודדות.",
  validationMessage: "הרגשות שלך לגיטימיים.",
  encourageMessage: "אתה נוקט צעד חיובי.",
}

const ALL: Record<Locale, Record<ChatbotStringKey, string>> = {
  en: DEFAULT_EN,
  he: HE,
  de: DEFAULT_EN,
  es: DEFAULT_EN,
  it: DEFAULT_EN,
  fr: DEFAULT_EN,
  ar: DEFAULT_EN,
  ru: DEFAULT_EN,
}

export function t(locale: Locale, key: ChatbotStringKey): string {
  return ALL[locale]?.[key] ?? ALL.en[key]
}
