"use client"

import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Languages } from "lucide-react"

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div className="flex items-center gap-2">
      <Languages className="size-4 text-muted-foreground" />
      <span className="text-sm text-muted-foreground">{t("language")}:</span>
      <div className="flex gap-1">
        <Button
          size="sm"
          variant={language === "en" ? "default" : "outline"}
          onClick={() => setLanguage("en")}
        >
          {t("english")}
        </Button>
        <Button
          size="sm"
          variant={language === "he" ? "default" : "outline"}
          onClick={() => setLanguage("he")}
        >
          {t("hebrew")}
        </Button>
      </div>
    </div>
  )
}
