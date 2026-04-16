"use client"

import { useEffect, useRef, useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Bot } from "lucide-react"
import type { ChatMessage } from "@/app/page"
import type { Locale } from "@/lib/i18n"
import { t } from "@/lib/i18n"
import { cn } from "@/lib/utils"

interface ChatbotMessagesProps {
  messages: ChatMessage[]
  locale: Locale
}

export function ChatbotMessages({ messages, locale }: ChatbotMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (
    <ScrollArea className="flex-1 overflow-hidden">
      <div className="px-3 py-4 sm:px-6 max-w-3xl mx-auto">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} locale={locale} />
        ))}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  )
}

/** Format a date safely on the client to avoid SSR timezone mismatches */
function useFormattedDate(timestamp: string) {
  const [formatted, setFormatted] = useState<{ date: string; time: string }>({
    date: "",
    time: "",
  })

  useEffect(() => {
    const d = new Date(timestamp)
    const pad = (n: number) => String(n).padStart(2, "0")
    setFormatted({
      date: `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`,
      time: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
    })
  }, [timestamp])

  return formatted
}

function MessageBubble({ message, locale }: { message: ChatMessage; locale: Locale }) {
  const isUser = message.sender === "user"
  const { date: dateStr, time: timeStr } = useFormattedDate(message.timestamp)

  return (
    <div
      className={cn(
        "flex w-full mb-3",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      {/* Bot avatar */}
      {!isUser && (
        <div className="flex-shrink-0 me-2 mt-1">
          <div className="flex items-center justify-center size-8 rounded-full bg-primary/10">
            <Bot className="size-4 text-primary" />
          </div>
        </div>
      )}

      <div
        className={cn(
          "max-w-[85%] sm:max-w-[70%] rounded-2xl px-4 py-2.5 shadow-sm",
          isUser
            ? "bg-user-bubble text-user-bubble-foreground rounded-ee-sm"
            : "bg-other-bubble text-other-bubble-foreground rounded-es-sm border border-border"
        )}
      >
        <div
          className={cn(
            "flex items-baseline gap-2 mb-1",
            isUser ? "justify-end" : "justify-start"
          )}
        >
          <span className="text-xs font-semibold text-primary">
            {isUser ? t(locale, "you") : t(locale, "bot")}
          </span>
          <span className="text-[10px] text-muted-foreground whitespace-nowrap">
            {dateStr} {timeStr}
          </span>
        </div>
        <p className="text-sm leading-relaxed">{message.text}</p>
      </div>
    </div>
  )
}
