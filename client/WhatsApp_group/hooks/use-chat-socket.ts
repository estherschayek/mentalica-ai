// =============================================================================
// Mentalica - WebSocket Chat Hook
// =============================================================================
// Custom React hook for real-time messaging. Currently uses a mock event
// emitter that simulates WebSocket behavior.
// =============================================================================

"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import type { Message } from "@/lib/types"
import type { Locale } from "@/lib/i18n"

// ---------------------------------------------------------------------------
// Mock Event Emitter
// ---------------------------------------------------------------------------

type EventHandler = (...args: unknown[]) => void

class MockSocket {
  private handlers: Map<string, Set<EventHandler>> = new Map()
  private _connected = false

  connect() {
    this._connected = true
    setTimeout(() => this.emit("connect"), 100)
  }

  disconnect() {
    this._connected = false
    this.emit("disconnect")
  }

  get connected() {
    return this._connected
  }

  on(event: string, handler: EventHandler) {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set())
    }
    this.handlers.get(event)!.add(handler)
    return this
  }

  off(event: string, handler: EventHandler) {
    this.handlers.get(event)?.delete(handler)
    return this
  }

  emit(event: string, ...args: unknown[]) {
    this.handlers.get(event)?.forEach((h) => h(...args))
    return this
  }
}

// Singleton mock socket
let mockSocket: MockSocket | null = null
function getSocket(): MockSocket {
  if (!mockSocket) {
    mockSocket = new MockSocket()
  }
  return mockSocket
}

// ---------------------------------------------------------------------------
// Typing Indicator
// ---------------------------------------------------------------------------

export interface TypingUser {
  userId: string
  userName: string
}

// ---------------------------------------------------------------------------
// Hook Interface
// ---------------------------------------------------------------------------

interface UseChatSocketOptions {
  groupId: string
  userId: string
  locale: Locale
  onNewMessage?: (message: Message) => void
  onMessageModerated?: (messageId: string, status: string) => void
  onMemberOnline?: (userId: string, userName: string) => void
  onMemberOffline?: (userId: string) => void
}

interface UseChatSocketReturn {
  isConnected: boolean
  typingUsers: TypingUser[]
  sendMessage: (text: string) => void
  sendTypingStart: () => void
  sendTypingStop: () => void
  joinGroup: (groupId: string) => void
  leaveGroup: (groupId: string) => void
}

// ---------------------------------------------------------------------------
// Hook Implementation
// ---------------------------------------------------------------------------

export function useChatSocket(options: UseChatSocketOptions): UseChatSocketReturn {
  const {
    groupId,
    userId,
    locale,
    onNewMessage,
    onMessageModerated,
    onMemberOnline,
    onMemberOffline,
  } = options

  const [isConnected, setIsConnected] = useState(false)
  const [typingUsers, setTypingUsers] = useState<TypingUser[]>([])
  const socketRef = useRef<MockSocket | null>(null)

  // Store callbacks in refs so they don't cause re-subscriptions
  const callbacksRef = useRef({ onNewMessage, onMessageModerated, onMemberOnline, onMemberOffline })
  callbacksRef.current = { onNewMessage, onMessageModerated, onMemberOnline, onMemberOffline }

  useEffect(() => {
    const socket = getSocket()
    socketRef.current = socket

    const onConnect = () => setIsConnected(true)
    const onDisconnect = () => setIsConnected(false)

    const onNewMsg = (message: unknown) => {
      callbacksRef.current.onNewMessage?.(message as Message)
    }

    const onModerated = (data: unknown) => {
      const { messageId, status } = data as { messageId: string; status: string }
      callbacksRef.current.onMessageModerated?.(messageId, status)
    }

    const onMemberOn = (data: unknown) => {
      const { userId: uid, userName } = data as { userId: string; userName: string }
      callbacksRef.current.onMemberOnline?.(uid, userName)
    }

    const onMemberOff = (data: unknown) => {
      const { userId: uid } = data as { userId: string }
      callbacksRef.current.onMemberOffline?.(uid)
    }

    const onTypingUpdate = (data: unknown) => {
      const { userId: uid, userName, isTyping } = data as TypingUser & { isTyping: boolean }
      setTypingUsers((prev) => {
        if (isTyping) {
          if (prev.some((t) => t.userId === uid)) return prev
          return [...prev, { userId: uid, userName }]
        }
        return prev.filter((t) => t.userId !== uid)
      })
    }

    socket.on("connect", onConnect)
    socket.on("disconnect", onDisconnect)
    socket.on("message:new", onNewMsg)
    socket.on("message:moderated", onModerated)
    socket.on("member:online", onMemberOn)
    socket.on("member:offline", onMemberOff)
    socket.on("typing:update", onTypingUpdate)

    socket.connect()
    socket.emit("group:join", { groupId })

    return () => {
      socket.emit("group:leave", { groupId })
      socket.off("connect", onConnect)
      socket.off("disconnect", onDisconnect)
      socket.off("message:new", onNewMsg)
      socket.off("message:moderated", onModerated)
      socket.off("member:online", onMemberOn)
      socket.off("member:offline", onMemberOff)
      socket.off("typing:update", onTypingUpdate)
      socket.disconnect()
    }
  }, [groupId])

  const sendMessage = useCallback(
    (text: string) => {
      socketRef.current?.emit("message:send", { groupId, text, locale })
      void userId // Will be used in real implementation for sender identification
    },
    [groupId, locale, userId]
  )

  const sendTypingStart = useCallback(() => {
    socketRef.current?.emit("typing:start", { groupId })
  }, [groupId])

  const sendTypingStop = useCallback(() => {
    socketRef.current?.emit("typing:stop", { groupId })
  }, [groupId])

  const joinGroup = useCallback((gid: string) => {
    socketRef.current?.emit("group:join", { groupId: gid })
  }, [])

  const leaveGroup = useCallback((gid: string) => {
    socketRef.current?.emit("group:leave", { groupId: gid })
  }, [])

  return {
    isConnected,
    typingUsers,
    sendMessage,
    sendTypingStart,
    sendTypingStop,
    joinGroup,
    leaveGroup,
  }
}
