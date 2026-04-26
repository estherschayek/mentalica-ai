"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { Send, Mic, MicOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import { t } from "@/lib/i18n"

// Map locale codes to BCP-47 language tags for SpeechRecognition
const localeToBCP47: Record<string, string> = {
  en: "en-US",
  he: "he-IL",
  de: "de-DE",
  es: "es-ES",
  it: "it-IT",
  fr: "fr-FR",
  ar: "ar-SA",
  ru: "ru-RU",
}

interface ChatInputProps {
  locale: Locale
  onSend: (text: string) => void
}

export function ChatInput({ locale, onSend }: ChatInputProps) {
  const [text, setText] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [isSupported, setIsSupported] = useState(false)
  const [voiceError, setVoiceError] = useState("")
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const baseTextRef = useRef("")
  const currentTextRef = useRef("")

  // Keep text ref in sync for use in speech recognition callbacks
  useEffect(() => {
    currentTextRef.current = text
  }, [text])

  // Check browser support on mount
  useEffect(() => {
    const SpeechRecognitionAPI =
      typeof window !== "undefined"
        ? window.SpeechRecognition || window.webkitSpeechRecognition
        : null
    setIsSupported(!!SpeechRecognitionAPI)
  }, [])

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      recognitionRef.current = null
    }
    setIsListening(false)
  }, [])

  const startListening = useCallback(() => {
    setVoiceError("")
    const SpeechRecognitionAPI =
      window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognitionAPI) {
      setVoiceError("Voice input is not supported in this browser. Use Chrome or Edge.")
      return
    }

    // Stop any existing session
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }

    // Capture whatever text is already in the input as the base
    baseTextRef.current = text ? (text.endsWith(" ") ? text : text + " ") : ""

    const recognition = new SpeechRecognitionAPI()
    recognition.lang = localeToBCP47[locale] || "en-US"
    recognition.interimResults = true
    recognition.continuous = false
    recognition.maxAlternatives = 3

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let finalTranscript = ""
      let interimTranscript = ""
      for (let i = event.resultIndex; i < event.results.length; i++) {
        // Use the top alternative
        const transcript = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          finalTranscript += transcript
        } else {
          interimTranscript += transcript
        }
      }
      setText((baseTextRef.current + finalTranscript + interimTranscript).trimStart())
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        setVoiceError("Microphone permission is blocked. Allow microphone access and try again.")
      } else if (event.error === "no-speech") {
        setVoiceError("No speech detected. Try speaking closer to the microphone.")
      } else if (event.error === "audio-capture") {
        setVoiceError("No microphone detected. Check your audio device and try again.")
      } else if (event.error === "network") {
        setVoiceError("Speech recognition service is unreachable. Check your internet/filter settings and try again.")
      } else if (event.error === "language-not-supported") {
        setVoiceError(`Voice input does not support ${recognition.lang} in this browser.`)
      } else if (event.error === "aborted") {
        setVoiceError("Voice input was interrupted. Try again.")
      } else {
        setVoiceError(`Voice input failed (${event.error}). Please try again.`)
      }
      console.warn("Speech recognition error:", event.error, event.message)
      setIsListening(false)
      recognitionRef.current = null
    }

    recognition.onend = () => {
      // In non-continuous mode, recognition ends after each utterance
      // Auto-restart if still in listening mode to allow multi-sentence input
      if (recognitionRef.current) {
        try {
          const current = currentTextRef.current
          baseTextRef.current = current ? (current.endsWith(" ") ? current : current + " ") : ""
          recognition.start()
        } catch {
          setIsListening(false)
          recognitionRef.current = null
        }
      } else {
        setIsListening(false)
      }
    }

    recognitionRef.current = recognition
    try {
      recognition.start()
      setIsListening(true)
    } catch (error) {
      console.warn("Speech recognition start failed:", error)
      setVoiceError("Voice input could not start. Try again.")
      recognitionRef.current = null
      setIsListening(false)
    }
  }, [locale, text])

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
  }, [isListening, stopListening, startListening])

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    stopListening()
    setVoiceError("")
    onSend(text.trim())
    setText("")
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-2 px-3 py-2 sm:px-5 sm:py-3">
      <div className="flex-1 relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              handleSubmit(e)
            }
          }}
          placeholder={isListening ? t(locale, "listening") : t(locale, "typeMessage")}
          rows={1}
          className="w-full resize-none rounded-xl border border-border bg-card text-card-foreground px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow min-h-[42px] max-h-[120px]"
          style={{ fieldSizing: "content" } as React.CSSProperties}
          aria-label={t(locale, "typeMessage")}
        />
        {voiceError ? (
          <p className="mt-1 text-[11px] text-amber-600 dark:text-amber-400">{voiceError}</p>
        ) : null}
      </div>
      {isSupported && (
        <button
          type="button"
          onClick={toggleListening}
          className={`size-[42px] rounded-xl shrink-0 transition-all flex items-center justify-center border ${
            isListening
              ? "animate-pulse border-emerald-500 bg-emerald-500 text-white"
              : "border-emerald-400 bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
          }`}
          aria-label={isListening ? t(locale, "listening") : t(locale, "voiceInput")}
          title={isListening ? t(locale, "listening") : t(locale, "voiceInput")}
        >
          {isListening ? <Mic className="size-5" /> : <MicOff className="size-5" />}
        </button>
      )}
      <Button
        type="submit"
        size="icon"
        disabled={!text.trim()}
        className="size-[42px] rounded-xl shrink-0 bg-primary text-primary-foreground hover:bg-primary/90"
        aria-label={t(locale, "send")}
      >
        <Send className="size-4" />
      </Button>
    </form>
  )
}
