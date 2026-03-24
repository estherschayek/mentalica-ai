'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useLanguage } from '@/context/language-context'
import { translations, type TranslationKey } from '@/lib/i18n'
import type { TargetData } from './profile-accordion'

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

type AddTargetDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (target: TargetData) => void
  editingTarget?: TargetData | null
}

export function AddTargetDialog({ open, onOpenChange, onSave, editingTarget }: AddTargetDialogProps) {
  const { t, dir } = useLanguage()
  const [targetName, setTargetName] = useState('')

  useEffect(() => {
    if (editingTarget) setTargetName(editingTarget.name)
    else setTargetName('')
  }, [editingTarget, open])

  const handleSave = () => {
    if (!targetName.trim()) return
    const nameKey = findTranslationKey(targetName.trim())
    const newTarget: TargetData = {
      id: editingTarget?.id || `target-${Date.now()}`,
      name: targetName.trim(),
      nameKey,
      profiles: editingTarget?.profiles || [],
    }
    onSave(newTarget)
    setTargetName('')
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md" dir={dir}>
        <DialogHeader>
          <DialogTitle>{editingTarget ? t('edit') : t('addNewTarget')}</DialogTitle>
          <DialogDescription className="sr-only">{editingTarget ? t('edit') : t('addNewTarget')}</DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <div className="space-y-2">
            <Label htmlFor="target-name">{t('name')}</Label>
            <Input
              id="target-name"
              value={targetName}
              onChange={(e) => setTargetName(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSave() }}
              autoFocus
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>{t('cancel')}</Button>
          <Button onClick={handleSave} disabled={!targetName.trim()} className="bg-accent text-accent-foreground hover:bg-accent/90">
            {t('save')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
