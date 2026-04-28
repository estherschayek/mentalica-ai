"use client"

import { LanguageProvider } from "@/contexts/language-context"
import { AdminPrompts } from "@/components/admin-prompts/admin-prompts"
import { AdminPageHeader } from "@/components/admin-prompts/admin-page-header"

export default function AdminPromptsPage() {
  return (
    <LanguageProvider>
      <main className="min-h-screen bg-background text-foreground">
        <div className="container mx-auto px-4 py-6 max-w-4xl">
          <AdminPageHeader />
          <AdminPrompts />
        </div>
      </main>
    </LanguageProvider>
  )
}
