'use client'

import { useState, useEffect } from 'react'
import { Header } from './header'
import { Sidebar } from './sidebar'
import { ProfileAccordion, type TargetData } from "@/components/profile-admin/profile-accordion"
import { AddTargetDialog } from './add-target-dialog'
import { useLanguage } from '@/context/language-context'
import { cn } from '@/lib/utils'
import { translations, type TranslationKey } from '@/lib/i18n'
import { apiUrl } from '@/lib/api-url'

const findTranslationKey = (value: string): string | undefined => {
  const normalizedValue = value.toLowerCase().trim()
  for (const langCode of Object.keys(translations)) {
    const langTranslations = translations[langCode as keyof typeof translations]
    for (const [key, translatedValue] of Object.entries(langTranslations)) {
      if (typeof translatedValue === 'string' && translatedValue.toLowerCase().trim() === normalizedValue) {
        return key as TranslationKey
      }
    }
  }
  return undefined
}

const initialTargets: TargetData[] = []
const API_BASE = apiUrl("/api/admin/profile-admin")

export function ProfileAdmin() {
  const { dir } = useLanguage()
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [searchQuery, setSearchQuery] = useState('')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('targets')
  const [targets, setTargets] = useState<TargetData[]>(initialTargets)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingTarget, setEditingTarget] = useState<TargetData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const fetchTree = async () => {
    try {
      const res = await fetch(`${API_BASE}/tree`, { cache: "no-store" })
      if (!res.ok) throw new Error("Failed to fetch profile tree")
      const data = (await res.json()) as TargetData[]
      setTargets(data)
    } catch (error) {
      console.error("Failed to load profile admin tree", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void fetchTree()
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2500)
    return () => clearTimeout(timer)
  }, [toast])

  const showSuccess = (message: string) => setToast({ type: "success", message })
  const showError = (message: string) => setToast({ type: "error", message })

  const handleAddTarget = () => {
    setEditingTarget(null)
    setIsAddDialogOpen(true)
  }

  const handleDeleteTarget = async (targetId: string) => {
    try {
      setSaving(true)
      const res = await fetch(`${API_BASE}/targets/${targetId}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete target")
      await fetchTree()
      showSuccess("Saved successfully")
    } catch (error) {
      console.error("Failed to delete target", error)
      showError("Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleSaveTarget = async (target: TargetData) => {
    try {
      setSaving(true)
      const res = await fetch(`${API_BASE}/targets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: target.name,
          nameKey: target.nameKey,
        }),
      })
      if (!res.ok) throw new Error("Failed to create target")
      await fetchTree()
      showSuccess("Saved successfully")
    } catch (error) {
      console.error("Failed to create target", error)
      showError("Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleAddProfile = async (targetId: string, name: string, type: 'personal' | 'group') => {
    const nameKey = findTranslationKey(name)
    try {
      setSaving(true)
      const res = await fetch(`${API_BASE}/profiles`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetId, name, nameKey, type }),
      })
      if (!res.ok) throw new Error("Failed to create profile")
      await fetchTree()
      showSuccess("Saved successfully")
    } catch (error) {
      console.error("Failed to create profile", error)
      showError("Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteProfile = async (_targetId: string, profileId: string) => {
    try {
      setSaving(true)
      const res = await fetch(`${API_BASE}/profiles/${profileId}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete profile")
      await fetchTree()
      showSuccess("Saved successfully")
    } catch (error) {
      console.error("Failed to delete profile", error)
      showError("Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleAddContext = async (_targetId: string, profileId: string, name: string) => {
    const nameKey = findTranslationKey(name)
    try {
      setSaving(true)
      const res = await fetch(`${API_BASE}/contexts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId, name, nameKey }),
      })
      if (!res.ok) throw new Error("Failed to create context")
      await fetchTree()
      showSuccess("Saved successfully")
    } catch (error) {
      console.error("Failed to create context", error)
      showError("Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteContext = async (_targetId: string, _profileId: string, contextId: string) => {
    try {
      setSaving(true)
      const res = await fetch(`${API_BASE}/contexts/${contextId}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete context")
      await fetchTree()
      showSuccess("Saved successfully")
    } catch (error) {
      console.error("Failed to delete context", error)
      showError("Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleAddItem = async (_targetId: string, _profileId: string, contextId: string, itemName: string) => {
    const nameKey = findTranslationKey(itemName)
    try {
      setSaving(true)
      const res = await fetch(`${API_BASE}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contextId, name: itemName, nameKey }),
      })
      if (!res.ok) throw new Error("Failed to create item")
      await fetchTree()
      showSuccess("Saved successfully")
    } catch (error) {
      console.error("Failed to create item", error)
      showError("Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteItem = async (_targetId: string, _profileId: string, _contextId: string, itemId: string) => {
    try {
      setSaving(true)
      const res = await fetch(`${API_BASE}/items/${itemId}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete item")
      await fetchTree()
      showSuccess("Saved successfully")
    } catch (error) {
      console.error("Failed to delete item", error)
      showError("Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleUpdateScore = async (_targetId: string, _profileId: string, _contextId: string, itemId: string, score: number) => {
    try {
      setSaving(true)
      const res = await fetch(`${API_BASE}/items/${itemId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ score }),
      })
      if (!res.ok) throw new Error("Failed to update item score")
      await fetchTree()
      showSuccess("Saved successfully")
    } catch (error) {
      console.error("Failed to update item score", error)
      showError("Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleUpdateTarget = async (targetId: string, name: string) => {
    const nameKey = findTranslationKey(name.trim())
    try {
      setSaving(true)
      const res = await fetch(`${API_BASE}/targets/${targetId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), nameKey }),
      })
      if (!res.ok) throw new Error("Failed to update target")
      await fetchTree()
      showSuccess("Saved successfully")
    } catch (error) {
      console.error("Failed to update target", error)
      showError("Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleUpdateProfile = async (profileId: string, name: string) => {
    const nameKey = findTranslationKey(name.trim())
    try {
      setSaving(true)
      const res = await fetch(`${API_BASE}/profiles/${profileId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), nameKey }),
      })
      if (!res.ok) throw new Error("Failed to update profile")
      await fetchTree()
      showSuccess("Saved successfully")
    } catch (error) {
      console.error("Failed to update profile", error)
      showError("Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleUpdateContext = async (contextId: string, name: string) => {
    const nameKey = findTranslationKey(name.trim())
    try {
      setSaving(true)
      const res = await fetch(`${API_BASE}/contexts/${contextId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), nameKey }),
      })
      if (!res.ok) throw new Error("Failed to update context")
      await fetchTree()
      showSuccess("Saved successfully")
    } catch (error) {
      console.error("Failed to update context", error)
      showError("Save failed")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className={cn("min-h-screen bg-background")} dir={dir}>
      {toast ? (
        <div
          className={cn(
            "fixed top-4 z-[70] rounded-md px-3 py-2 text-sm text-white shadow-lg",
            dir === "rtl" ? "left-4" : "right-4",
            toast.type === "success" ? "bg-emerald-600" : "bg-red-600"
          )}
        >
          {toast.message}
        </div>
      ) : null}

      <Header
        theme={theme}
        onThemeToggle={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddTarget={handleAddTarget}
        onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      <div className="flex justify-center">
        <Sidebar
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />

        <main className="w-full max-w-3xl p-4 md:p-6 lg:p-8">
          <div className="mx-auto">
            {loading ? (
              <div className="rounded-lg border border-dashed border-border p-6 text-center text-muted-foreground">
                Loading...
              </div>
            ) : (
              <div className={saving ? "opacity-70 pointer-events-none" : ""}>
                {saving ? (
                  <p className="mb-3 text-sm text-muted-foreground">Saving...</p>
                ) : null}
                <ProfileAccordion
                  targets={targets}
                  searchQuery={searchQuery}
                  onDeleteTarget={handleDeleteTarget}
                  onUpdateTarget={handleUpdateTarget}
                  onAddProfile={handleAddProfile}
                  onDeleteProfile={handleDeleteProfile}
                  onUpdateProfile={handleUpdateProfile}
                  onAddContext={handleAddContext}
                  onDeleteContext={handleDeleteContext}
                  onUpdateContext={handleUpdateContext}
                  onAddItem={handleAddItem}
                  onDeleteItem={handleDeleteItem}
                  onUpdateScore={handleUpdateScore}
                />
              </div>
            )}
          </div>
        </main>
      </div>

      <AddTargetDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onSave={handleSaveTarget}
        editingTarget={editingTarget}
      />
    </div>
  )
}
