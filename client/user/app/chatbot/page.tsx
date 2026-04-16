"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { clearLoggedInClient, isLoggedInClient } from "@/lib/auth-flow"
import type { Language } from "@/lib/registration/translations"
import type { TherapistPublic, UserPublic } from "@/lib/chatbot/types"
import { readStoredUiLanguage, writeStoredUiLanguage, toChatbotLocale } from "@/lib/ui-language"
import { fetchCurrentUser, fetchTherapist } from "@/apis"
import { ChatbotHeader } from "@/components/chat/chatbot-header"
import { ChatbotMessages } from "@/components/chat/chatbot-messages"
import { ChatbotInput } from "@/components/chat/chatbot-input"
import { ChatbotBottomBar } from "@/components/chat/chatbot-bottom-bar"
import { UserProfileDialog } from "@/components/chat/user-profile-dialog"
import { PreviousChatsSheet } from "@/components/chat/previous-chats-sheet"
import { MyGroupsSheet } from "@/components/chat/my-groups-sheet"
import { type Locale, getDirection, t } from "@/lib/i18n"
import { useSpeechSynthesis } from "@/hooks/use-speech-synthesis"

export interface ChatMessage {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: string
}

const fallbackTherapist: TherapistPublic = {
  _id: "",
  name: "Mentalica",
  email: "",
  avatar: "/placeholder.svg?height=40&width=40",
  isOnline: false,
}

// Mock previous chats
const mockPreviousChats = [
  { id: "1", date: "2026-02-20T14:30:00", preview: "We discussed breathing exercises and coping strategies..." },
  { id: "2", date: "2026-02-17T10:15:00", preview: "Talked about managing anxiety at work..." },
  { id: "3", date: "2026-02-12T16:45:00", preview: "Session about sleep improvement techniques..." },
  { id: "4", date: "2026-02-08T11:00:00", preview: "Discussed journaling as a therapeutic tool..." },
]

// Mock groups data
const mockGroups = [
  { id: "1", name: "Mindful Connections", joinedDate: "2025-11-15" },
  { id: "2", name: "Anxiety Support Circle", joinedDate: "2025-12-20" },
  { id: "3", name: "Stress Management", joinedDate: "2026-01-10" },
]

// Simulated bot responses by locale key
const botResponses = [
  "supportMessage",
  "copingMessage",
  "validationMessage",
  "encourageMessage",
] as const

export default function ChatbotPage() {
  const router = useRouter()
  const [sessionReady, setSessionReady] = useState(false)
  const [user, setUser] = useState<UserPublic | null>(null)
  const [therapist, setTherapist] = useState<TherapistPublic>(fallbackTherapist)
  const [locale, setLocale] = useState<Locale>("en")
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      text: t("en", "welcomeMessage"),
      sender: "bot",
      timestamp: new Date().toISOString(),
    },
  ])
  const [profileOpen, setProfileOpen] = useState(false)
  const [previousChatsOpen, setPreviousChatsOpen] = useState(false)
  const [groupsOpen, setGroupsOpen] = useState(false)
  const replyIndex = useRef(0)
  const lastSpokenMessageId = useRef<string | null>(null)

  const dir = getDirection(locale)

  useEffect(() => {
    if (!isLoggedInClient()) {
      router.replace("/login")
      return
    }

    let cancelled = false
    ;(async () => {
      const me = await fetchCurrentUser()
      if (cancelled) return
      if (!me.success || !me.data) {
        clearLoggedInClient()
        router.replace("/login")
        return
      }
      setUser(me.data)

      const th = await fetchTherapist()
      if (!cancelled) {
        if (th.success && th.data) {
          setTherapist(th.data)
        } else {
          setTherapist(fallbackTherapist)
        }
      }

      if (!cancelled) setSessionReady(true)
    })()

    return () => {
      cancelled = true
    }
  }, [router])

  useEffect(() => {
    setLocale(toChatbotLocale(readStoredUiLanguage()))
  }, [])

  // Text-to-speech for bot messages
  const {
    speak,
    stop: stopSpeaking,
    isSpeaking,
    isSupported: ttsSupported,
    enabled: ttsEnabled,
    setEnabled: setTtsEnabled,
  } = useSpeechSynthesis({ locale })

  // Speak new bot messages automatically
  useEffect(() => {
    if (!ttsEnabled || messages.length === 0) return

    const lastMessage = messages[messages.length - 1]
    if (
      lastMessage.sender === "bot" &&
      lastMessage.id !== lastSpokenMessageId.current
    ) {
      lastSpokenMessageId.current = lastMessage.id
      speak(lastMessage.text)
    }
  }, [messages, ttsEnabled, speak])

  // Update welcome message when locale changes
  const handleLocaleChange = useCallback((newLocale: Locale) => {
    setLocale(newLocale)
    writeStoredUiLanguage(newLocale as Language)
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === "welcome"
          ? { ...msg, text: t(newLocale, "welcomeMessage") }
          : msg
      )
    )
  }, [])

  const handleSend = useCallback(
    (text: string) => {
      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        text,
        sender: "user",
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, userMsg])

      // Simulate bot response
      const responseKey = botResponses[replyIndex.current % botResponses.length]
      replyIndex.current++

      setTimeout(() => {
        const botMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          text: t(locale, responseKey),
          sender: "bot",
          timestamp: new Date().toISOString(),
        }
        setMessages((prev) => [...prev, botMsg])
      }, 1200 + Math.random() * 1500)
    },
    [locale]
  )

  if (!sessionReady || !user) {
    return (
      <div
        className="flex h-dvh items-center justify-center bg-background"
        aria-busy
        aria-label="Loading"
      />
    )
  }

  return (
    <div dir={dir} className="flex flex-col h-dvh bg-background">
      <ChatbotHeader
        user={user}
        therapist={therapist}
        locale={locale}
        onLocaleChange={handleLocaleChange}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenPreviousChats={() => setPreviousChatsOpen(true)}
        ttsEnabled={ttsEnabled}
        ttsSupported={ttsSupported}
        isSpeaking={isSpeaking}
        onToggleTts={() => {
          if (isSpeaking) stopSpeaking()
          setTtsEnabled(!ttsEnabled)
        }}
      />

      <ChatbotMessages messages={messages} locale={locale} />

      <div className="border-t border-border bg-card">
        <ChatbotInput locale={locale} onSend={handleSend} />
        <ChatbotBottomBar
          locale={locale}
          onOpenGroups={() => setGroupsOpen(true)}
        />
      </div>

      <UserProfileDialog
        open={profileOpen}
        onOpenChange={setProfileOpen}
        user={user}
        locale={locale}
      />

      <PreviousChatsSheet
        open={previousChatsOpen}
        onOpenChange={setPreviousChatsOpen}
        chats={mockPreviousChats}
        locale={locale}
      />

      <MyGroupsSheet
        open={groupsOpen}
        onOpenChange={setGroupsOpen}
        groups={mockGroups}
        locale={locale}
      />
    </div>
  )
}
