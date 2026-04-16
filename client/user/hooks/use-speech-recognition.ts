"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { Locale } from "@/lib/i18n"

const speechLang: Record<Locale, string> = {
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
  onResult: (text: string) => void
  onInterim: (text: string) => void
}

export function useSpeechRecognition({ locale, onResult, onInterim }: Options) {
  const [isListening, setIsListening] = useState(false)
  const [isSupported, setIsSupported] = useState(false)
  const recRef = useRef<SpeechRecognition | null>(null)

  useEffect(() => {
    setIsSupported(
      typeof window !== "undefined" &&
        ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)
    )
  }, [])

  const stop = useCallback(() => {
    try {
      recRef.current?.stop()
    } catch {
      /* ignore */
    }
    recRef.current = null
    setIsListening(false)
  }, [])

  const start = useCallback(() => {
    if (typeof window === "undefined") return
    const win = window as Window & {
      SpeechRecognition?: new () => SpeechRecognition
      webkitSpeechRecognition?: new () => SpeechRecognition
    }
    const SR = win.SpeechRecognition ?? win.webkitSpeechRecognition
    if (!SR) return

    const rec = new SR()
    rec.continuous = false
    rec.interimResults = true
    rec.lang = speechLang[locale] ?? "en-US"

    rec.onresult = (ev: SpeechRecognitionEvent) => {
      let interim = ""
      let final = ""
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i]?.[0]?.transcript ?? ""
        if (ev.results[i]?.isFinal) final += r
        else interim += r
      }
      if (interim) onInterim(interim)
      if (final.trim()) onResult(final.trim())
    }

    rec.onerror = () => stop()

    rec.onend = () => {
      recRef.current = null
      setIsListening(false)
    }

    recRef.current = rec
    try {
      rec.start()
      setIsListening(true)
    } catch {
      stop()
    }
  }, [locale, onInterim, onResult, stop])

  const toggle = useCallback(() => {
    if (isListening) stop()
    else start()
  }, [isListening, start, stop])

  useEffect(() => () => stop(), [stop])

  return { isListening, isSupported, toggle, stop }
}
