"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Mic, MicOff, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Map locale codes to speech recognition language codes
const localeToSpeechLang: Record<string, string> = {
  en: "en-US",
  he: "he-IL",
  de: "de-DE",
  es: "es-ES",
  it: "it-IT",
  fr: "fr-FR",
  ar: "ar-SA",
  ru: "ru-RU",
  pt: "pt-BR",
  zh: "zh-CN",
  ja: "ja-JP",
  ko: "ko-KR",
  nl: "nl-NL",
  pl: "pl-PL",
  tr: "tr-TR",
  el: "el-GR",
  ro: "ro-RO",
  hu: "hu-HU",
  sv: "sv-SE",
}

interface SpeechInputProps {
  onTranscript: (text: string) => void
  currentValue: string
  locale?: string
  translations: {
    startRecording: string
    stopRecording: string
    send: string
    cancel: string
    listening: string
    speechNotSupported: string
  }
  className?: string
}

export function SpeechInput({
  onTranscript,
  currentValue,
  locale = "en",
  translations: t,
  className,
}: SpeechInputProps) {
  const [isListening, setIsListening] = useState(false)
  const [isSupported, setIsSupported] = useState(true)
  const [hasNewTranscript, setHasNewTranscript] = useState(false)
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const originalValueRef = useRef<string>("")

  useEffect(() => {
    if (typeof window === "undefined") return

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setIsSupported(false)
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = localeToSpeechLang[locale] || "en-US"

    recognition.onresult = (event) => {
      let fullTranscript = ""

      for (let i = 0; i < event.results.length; i++) {
        fullTranscript += event.results[i][0].transcript
      }

      // Update the text field directly with original value + new transcript
      const newValue = originalValueRef.current
        ? `${originalValueRef.current} ${fullTranscript}`
        : fullTranscript
      
      onTranscript(newValue)
      setHasNewTranscript(fullTranscript.trim().length > 0)
    }

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error)
      setIsListening(false)
      setHasNewTranscript(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognitionRef.current = recognition
  }, [onTranscript, locale])

  const startListening = useCallback(() => {
    if (!recognitionRef.current) return

    // Store the current value before starting
    originalValueRef.current = currentValue
    setHasNewTranscript(false)
    setIsListening(true)

    try {
      recognitionRef.current.start()
    } catch (error) {
      console.error("Error starting speech recognition:", error)
    }
  }, [currentValue])

  const stopListening = useCallback(() => {
    if (!recognitionRef.current) return

    try {
      recognitionRef.current.stop()
    } catch (error) {
      console.error("Error stopping speech recognition:", error)
    }
    setIsListening(false)
  }, [])

  const handleConfirm = useCallback(() => {
    // Text is already in the field, just close the controls
    setHasNewTranscript(false)
    setIsListening(false)
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch (error) {
        // Ignore
      }
    }
  }, [])

  const handleCancel = useCallback(() => {
    // Restore original value
    onTranscript(originalValueRef.current)
    setHasNewTranscript(false)
    setIsListening(false)
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch (error) {
        // Ignore
      }
    }
  }, [onTranscript])

  if (!isSupported) {
    return null
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {/* Microphone Button */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={isListening ? stopListening : startListening}
        className={cn(
          "h-7 w-7 shrink-0 rounded-full transition-all",
          isListening
            ? "bg-status-stable text-white hover:bg-status-stable/90 animate-pulse"
            : "text-status-stable hover:bg-status-stable/10"
        )}
        title={isListening ? t.stopRecording : t.startRecording}
      >
        {isListening ? (
          <MicOff className="h-4 w-4" />
        ) : (
          <Mic className="h-4 w-4" />
        )}
      </Button>

      {/* Listening indicator */}
      {isListening && (
        <span className="flex items-center gap-1 text-xs text-status-stable">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-stable opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-status-stable"></span>
          </span>
        </span>
      )}

      {/* Confirm & Cancel buttons - show when there's new transcript */}
      {hasNewTranscript && (
        <>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleConfirm}
            className="h-7 w-7 text-status-stable hover:bg-status-stable/10"
            title={t.send}
          >
            <Check className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleCancel}
            className="h-7 w-7 text-destructive hover:bg-destructive/10"
            title={t.cancel}
          >
            <X className="h-4 w-4" />
          </Button>
        </>
      )}
    </div>
  )
}
