"use client"

import { useCallback, useEffect, useState } from "react"
import type { Locale } from "@/lib/i18n"

const utteranceLang: Record<Locale, string> = {
  en: "en-US",
  he: "he-IL",
  de: "de-DE",
  es: "es-ES",
  it: "it-IT",
  fr: "fr-FR",
  ar: "ar-SA",
  ru: "ru-RU",
}

type Options = {
  locale: Locale
}

export function useSpeechSynthesis({ locale }: Options) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [isSupported, setIsSupported] = useState(false)

  useEffect(() => {
    setIsSupported(typeof window !== "undefined" && !!window.speechSynthesis)
  }, [])

  const stop = useCallback(() => {
    if (typeof window === "undefined") return
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }, [])

  const speak = useCallback(
    (text: string) => {
      if (!enabled || !isSupported || !text.trim()) return
      stop()
      const u = new SpeechSynthesisUtterance(text)
      u.lang = utteranceLang[locale] ?? "en-US"
      u.onend = () => setIsSpeaking(false)
      u.onerror = () => setIsSpeaking(false)
      setIsSpeaking(true)
      window.speechSynthesis.speak(u)
    },
    [enabled, isSupported, locale, stop]
  )

  useEffect(() => () => stop(), [stop])

  return {
    speak,
    stop,
    isSpeaking,
    isSupported,
    enabled,
    setEnabled,
  }
}
