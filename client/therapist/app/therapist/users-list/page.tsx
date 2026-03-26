"use client"

import { Suspense } from "react"
import { LanguageProvider } from "@/components/group-management-task/lib/users-list/language-context"
import { WaitingListPage } from "@/components/group-management-task/components/waiting-list/waiting-list-page"

function TherapistUsersListPageContent() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-7xl px-4 py-10">
          <WaitingListPage />
        </main>
      </div>
    </LanguageProvider>
  )
}

export default function TherapistUsersListPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <TherapistUsersListPageContent />
    </Suspense>
  )
}
