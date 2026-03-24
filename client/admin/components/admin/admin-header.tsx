"use client"

import { ArrowLeft, ArrowRight, Clock, Globe, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { useLanguage, Language } from "@/lib/translations"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface AdminHeaderProps {
  lastUpdated: Date
}

export function AdminHeader({ lastUpdated }: AdminHeaderProps) {
  const router = useRouter()
  const { language, setLanguage, t, isRTL } = useLanguage()
  const [formattedDateTime, setFormattedDateTime] = useState<string>("")

  useEffect(() => {
    const locale = language === "he" ? "he-IL" : "en-US"
    const date = lastUpdated.toLocaleDateString(locale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
    const time = lastUpdated.toLocaleTimeString(locale, {
      hour: "2-digit",
      minute: "2-digit",
    })
    setFormattedDateTime(`${date} ${t.at} ${time}`)
  }, [lastUpdated, language, t.at])

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: "en", label: "English", flag: "🇺🇸" },
    { code: "he", label: "עברית", flag: "🇮🇱" },
  ]

  const ArrowIcon = isRTL ? ArrowRight : ArrowLeft

  return (
    <header className="sticky top-0 z-50 w-full border-b border-teal-700 bg-gradient-to-r from-teal-600 to-teal-500 shadow-md rtl:text-right">
      <div className="container mx-auto px-4 py-4">
        <div className={`flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${isRTL ? "sm:flex-row-reverse" : ""}`}>
          <div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className={`gap-2 text-teal-100 hover:text-white hover:bg-teal-700/50 ${isRTL ? "flex-row-reverse" : ""}`}
            >
              <ArrowIcon className="size-4" />
              <span className="hidden sm:inline">{t.back}</span>
            </Button>
            <div className="h-6 w-px bg-teal-400/50" />
            <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {t.mentalicaAdministration}
            </h1>
          </div>
          <div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 border-teal-400/50 bg-teal-700/30 text-white hover:bg-teal-700/50 hover:text-white"
                >
                  <Globe className="size-4" />
                  <span>{languages.find(l => l.code === language)?.flag}</span>
                  <span className="hidden sm:inline">
                    {languages.find(l => l.code === language)?.label}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align={isRTL ? "start" : "end"} className="bg-card border-border">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`cursor-pointer ${language === lang.code ? "bg-secondary" : ""}`}
                  >
                    <span className="me-2">{lang.flag}</span>
                    {lang.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Last Updated */}
            <div className={`flex items-center gap-2 text-sm text-teal-100 ${isRTL ? "flex-row-reverse" : ""}`}>
              <Clock className="size-4" />
              <span>{t.lastUpdated}</span>
              <span className="font-medium text-white">
                {formattedDateTime || t.loading}
              </span>
            </div>
          </div>
        </div>

        {/* Second Line: Menu Buttons */}
        <div
          className={`flex items-center gap-2 mt-3 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.localStorage.setItem("adminLanguage", language)
              }
              router.push(`/profile-admin?lang=${language}`)
            }}
            className="gap-2 border-teal-400/50 bg-teal-700/30 text-white hover:bg-teal-700/50 hover:text-white text-xs px-2 py-1 h-7"
          >
            <User className="size-3" />
            {t.profileAdmin}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-2 border-teal-400/50 bg-teal-700/30 text-white hover:bg-teal-700/50 hover:text-white text-xs px-2 py-1 h-7"
          >
            <Menu className="size-3" />
            {t.menu2}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-2 border-teal-400/50 bg-teal-700/30 text-white hover:bg-teal-700/50 hover:text-white text-xs px-2 py-1 h-7"
          >
            <Menu className="size-3" />
            {t.menu3}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-2 border-teal-400/50 bg-teal-700/30 text-white hover:bg-teal-700/50 hover:text-white text-xs px-2 py-1 h-7"
          >
            <Menu className="size-3" />
            {t.menu4}
          </Button>
        </div>
      </div>
    </header>
  )
}
