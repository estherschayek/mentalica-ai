'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useLanguage } from '@/context/language-context'
import { findTranslationKey } from '@/lib/find-translation-key'
import type { TargetData } from './profile-accordion'

type AddTargetDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (target: TargetData) => void | Promise<void>
  editingTarget?: TargetData | null
}

export function AddTargetDialog({ open, onOpenChange, onSave, editingTarget }: AddTargetDialogProps) {
  const { t, dir } = useLanguage()
  const [targetName, setTargetName] = useState('')
  const [saveError, setSaveError] = useState<string | null>(null)

  useEffect(() => {
    if (editingTarget) {
      setTargetName(editingTarget.name)
    } else {
      setTargetName('')
    }
    setSaveError(null)
  }, [editingTarget, open])

  const handleSave = async () => {
    if (!targetName.trim()) return
    setSaveError(null)
    const nameKey = findTranslationKey(targetName.trim())
    const newTarget: TargetData = {
      id: editingTarget?.id || `target-${Date.now()}`,
      name: targetName.trim(),
      nameKey,
      profiles: editingTarget?.profiles || [],
    }
    try {
      await Promise.resolve(onSave(newTarget))
      setTargetName('')
      onOpenChange(false)
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Save failed'
      setSaveError(message)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md" dir={dir}>
        <DialogHeader>
          <DialogTitle>{editingTarget ? t('edit') : t('addNewTarget')}</DialogTitle>
          <DialogDescription className="sr-only">
            {editingTarget ? t('edit') : t('addNewTarget')}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {saveError ? (
            <p className="mb-2 text-sm text-destructive" role="alert">
              {saveError}
            </p>
          ) : null}
          <div className="space-y-2">
            <Label htmlFor="target-name">{t('name')}</Label>
            <Input
              id="target-name"
              value={targetName}
              onChange={(e) => setTargetName(e.target.value)}
              placeholder=""
              onKeyDown={(e) => {
                if (e.key === 'Enter') void handleSave()
              }}
              autoFocus
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('cancel')}
          </Button>
          <Button
            onClick={() => void handleSave()}
            disabled={!targetName.trim()}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            {t('save')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
