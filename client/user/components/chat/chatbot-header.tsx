"use client"

import { History, User, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TherapistDropdown } from "./therapist-dropdown"
import { LanguageSwitcher } from "./language-switcher"
import type { Locale } from "@/lib/i18n"
import { t } from "@/lib/i18n"

import type { UserPublic } from "@/lib/chatbot/types"

interface ChatbotHeaderProps {
  user: Pick<
    UserPublic,
    "name" | "email" | "yearOfBirth" | "gender" | "firstName" | "lastName" | "nickname"
  >
  therapist: {
    name: string
    email: string
    avatar: string
    isOnline: boolean
  }
  locale: Locale
  onLocaleChange: (locale: Locale) => void
  onOpenProfile: () => void
  onOpenPreviousChats: () => void
  ttsEnabled: boolean
  ttsSupported: boolean
  isSpeaking: boolean
  onToggleTts: () => void
}

export function ChatbotHeader({
  user,
  therapist,
  locale,
  onLocaleChange,
  onOpenProfile,
  onOpenPreviousChats,
  ttsEnabled,
  ttsSupported,
  isSpeaking,
  onToggleTts,
}: ChatbotHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-2 bg-primary px-3 py-2.5 sm:px-5 sm:py-3 shadow-sm">
      {/* Left side: User name + Therapist */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          onClick={onOpenProfile}
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-primary/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={t(locale, "userProfile")}
        >
          <div className="flex items-center justify-center size-8 rounded-full bg-primary-foreground/20">
            <User className="size-4 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold text-primary-foreground truncate max-w-[120px] sm:max-w-[180px]">
            {user.name}
          </span>
        </button>

        <div className="hidden sm:block h-5 w-px bg-primary-foreground/20" aria-hidden="true" />

        <TherapistDropdown therapist={therapist} locale={locale} />
      </div>

      {/* Right side: TTS + Previous Chats + Language */}
      <div className="flex items-center gap-1">
        {/* Text-to-Speech toggle */}
        {ttsSupported && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleTts}
            className={`size-8 text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary/80 ${
              isSpeaking ? "animate-pulse" : ""
            }`}
            aria-label={ttsEnabled ? t(locale, "muteVoice") : t(locale, "enableVoice")}
            title={ttsEnabled ? t(locale, "muteVoice") : t(locale, "enableVoice")}
          >
            {ttsEnabled ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
          </Button>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={onOpenPreviousChats}
          className="gap-1.5 text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary/80"
          aria-label={t(locale, "previousChats")}
        >
          <History className="size-4" />
          <span className="hidden sm:inline text-xs">{t(locale, "previousChats")}</span>
        </Button>
        <LanguageSwitcher locale={locale} onLocaleChange={onLocaleChange} />
      </div>
    </header>
  )
}
