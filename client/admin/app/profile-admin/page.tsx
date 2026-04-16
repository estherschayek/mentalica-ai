"use client"

import { Suspense, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { ProfileAdmin } from "@/components/profile-admin/profile-admin"
import { LanguageProvider, useLanguage } from "@/context/language-context"

function ProfileAdminContent() {
  const searchParams = useSearchParams()
  const { setLanguage } = useLanguage()

  useEffect(() => {
    const lang = searchParams.get("lang")
    if (lang === "he" || lang === "en") {
      setLanguage(lang)
      if (typeof window !== "undefined") {
        window.localStorage.setItem("adminLanguage", lang)
      }
    }
  }, [searchParams, setLanguage])

  return <ProfileAdmin />
}

export default function ProfileAdminPage() {
  return (
    <LanguageProvider>
      <Suspense fallback={<div className="flex min-h-[40vh] items-center justify-center text-sm text-muted-foreground">Loading…</div>}>
        <ProfileAdminContent />
      </Suspense>
    </LanguageProvider>
  )
}
