"use client"

import { Users, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FacilitatorDropdown } from "./facilitator-dropdown"
import { LanguageSwitcher } from "./language-switcher"
import type { GroupInfo } from "@/lib/mock-data"
import type { Locale } from "@/lib/i18n"
import { t } from "@/lib/i18n"

interface ChatHeaderProps {
  group: GroupInfo
  locale: Locale
  onLocaleChange: (locale: Locale) => void
  onOpenDetails: () => void
  onOpenRules: () => void
}

export function ChatHeader({ group, locale, onLocaleChange, onOpenDetails, onOpenRules }: ChatHeaderProps) {
  const onlineCount = group.members.filter((m) => m.isOnline).length

  return (
    <header className="flex items-center justify-between gap-2 bg-primary px-3 py-2.5 sm:px-5 sm:py-3 shadow-sm">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <FacilitatorDropdown facilitator={group.facilitator} locale={locale} />
        <div className="min-w-0">
          <h1 className="text-sm sm:text-base font-semibold text-primary-foreground truncate text-balance">
            {group.name}
          </h1>
          <p className="text-xs text-primary-foreground/70 truncate">
            {onlineCount} {t(locale, "onlineNow")}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={onOpenRules}
          className="gap-1.5 text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary/80"
        >
          <ShieldCheck className="size-4" />
          <span className="hidden sm:inline text-xs">{t(locale, "groupRules")}</span>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onOpenDetails}
          className="gap-1.5 text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary/80"
        >
          <Users className="size-4" />
          <span className="hidden sm:inline text-xs">{t(locale, "groupDetails")}</span>
        </Button>
        <LanguageSwitcher locale={locale} onLocaleChange={onLocaleChange} />
      </div>
    </header>
  )
}
