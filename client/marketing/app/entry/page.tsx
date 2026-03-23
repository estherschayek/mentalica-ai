"use client"

import { useState, useEffect } from "react"
import { Construction, Lock, ArrowRight, Brain, Globe, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { verifyAccessCode, type VerifyAccessCodeErrorCode } from "@/apis"
import { entryLanguages, entryTranslations, type LangCode } from "./translations"

const ERROR_CODE_MAP: Record<VerifyAccessCodeErrorCode, keyof typeof entryTranslations> = {
  invalid_code: "invalidCode",
  service_unavailable: "serviceUnavailable",
  connection_error: "connectionError",
}

export default function UnderConstruction() {
  const [lang, setLang] = useState<LangCode>("en")
  const [accessCode, setAccessCode] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isShaking, setIsShaking] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("mentalica_lang")
    if (stored && entryLanguages.some((l) => l.code === stored)) {
      setLang(stored as LangCode)
    }
  }, [])

  const changeLang = (code: LangCode) => {
    setLang(code)
    localStorage.setItem("mentalica_lang", code)
  }

  const t = entryTranslations
  const isRTL = entryLanguages.find((l) => l.code === lang)?.rtl ?? false
  const currentLangName = entryLanguages.find((l) => l.code === lang)?.name ?? "English"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    const result = await verifyAccessCode(accessCode)

    if (result.success) {
      window.location.href = "/"
      return
    }

    const translationKey = ERROR_CODE_MAP[result.errorCode]
    setError(t[translationKey][lang])
    setIsShaking(true)
    setTimeout(() => setIsShaking(false), 500)
    setIsLoading(false)
  }

  return (
    <div
      className="min-h-screen bg-purple-900 flex flex-col items-center justify-center p-6 relative overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-700/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Language Selector - Top Right */}
      <div className="absolute top-4 end-4 z-20">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 bg-purple-800/40 border-purple-500/40 text-purple-200 hover:bg-purple-700/50"
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">{currentLangName}</span>
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="max-h-80 overflow-y-auto bg-purple-900 border-purple-500/40">
            {entryLanguages.map((language) => (
              <DropdownMenuItem
                key={language.code}
                onClick={() => changeLang(language.code)}
                className={lang === language.code ? "bg-purple-700/50" : ""}
              >
                {language.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-lg">
        {/* Logo/Brand */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="p-3 bg-purple-700/50 rounded-2xl backdrop-blur-sm border border-purple-500/30">
            <Brain className="w-10 h-10 text-purple-200" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            {t.headline[lang]}
          </h1>
        </div>

        {/* Under Construction Icon */}
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-700/40 rounded-full backdrop-blur-sm border border-purple-400/30">
            <Construction className="w-10 h-10 text-purple-200" />
          </div>
        </div>

        {/* Main Message */}
        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4 text-balance">
          {t.mainMessage[lang]}
        </h2>
        <p className="text-purple-200/80 text-lg mb-10 leading-relaxed">
          {t.description[lang]}
        </p>

        {/* Team Access Section */}
        <div className="bg-purple-800/40 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/30">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Lock className="w-5 h-5 text-purple-300" />
            <span className="text-purple-200 font-medium">{t.teamAccess[lang]}</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className={`transition-transform ${isShaking ? "animate-shake" : ""}`}>
              <Input
                type="password"
                placeholder={t.enterAccessCode[lang]}
                value={accessCode}
                onChange={(e) => {
                  setAccessCode(e.target.value)
                  setError("")
                }}
                className="bg-purple-900/50 border-purple-500/40 text-white placeholder:text-purple-400/60 focus:border-purple-400 focus:ring-purple-400/30"
              />
            </div>

            {error && <p className="text-red-300 text-sm">{error}</p>}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-purple-600 hover:bg-purple-500 text-white border-0 transition-colors"
            >
              {isLoading ? t.verifying[lang] : t.accessSite[lang]}
              <ArrowRight className="w-4 h-4 ms-2" />
            </Button>
          </form>
        </div>

        {/* Footer */}
        <p className="mt-10 text-purple-400/60 text-sm">
          © {new Date().getFullYear()} Mentalica.AI • {t.footer[lang]}
        </p>
      </div>
    </div>
  )
}
