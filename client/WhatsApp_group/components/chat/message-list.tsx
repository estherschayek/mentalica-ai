"use client"

import { useEffect, useRef } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageBubble } from "./message-bubble"
import type { Message } from "@/lib/mock-data"
import type { Locale } from "@/lib/i18n"

interface MessageListProps {
  messages: Message[]
  locale: Locale
}

export function MessageList({ messages, locale }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (
    <ScrollArea className="flex-1 overflow-hidden">
      <div className="px-3 py-4 sm:px-6">
        {messages
          .filter((message) => {
            // Blocked/flagged messages are only visible to the sender
            if (
              (message.moderationStatus === "blocked" || message.moderationStatus === "flagged") &&
              !message.isOwn
            ) {
              return false
            }
            return true
          })
          .map((message) => (
            <MessageBubble key={message.id} message={message} locale={locale} />
          ))}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  )
}
