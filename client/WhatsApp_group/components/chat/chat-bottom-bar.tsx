"use client"

import { MessageSquareLock, AlertTriangle, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import { t } from "@/lib/i18n"

interface ChatBottomBarProps {
  locale: Locale
  onPrivateChat: () => void
  onUrgentAlert: () => void
  onAddShortcut: () => void
}

export function ChatBottomBar({
  locale,
  onPrivateChat,
  onUrgentAlert,
  onAddShortcut,
}: ChatBottomBarProps) {
  return (
    <div className="flex items-center justify-between gap-2 border-t border-border bg-card px-3 py-2 sm:px-5">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onPrivateChat}
          className="gap-1.5 text-xs sm:text-sm"
        >
          <MessageSquareLock className="size-4" />
          <span className="hidden sm:inline">{t(locale, "privateChat")}</span>
          <span className="sm:hidden">{t(locale, "privateChat")}</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onAddShortcut}
          className="gap-1.5 text-xs sm:text-sm"
        >
          <Plus className="size-4" />
          <span>{t(locale, "addShortcut")}</span>
        </Button>
      </div>
      <Button
        variant="destructive"
        size="sm"
        onClick={onUrgentAlert}
        className="gap-1.5 text-xs sm:text-sm font-semibold"
      >
        <AlertTriangle className="size-4" />
        {t(locale, "urgentAlert")}
      </Button>
    </div>
  )
}
