"use client"

import { useLanguage } from "@/contexts/language-context"
import { LanguageSwitcher } from "./language-switcher"
import { cn } from "@/lib/utils"

export function AdminPageHeader() {
  const { t, isRTL } = useLanguage()

  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-4 border-b"
      )}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <h1 className="text-2xl font-bold tracking-tight">{t("adminPrompts")}</h1>
      <LanguageSwitcher />
    </div>
  )
}
