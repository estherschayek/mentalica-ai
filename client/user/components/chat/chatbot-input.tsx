"use client"

import { useState, useCallback } from "react"
import { Send, Mic, MicOff, ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import { t } from "@/lib/i18n"
import { useSpeechRecognition } from "@/hooks/use-speech-recognition"
import { moderateMessage } from "@/lib/content-filter"

interface ChatbotInputProps {
  locale: Locale
  onSend: (text: string) => void
}

export function ChatbotInput({ locale, onSend }: ChatbotInputProps) {
  const [text, setText] = useState("")
  const [interimText, setInterimText] = useState("")
  const [warning, setWarning] = useState<string | null>(null)

  const handleSpeechResult = useCallback(
    (transcript: string) => {
      setText((prev) => {
        const combined = prev ? prev + " " + transcript : transcript
        return combined
      })
      setInterimText("")
    },
    []
  )

  const handleInterim = useCallback((transcript: string) => {
    setInterimText(transcript)
  }, [])

  const { isListening, isSupported, toggle } = useSpeechRecognition({
    locale,
    onResult: handleSpeechResult,
    onInterim: handleInterim,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return

    const result = moderateMessage(text.trim())
    if (result.isBlocked) {
      setText("")
      setInterimText("")
      setWarning(t(locale, "messageBlocked"))
      setTimeout(() => setWarning(null), 5000)
      return
    }

    setWarning(null)
    onSend(text.trim())
    setText("")
    setInterimText("")
  }

  // Displayed text: typed text + any interim speech result
  const displayText = interimText ? (text ? text + " " + interimText : interimText) : text

  return (
    <div className="max-w-3xl mx-auto w-full">
      {/* Content moderation warning */}
      {warning && (
        <div className="flex items-center gap-2 mx-3 mb-1 sm:mx-5 px-3 py-2 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs sm:text-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
          <ShieldAlert className="size-4 shrink-0" />
          <span>{warning}</span>
          <button
            type="button"
            onClick={() => setWarning(null)}
            className="ms-auto text-destructive/60 hover:text-destructive text-base leading-none px-1"
            aria-label={t(locale, "close")}
          >
            {"x"}
          </button>
        </div>
      )}
    <form onSubmit={handleSubmit} className="flex items-end gap-2 px-3 py-2 sm:px-5 sm:py-3 w-full">
      <div className="flex-1 relative">
        <textarea
          value={displayText}
          onChange={(e) => {
            setText(e.target.value)
            setInterimText("")
          }}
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
      </div>

      {/* Microphone button - always visible, disabled when not supported */}
      <Button
        type="button"
        size="icon"
        variant="outline"
        onClick={toggle}
        disabled={!isSupported}
        className={`size-[42px] rounded-xl shrink-0 transition-all border ${
          isListening
            ? "animate-pulse bg-green-600 border-green-600 text-white ring-2 ring-green-400/50 hover:bg-green-700 hover:border-green-700 hover:text-white"
            : "bg-card border-border text-green-600 hover:bg-green-50 hover:border-green-500 disabled:opacity-50 disabled:text-green-400"
        }`}
        aria-label={isListening ? t(locale, "stopListening") : t(locale, "startListening")}
        title={!isSupported ? t(locale, "micNotSupported") : undefined}
      >
        {isListening ? <Mic className="size-4" /> : <MicOff className="size-4" />}
      </Button>

      {/* Send button */}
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
    </div>
  )
}
