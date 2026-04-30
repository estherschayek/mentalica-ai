"use client"

import { useState, useCallback, useRef, useEffect, useLayoutEffect, useMemo } from "react"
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
import { readMentalicaAccessToken } from "@/lib/mentalica-access-token"
import { getClientUserId } from "@/lib/client-user-id"
import { getPersistedLocale, setPersistedLocale } from "@/lib/persisted-locale"
import { usePwaInstall } from "@/hooks/use-pwa-install"
import { useUserSession } from "@/contexts/user-session-context"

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
  const { user, loading: sessionLoading } = useUserSession()
  const guestUserId = useMemo(() => getClientUserId(), [])
  const chatUserId = user?.id ?? guestUserId
  const senderDisplayName = user?.name ?? "You"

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
    if (sessionLoading) return
    async function loadMessages() {
      setIsLoading(true)
      try {
        const result = await api.fetchMessages("group-1")
        if (result.success) {
          const mapped = result.data.messages.map((m) => mapApiMessageToUi(m as ApiMessage, chatUserId))
          setMessages(orderMessagesForChat(mapped))
        } else {
          setMessages([])
        }
      } catch {
        setMessages([])
      } finally {
        setIsLoading(false)
      }
    }
    void loadMessages()
  }, [chatUserId, sessionLoading])

  // ---------------------------------------------------------------------------
  // Send message via chat backend (HTTP) and rely on server moderation.
  // ---------------------------------------------------------------------------
  const handleSend = useCallback(
    async (text: string) => {
      const tempId = `temp-${Date.now().toString()}`
      const now = new Date().toISOString()

      const optimistic: Message = {
        id: tempId,
        senderId: chatUserId,
        senderName: senderDisplayName,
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
        userId: chatUserId,
        ...(user ? { senderName: senderDisplayName } : {}),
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

      const mapped = mapApiMessageToUi(response.data as ApiMessage, chatUserId)
      setMessages((prev) => prev.map((m) => (m.id === tempId ? mapped : m)))
    },
    [locale, chatUserId, senderDisplayName, user]
  )

  // ---------------------------------------------------------------------------
  // Real-time updates via Socket.IO
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (sessionLoading) return

    const raw = process.env.NEXT_PUBLIC_CHAT_API_URL
    const socketUrl =
      raw !== undefined
        ? raw.trim() === ""
          ? window.location.origin
          : raw.trim().replace(/\/$/, "")
        : "http://127.0.0.1:4000"

    const accessToken = readMentalicaAccessToken()
    const socket = io(socketUrl, {
      transports: ["websocket", "polling"],
      withCredentials: true,
      ...(accessToken ? { auth: { token: accessToken } } : {}),
    })

    socketRef.current = socket

    const joinGroup = () => socket.emit("group:join", { groupId: "group-1" })
    socket.on("connect", joinGroup)
    joinGroup()

    socket.on("message:new", (payload: { message: ApiMessage }) => {
      const mapped = mapApiMessageToUi(payload.message, chatUserId)

      // Own messages are already applied via HTTP (optimistic → server id)
      if (mapped.senderId === chatUserId) {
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
  }, [chatUserId, sessionLoading])

  return (
    <div dir={dir} className="flex flex-col h-dvh bg-background">
      <ChatHeader
        group={mockGroup}
        locale={locale}
        onLocaleChange={setLocale}
        onOpenDetails={() => setDetailsOpen(true)}
        onOpenRules={() => setRulesOpen(true)}
      />

      {sessionLoading || isLoading ? (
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
