"use client"

import { format } from "date-fns"
import type { Message } from "@/lib/mock-data"
import type { Locale } from "@/lib/i18n"
import { t } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { ShieldCheck, ShieldAlert, ShieldX, Loader2 } from "lucide-react"

interface MessageBubbleProps {
  message: Message
  locale: Locale
}

export function MessageBubble({ message, locale }: MessageBubbleProps) {
  const isOwn = message.isOwn
  const date = new Date(message.timestamp)
  const timeStr = format(date, "HH:mm")
  const dateStr = format(date, "dd/MM/yyyy")
  const status = message.moderationStatus

  const isBlocked = status === "blocked"
  const isFlagged = status === "flagged"
  const isChecking = status === "checking"

  return (
    <div
      className={cn(
        "flex w-full mb-3",
        isOwn ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[85%] sm:max-w-[70%] rounded-2xl px-4 py-2.5 shadow-sm",
          isBlocked
            ? "bg-destructive/10 border border-destructive/30"
            : isFlagged
              ? "bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-700"
              : isOwn
                ? "bg-user-bubble text-user-bubble-foreground rounded-ee-sm"
                : "bg-other-bubble text-other-bubble-foreground rounded-es-sm border border-border",
          isChecking && "opacity-70"
        )}
      >
        <div className={cn(
          "flex items-baseline gap-2 mb-1",
          isOwn ? "justify-end" : "justify-start"
        )}>
          <span className="text-xs font-semibold text-primary">
            {isOwn ? t(locale, "you") : message.senderName}
          </span>
          <span className="text-[10px] text-muted-foreground whitespace-nowrap">
            {dateStr} {timeStr}
          </span>
        </div>

        {isBlocked ? (
          <p className="text-sm leading-relaxed text-destructive/80 italic">
            {t(locale, "moderationBlocked")}
          </p>
        ) : (
          <p className="text-sm leading-relaxed">
            {message.translations?.[locale] ?? message.text}
          </p>
        )}

        {/* Moderation status indicator */}
        {status && status !== "approved" && (
          <div className={cn(
            "flex items-center gap-1.5 mt-1.5 pt-1.5 border-t",
            isBlocked
              ? "border-destructive/20"
              : isFlagged
                ? "border-amber-300/50 dark:border-amber-700/50"
                : "border-border/50"
          )}>
            {isChecking && (
              <>
                <Loader2 className="size-3 animate-spin text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">{t(locale, "moderationChecking")}</span>
              </>
            )}
            {isFlagged && (
              <>
                <ShieldAlert className="size-3 text-amber-600 dark:text-amber-400" />
                <span className="text-[10px] text-amber-600 dark:text-amber-400">{t(locale, "moderationFlagged")}</span>
              </>
            )}
            {isBlocked && (
              <>
                <ShieldX className="size-3 text-destructive" />
                <span className="text-[10px] text-destructive">{t(locale, "moderationBlocked")}</span>
              </>
            )}
          </div>
        )}

        {/* "Only visible to you" notice for blocked/flagged */}
        {(isBlocked || isFlagged) && isOwn && (
          <div className="flex items-center gap-1 mt-1 justify-end">
            <span className="text-[10px] text-muted-foreground italic">{t(locale, "onlyVisibleToYou")}</span>
          </div>
        )}

        {/* Subtle checkmark for approved messages (only on own messages) */}
        {status === "approved" && isOwn && (
          <div className="flex items-center gap-1 mt-1 justify-end">
            <ShieldCheck className="size-3 text-online" />
            <span className="text-[10px] text-online">{t(locale, "moderationApproved")}</span>
          </div>
        )}
      </div>
    </div>
  )
}
