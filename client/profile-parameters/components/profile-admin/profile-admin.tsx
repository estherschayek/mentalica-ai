'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { Header } from './header'
import { Sidebar } from './sidebar'
import { ProfileAccordion, type TargetData } from './profile-accordion'
import { AddTargetDialog } from './add-target-dialog'
import { useLanguage } from '@/context/language-context'
import { cn } from '@/lib/utils'
import { getApiBaseUrl } from '@/lib/api'
import { findTranslationKey } from '@/lib/find-translation-key'
import { type TranslationKey } from '@/lib/i18n'

const API_BASE_URL = getApiBaseUrl()

async function requireOk(response: Response, fallback: string): Promise<void> {
  if (response.ok) return
  let detail = fallback
  try {
    const body = (await response.json()) as { message?: string; error?: string }
    if (body?.message) detail = String(body.message)
  } catch {
    // ignore
  }
  throw new Error(detail)
}

export function ProfileAdmin() {
  const { dir } = useLanguage()
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [searchQuery, setSearchQuery] = useState('')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('targets')
  const [targets, setTargets] = useState<TargetData[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingTarget, setEditingTarget] = useState<TargetData | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [actionError, setActionError] = useState<string | null>(null)
  const scoreSaveTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({})

  const loadTargets = useCallback(async () => {
    setLoadError(null)
    const response = await fetch(`${API_BASE_URL}/api/targets`, { cache: 'no-store' })
    await requireOk(response, 'Failed to load targets')
    const data = (await response.json()) as TargetData[]
    setTargets(data)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)
    loadTargets()
      .catch((err) => {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : 'Failed to load targets')
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [loadTargets])

  const runAndRefresh = async (fn: () => Promise<void>) => {
    setActionError(null)
    try {
      await fn()
      await loadTargets()
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Request failed')
    }
  }

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const handleAddTarget = () => {
    setEditingTarget(null)
    setIsAddDialogOpen(true)
  }

  const handleDeleteTarget = (targetId: string) => {
    void runAndRefresh(async () => {
      const response = await fetch(`${API_BASE_URL}/api/targets/${targetId}`, { method: 'DELETE' })
      await requireOk(response, 'Failed to delete target')
    })
  }

  const handleSaveTarget = async (target: TargetData) => {
    if (editingTarget) {
      const response = await fetch(`${API_BASE_URL}/api/targets/${target.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: target.name, nameKey: target.nameKey }),
      })
      await requireOk(response, 'Failed to update target')
    } else {
      const response = await fetch(`${API_BASE_URL}/api/targets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: target.id, name: target.name, nameKey: target.nameKey }),
      })
      await requireOk(response, 'Failed to create target')
    }
    setActionError(null)
    await loadTargets()
  }

  const handleAddProfile = (targetId: string, name: string, type: 'personal' | 'group') => {
    const nameKey: TranslationKey | undefined = findTranslationKey(name)
    void runAndRefresh(async () => {
      const response = await fetch(`${API_BASE_URL}/api/targets/${targetId}/profiles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, nameKey, type }),
      })
      await requireOk(response, 'Failed to create profile')
    })
  }

  const handleDeleteProfile = (_targetId: string, profileId: string) => {
    void runAndRefresh(async () => {
      const response = await fetch(`${API_BASE_URL}/api/profiles/${profileId}`, { method: 'DELETE' })
      await requireOk(response, 'Failed to delete profile')
    })
  }

  const handleAddContext = (_targetId: string, profileId: string, name: string) => {
    const nameKey: TranslationKey | undefined = findTranslationKey(name)
    void runAndRefresh(async () => {
      const response = await fetch(`${API_BASE_URL}/api/profiles/${profileId}/contexts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, nameKey }),
      })
      await requireOk(response, 'Failed to create context')
    })
  }

  const handleDeleteContext = (_targetId: string, _profileId: string, contextId: string) => {
    void runAndRefresh(async () => {
      const response = await fetch(`${API_BASE_URL}/api/contexts/${contextId}`, { method: 'DELETE' })
      await requireOk(response, 'Failed to delete context')
    })
  }

  const handleAddItem = (
    _targetId: string,
    _profileId: string,
    contextId: string,
    itemName: string
  ) => {
    const nameKey: TranslationKey | undefined = findTranslationKey(itemName)
    void runAndRefresh(async () => {
      const response = await fetch(`${API_BASE_URL}/api/contexts/${contextId}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: itemName, nameKey, score: 0 }),
      })
      await requireOk(response, 'Failed to create item')
    })
  }

  const handleDeleteItem = (
    _targetId: string,
    _profileId: string,
    _contextId: string,
    itemId: string
  ) => {
    void runAndRefresh(async () => {
      const response = await fetch(`${API_BASE_URL}/api/items/${itemId}`, { method: 'DELETE' })
      await requireOk(response, 'Failed to delete item')
    })
  }

  const handleUpdateScore = (
    _targetId: string,
    _profileId: string,
    _contextId: string,
    itemId: string,
    score: number
  ) => {
    const prev = scoreSaveTimers.current[itemId]
    if (prev) clearTimeout(prev)
    scoreSaveTimers.current[itemId] = setTimeout(() => {
      void runAndRefresh(async () => {
        const response = await fetch(`${API_BASE_URL}/api/items/${itemId}/score`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ score }),
        })
        await requireOk(response, 'Failed to update score')
      })
      delete scoreSaveTimers.current[itemId]
    }, 450)
  }

  return (
    <div className={cn('min-h-screen bg-background')} dir={dir}>
      <Header
        theme={theme}
        onThemeToggle={handleThemeToggle}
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
          <div className="mx-auto space-y-2">
            {isLoading ? (
              <p className="text-sm text-muted-foreground">Loading…</p>
            ) : null}
            {loadError ? (
              <p className="rounded-md border border-destructive/50 bg-destructive/5 px-3 py-2 text-sm text-destructive" role="alert">
                {loadError}
              </p>
            ) : null}
            {actionError ? (
              <p
                className="rounded-md border border-destructive/50 bg-destructive/5 px-3 py-2 text-sm text-destructive"
                role="alert"
              >
                {actionError}
              </p>
            ) : null}
            <ProfileAccordion
              targets={targets}
              searchQuery={searchQuery}
              onDeleteTarget={handleDeleteTarget}
              onAddProfile={handleAddProfile}
              onDeleteProfile={handleDeleteProfile}
              onAddContext={handleAddContext}
              onDeleteContext={handleDeleteContext}
              onAddItem={handleAddItem}
              onDeleteItem={handleDeleteItem}
              onUpdateScore={handleUpdateScore}
            />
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
