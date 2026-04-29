"use client"

import { useState, useCallback, useRef, useEffect, useLayoutEffect } from "react"
import { io, type Socket } from "socket.io-client"
import { ChatHeader } from "@/components/chat/chat-header"
import { MessageList } from "@/components/chat/message-list"
import { ChatInput } from "@/components/chat/chat-input"
import { ChatBottomBar } from "@/components/chat/chat-bottom-bar"
import { GroupDetailsSheet } from "@/components/chat/group-details-sheet"
import { UrgentAlertDialog } from "@/components/chat/urgent-alert-dialog"
import { PrivateChatDialog } from "@/components/chat/private-chat-dialog"
import { GroupRulesDialog } from "@/components/chat/group-rules-dialog"
import { mockGroup, type Message } from "@/lib/mock-data"
import type { Message as ApiMessage } from "@/lib/types"
import { type Locale, getDirection, t } from "@/lib/i18n"
import * as api from "@/lib/api"
import { getClientUserId } from "@/lib/client-user-id"
import { getPersistedLocale, setPersistedLocale } from "@/lib/persisted-locale"
import { usePwaInstall } from "@/hooks/use-pwa-install"

// =============================================================================
// In production, replace the simulated replies below with real WebSocket
// messages from useChatSocket hook:
//
//   import { useChatSocket } from "@/hooks/use-chat-socket"
//   const { isConnected, typingUsers, sendMessage: wsSend } = useChatSocket({
//     groupId: "group-1",
//     userId: currentUser.id,
//     locale,
//     onNewMessage: (msg) => setMessages(prev => [...prev, msg]),
//   })
// =============================================================================

const ALL_LOCALES: Locale[] = ["en", "he", "de", "es", "it", "fr", "ar", "ru"]

// Simulated incoming replies with full translations (remove when WebSocket is connected)
const simulatedReplies = [
  {
    senderId: "4", senderName: "Morgan L.",
    text: "That really resonates with me. Thank you for sharing.",
    translations: {
      en: "That really resonates with me. Thank you for sharing.",
      he: "\u05D6\u05D4 \u05DE\u05DE\u05E9 \u05DE\u05D4\u05D3\u05D4\u05D3 \u05D0\u05E6\u05DC\u05D9. \u05EA\u05D5\u05D3\u05D4 \u05E9\u05E9\u05D9\u05EA\u05E4\u05EA.",
      de: "Das spricht mich wirklich an. Danke f\u00FCrs Teilen.",
      es: "Eso realmente resuena conmigo. Gracias por compartir.",
      it: "Questo mi tocca davvero. Grazie per aver condiviso.",
      fr: "Cela me parle vraiment. Merci d'avoir partag\u00E9.",
      ar: "\u0647\u0630\u0627 \u064A\u062A\u0631\u062F\u062F \u0635\u062F\u0627\u0647 \u0641\u064A \u062F\u0627\u062E\u0644\u064A \u062D\u0642\u0627\u064B. \u0634\u0643\u0631\u0627\u064B \u0644\u0645\u0634\u0627\u0631\u0643\u062A\u0643.",
      ru: "\u042D\u0442\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u043E\u0442\u043A\u043B\u0438\u043A \u0432\u043E \u043C\u043D\u0435. \u0421\u043F\u0430\u0441\u0438\u0431\u043E, \u0447\u0442\u043E \u043F\u043E\u0434\u0435\u043B\u0438\u043B\u0441\u044F.",
    },
  },
  {
    senderId: "1", senderName: "Alex M.",
    text: "I have been thinking about that too. You are not alone in this.",
    translations: {
      en: "I have been thinking about that too. You are not alone in this.",
      he: "\u05D2\u05DD \u05D0\u05E0\u05D9 \u05D7\u05D5\u05E9\u05D1 \u05E2\u05DC \u05D6\u05D4. \u05D0\u05EA\u05D4 \u05DC\u05D0 \u05DC\u05D1\u05D3 \u05D1\u05D6\u05D4.",
      de: "Dar\u00FCber habe ich auch nachgedacht. Du bist damit nicht allein.",
      es: "Yo tambi\u00E9n he estado pensando en eso. No est\u00E1s solo en esto.",
      it: "Ci ho pensato anch'io. Non sei solo in questo.",
      fr: "J'y ai pens\u00E9 aussi. Tu n'es pas seul dans cette situation.",
      ar: "\u0644\u0642\u062F \u0643\u0646\u062A \u0623\u0641\u0643\u0631 \u0641\u064A \u0630\u0644\u0643 \u0623\u064A\u0636\u0627\u064B. \u0623\u0646\u062A \u0644\u0633\u062A \u0648\u062D\u062F\u0643 \u0641\u064A \u0647\u0630\u0627.",
      ru: "\u042F \u0442\u043E\u0436\u0435 \u043E\u0431 \u044D\u0442\u043E\u043C \u0434\u0443\u043C\u0430\u043B. \u0422\u044B \u043D\u0435 \u043E\u0434\u0438\u043D \u0432 \u044D\u0442\u043E\u043C.",
    },
  },
  {
    senderId: "6", senderName: "Casey N.",
    text: "Sending you strength and positive thoughts right now.",
    translations: {
      en: "Sending you strength and positive thoughts right now.",
      he: "\u05E9\u05D5\u05DC\u05D7 \u05DC\u05DA \u05DB\u05D5\u05D7 \u05D5\u05DE\u05D7\u05E9\u05D1\u05D5\u05EA \u05D7\u05D9\u05D5\u05D1\u05D9\u05D5\u05EA \u05E2\u05DB\u05E9\u05D9\u05D5.",
      de: "Ich sende dir gerade Kraft und positive Gedanken.",
      es: "Te env\u00EDo fuerza y pensamientos positivos en este momento.",
      it: "Ti mando forza e pensieri positivi adesso.",
      fr: "Je t'envoie de la force et des pens\u00E9es positives en ce moment.",
      ar: "\u0623\u0631\u0633\u0644 \u0644\u0643 \u0627\u0644\u0642\u0648\u0629 \u0648\u0627\u0644\u0623\u0641\u0643\u0627\u0631 \u0627\u0644\u0625\u064A\u062C\u0627\u0628\u064A\u0629 \u0627\u0644\u0622\u0646.",
      ru: "\u041F\u043E\u0441\u044B\u043B\u0430\u044E \u0442\u0435\u0431\u0435 \u0441\u0438\u043B\u0443 \u0438 \u043F\u043E\u0437\u0438\u0442\u0438\u0432\u043D\u044B\u0435 \u043C\u044B\u0441\u043B\u0438 \u043F\u0440\u044F\u043C\u043E \u0441\u0435\u0439\u0447\u0430\u0441.",
    },
  },
  {
    senderId: "8", senderName: "Taylor P.",
    text: "That is a beautiful perspective. It helps me to hear that.",
    translations: {
      en: "That is a beautiful perspective. It helps me to hear that.",
      he: "\u05D6\u05D5 \u05E0\u05E7\u05D5\u05D3\u05EA \u05DE\u05D1\u05D8 \u05D9\u05E4\u05D4. \u05D6\u05D4 \u05E2\u05D5\u05D6\u05E8 \u05DC\u05D9 \u05DC\u05E9\u05DE\u05D5\u05E2 \u05D0\u05EA \u05D6\u05D4.",
      de: "Das ist eine wundersch\u00F6ne Perspektive. Es hilft mir, das zu h\u00F6ren.",
      es: "Esa es una perspectiva hermosa. Me ayuda escuchar eso.",
      it: "\u00C8 una prospettiva bellissima. Mi aiuta sentirlo.",
      fr: "C'est une belle perspective. \u00C7a m'aide de l'entendre.",
      ar: "\u0647\u0630\u0627 \u0645\u0646\u0638\u0648\u0631 \u062C\u0645\u064A\u0644. \u064A\u0633\u0627\u0639\u062F\u0646\u064A \u0633\u0645\u0627\u0639 \u0630\u0644\u0643.",
      ru: "\u042D\u0442\u043E \u043F\u0440\u0435\u043A\u0440\u0430\u0441\u043D\u044B\u0439 \u0432\u0437\u0433\u043B\u044F\u0434. \u041C\u043D\u0435 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u044D\u0442\u043E \u0441\u043B\u044B\u0448\u0430\u0442\u044C.",
    },
  },
]

function mapApiMessageToUi(message: ApiMessage, currentUserId: string): Message {
  let moderationStatus: Message["moderationStatus"] | undefined = "approved"
  let moderationNote: string | undefined

  if (message.status === "flagged" && message.moderationResult) {
    if (message.moderationResult.suggestedAction === "block") {
      moderationStatus = "blocked"
    } else {
      moderationStatus = "flagged"
    }
    moderationNote = message.moderationResult.explanation
  } else if (message.status === "pending" || message.status === "moderated") {
    moderationStatus = "checking"
  } else if (message.status === "removed") {
    moderationStatus = "blocked"
    moderationNote = message.moderationResult?.explanation ?? "Message removed by moderation service."
  } else {
    moderationStatus = "approved"
  }

  return {
    id: message.id,
    senderId: message.senderId,
    senderName: message.senderName,
    text: message.text,
    translations: message.translations,
    timestamp: message.timestamp,
    sequenceNumber: message.sequenceNumber,
    isOwn: message.senderId === currentUserId,
    moderationStatus,
    moderationNote,
  }
}

function orderMessagesForChat(messages: Message[]): Message[] {
  return [...messages].sort((a, b) => {
    const t = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    if (t !== 0) return t
    return (a.sequenceNumber ?? 0) - (b.sequenceNumber ?? 0)
  })
}

export default function ChatPage() {
  const [clientUserId] = useState(() => getClientUserId())
  const [locale, setLocaleState] = useState<Locale>("en")

  useLayoutEffect(() => {
    const saved = getPersistedLocale()
    if (saved) setLocaleState(saved)
  }, [])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    setPersistedLocale(next)
  }, [])
  const [messages, setMessages] = useState<Message[]>([])
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [urgentOpen, setUrgentOpen] = useState(false)
  const [privateOpen, setPrivateOpen] = useState(false)
  const [rulesOpen, setRulesOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const socketRef = useRef<Socket | null>(null)
  const { canInstall, install } = usePwaInstall()

  const dir = getDirection(locale)

  const handleAddShortcut = useCallback(async () => {
    if (canInstall) {
      await install()
    } else {
      // On iOS/Safari or when PWA prompt isn't available, show manual instructions
      alert(t(locale, "shortcutInstructions"))
    }
  }, [canInstall, install, locale])

  // ---------------------------------------------------------------------------
  // Load initial history via API service
  // ---------------------------------------------------------------------------
  useEffect(() => {
    async function loadMessages() {
      setIsLoading(true)
      try {
        const result = await api.fetchMessages("group-1")
        if (result.success) {
          // Map API messages to the legacy Message format used by components
          const mapped = result.data.messages.map((m) => mapApiMessageToUi(m as ApiMessage, clientUserId))
          setMessages(orderMessagesForChat(mapped))
        } else {
          // Backend returned error (e.g. not running); show empty or keep initial
          setMessages([])
        }
      } catch {
        // Don't show mock when load fails – show empty so DB state is accurate
        setMessages([])
      } finally {
        setIsLoading(false)
      }
    }
    loadMessages()
  }, [clientUserId])

  // ---------------------------------------------------------------------------
  // Send message via chat backend (HTTP) and rely on server moderation.
  // ---------------------------------------------------------------------------
  const handleSend = useCallback(
    async (text: string) => {
      const tempId = `temp-${Date.now().toString()}`
      const now = new Date().toISOString()

      const optimistic: Message = {
        id: tempId,
        senderId: clientUserId,
        senderName: "You",
        text,
        translations: { [locale]: text },
        timestamp: now,
        isOwn: true,
        moderationStatus: "checking",
      }

      setMessages((prev) => [...prev, optimistic])

      const response = await api.sendMessage({
        groupId: "group-1",
        text,
        locale,
        userId: clientUserId,
      })

      if (!response.success || !response.data) {
        // On error, allow the message through rather than blocking innocent users
        setMessages((prev) =>
          prev.map((m) =>
            m.id === tempId
              ? {
                  ...m,
                  moderationStatus: "approved",
                  moderationNote: "Moderation service unavailable",
                }
              : m
          )
        )
        return
      }

      const mapped = mapApiMessageToUi(response.data as ApiMessage, clientUserId)
      setMessages((prev) => prev.map((m) => (m.id === tempId ? mapped : m)))
    },
    [locale, clientUserId]
  )

  // ---------------------------------------------------------------------------
  // Real-time updates via Socket.IO
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const raw = process.env.NEXT_PUBLIC_CHAT_API_URL
    const socketUrl =
      raw !== undefined
        ? raw.trim() === ""
          ? window.location.origin
          : raw.trim().replace(/\/$/, "")
        : "http://127.0.0.1:4000"

    const socket = io(socketUrl, {
      transports: ["websocket"],
    })

    socketRef.current = socket

    const joinGroup = () => socket.emit("group:join", { groupId: "group-1" })
    socket.on("connect", joinGroup)
    joinGroup()

    socket.on("message:new", (payload: { message: ApiMessage }) => {
      const mapped = mapApiMessageToUi(payload.message, clientUserId)

      // Own messages are already applied via HTTP (optimistic → server id)
      if (mapped.senderId === clientUserId) {
        return
      }

      setMessages((prev) => {
        if (prev.some((m) => m.id === mapped.id)) return prev
        return orderMessagesForChat([...prev, mapped])
      })
    })

    return () => {
      socket.off("connect", joinGroup)
      socket.emit("group:leave", { groupId: "group-1" })
      socket.disconnect()
      socketRef.current = null
    }
  }, [clientUserId])

  return (
    <div dir={dir} className="flex flex-col h-dvh bg-background">
      <ChatHeader
        group={mockGroup}
        locale={locale}
        onLocaleChange={setLocale}
        onOpenDetails={() => setDetailsOpen(true)}
        onOpenRules={() => setRulesOpen(true)}
      />

      {isLoading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      ) : (
        <MessageList messages={messages} locale={locale} />
      )}

      <div className="border-t border-border bg-card">
        <ChatInput locale={locale} onSend={handleSend} />
        <ChatBottomBar
          locale={locale}
          onPrivateChat={() => setPrivateOpen(true)}
          onUrgentAlert={() => setUrgentOpen(true)}
          onAddShortcut={handleAddShortcut}
        />
      </div>

      <GroupDetailsSheet
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        group={mockGroup}
        locale={locale}
      />

      <GroupRulesDialog
        open={rulesOpen}
        onOpenChange={setRulesOpen}
        locale={locale}
      />

      <UrgentAlertDialog
        open={urgentOpen}
        onOpenChange={setUrgentOpen}
        locale={locale}
      />

      <PrivateChatDialog
        open={privateOpen}
        onOpenChange={setPrivateOpen}
        locale={locale}
      />
    </div>
  )
}
