"use client"

import { Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import { t } from "@/lib/i18n"

interface ChatbotBottomBarProps {
  locale: Locale
  onOpenGroups: () => void
}

export function ChatbotBottomBar({ locale, onOpenGroups }: ChatbotBottomBarProps) {
  return (
    <div className="flex items-center justify-center gap-2 border-t border-border bg-card px-3 py-2 sm:px-5">
      <Button
        variant="outline"
        size="sm"
        onClick={onOpenGroups}
        className="gap-1.5 text-xs sm:text-sm"
      >
        <Users className="size-4" />
        {t(locale, "myGroups")}
      </Button>
    </div>
  )
}
