'use client'

import { useState } from 'react'
import {
  Target,
  User,
  Layers,
  Grid3X3,
  ChevronRight,
  Trash2,
  Plus,
} from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import { useLanguage } from '@/context/language-context'
import { cn } from '@/lib/utils'
import { ConfirmDialog } from './confirm-dialog'

// Types
export type MatrixItem = {
  id: string
  name: string
  nameKey?: string // Translation key for name
  score: number
}

export type ContextData = {
  id: string
  name: string
  nameKey?: string // Translation key for name
  items: MatrixItem[]
}

export type ProfileData = {
  id: string
  type: 'personal' | 'group'
  name: string
  nameKey?: string // Translation key for name
  contexts: ContextData[]
}

export type TargetData = {
  id: string
  name: string
  nameKey?: string // Translation key for name
  profiles: ProfileData[]
}

// Helper to get translated name or fallback to raw name
const getTranslatedName = (name: string, nameKey: string | undefined, t: (key: string) => string): string => {
  if (nameKey) {
    const translated = t(nameKey)
    // If translation exists (not same as key), use it
    if (translated !== nameKey) {
      return translated
    }
  }
  return name
}

type ProfileAccordionProps = {
  targets: TargetData[]
  searchQuery: string
  onDeleteTarget: (targetId: string) => void
  onAddProfile: (targetId: string, name: string, type: 'personal' | 'group') => void
  onDeleteProfile: (targetId: string, profileId: string) => void
  onAddContext: (targetId: string, profileId: string, name: string) => void
  onDeleteContext: (targetId: string, profileId: string, contextId: string) => void
  onAddItem: (targetId: string, profileId: string, contextId: string, name: string) => void
  onDeleteItem: (targetId: string, profileId: string, contextId: string, itemId: string) => void
  onUpdateScore: (targetId: string, profileId: string, contextId: string, itemId: string, score: number) => void
}

export function ProfileAccordion({
  targets,
  searchQuery,
  onDeleteTarget,
  onAddProfile,
  onDeleteProfile,
  onAddContext,
  onDeleteContext,
  onAddItem,
  onDeleteItem,
  onUpdateScore,
}: ProfileAccordionProps) {
  const { t, dir } = useLanguage()
  const [openTargets, setOpenTargets] = useState<string[]>([])
  const [openProfiles, setOpenProfiles] = useState<string[]>([])
  const [openContexts, setOpenContexts] = useState<string[]>([])
  const [openMatrix, setOpenMatrix] = useState<string[]>([])

  // Input states
  const [newProfileName, setNewProfileName] = useState<Record<string, string>>({})
  const [newContextName, setNewContextName] = useState<Record<string, string>>({})
  const [newItemName, setNewItemName] = useState<Record<string, string>>({})

  // Delete confirmation state
  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean
    action: () => void
  }>({ open: false, action: () => {} })

  const filteredTargets = targets.filter((target) =>
    target.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (filteredTargets.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-lg">
        <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p className="font-medium">{t('noTargetsFound')}</p>
        <p className="text-sm mt-1">{t('createFirstTarget')}</p>
      </div>
    )
  }

  const openDeleteDialog = (action: () => void) => {
    setDeleteDialog({ open: true, action })
  }

  return (
    <div className="space-y-3" dir={dir}>
      <ConfirmDialog
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog({ ...deleteDialog, open })}
        onConfirm={() => {
          deleteDialog.action()
          setDeleteDialog({ open: false, action: () => {} })
        }}
      />

      {/* LEVEL 1: Targets */}
      <Accordion type="multiple" value={openTargets} onValueChange={setOpenTargets} className="space-y-3">
        {filteredTargets.map((target) => (
          <AccordionItem
            key={target.id}
            value={target.id}
            className="border border-border rounded-lg bg-card overflow-hidden"
          >
            <div className="flex items-center px-4 py-3 hover:bg-muted/50 transition-colors">
              <AccordionTrigger className="flex-1 hover:no-underline p-0 [&>svg]:hidden">
                <div className="flex items-center gap-3 flex-1">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <Target className="h-5 w-5 text-accent" />
                  </div>
<div className={cn("flex-1", dir === 'rtl' ? 'text-right' : 'text-left')}>
                                    <h3 className="font-semibold text-foreground">{getTranslatedName(target.name, target.nameKey, t)}</h3>
                                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform duration-200 [[data-state=open]_&]:rotate-90" />
                </div>
              </AccordionTrigger>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 ml-2 shrink-0 text-muted-foreground hover:text-destructive"
                onClick={() => openDeleteDialog(() => onDeleteTarget(target.id))}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <AccordionContent className="px-4 pb-4 pt-2 border-t border-border">
              {/* LEVEL 2: Profiles List */}
              <div className="space-y-2">
                {target.profiles.map((profile) => (
                  <Accordion key={profile.id} type="multiple" value={openProfiles} onValueChange={setOpenProfiles}>
                    <AccordionItem
                      key={profile.id}
                      value={profile.id}
                      className="border border-border rounded-lg bg-background overflow-hidden"
                    >
                      <div className="flex items-center px-4 py-2.5 hover:bg-muted/50 transition-colors">
                        <AccordionTrigger className="flex-1 hover:no-underline p-0 [&>svg]:hidden">
                          <div className="flex items-center gap-3 flex-1">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                              <User className="h-4 w-4 text-primary" />
                            </div>
<div className={cn("flex-1", dir === 'rtl' ? 'text-right' : 'text-left')}>
                                              <span className="font-medium text-foreground">{getTranslatedName(profile.name, profile.nameKey, t)}</span>
                                            </div>
                            <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform duration-200 [[data-state=open]_&]:rotate-90" />
                          </div>
                        </AccordionTrigger>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 ml-2 shrink-0 text-muted-foreground hover:text-destructive"
                          onClick={() => openDeleteDialog(() => onDeleteProfile(target.id, profile.id))}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <AccordionContent className="px-4 pb-3 pt-2 border-t border-border">
                        {/* LEVEL 3: Contexts List */}
                        {profile.contexts.length > 0 && (
                          <div className="space-y-2 mb-3">
                            {profile.contexts.map((context) => (
                              <div
                                key={context.id}
                                className="border border-border rounded-lg bg-muted/10 overflow-hidden"
                              >
                                <div className="flex items-center px-3 py-2">
                                  <div className="flex items-center gap-2 flex-1">
                                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-chart-3/10">
                                      <Layers className="h-3.5 w-3.5 text-chart-3" />
                                    </div>
<span className={cn("font-medium text-foreground text-sm flex-1", dir === 'rtl' ? 'text-right' : 'text-left')}>
                                                      {getTranslatedName(context.name, context.nameKey, t)}
                                                    </span>
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 text-muted-foreground hover:text-destructive"
                                    onClick={() => openDeleteDialog(() => onDeleteContext(target.id, profile.id, context.id))}
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </Button>
                                </div>

                                {/* LEVEL 4: Matrix Button */}
                                <Accordion type="multiple" value={openMatrix} onValueChange={setOpenMatrix}>
                                  <AccordionItem value={`matrix-${context.id}`} className="border-t border-border">
                                    <AccordionTrigger className="hover:no-underline px-3 py-2 hover:bg-muted/50 [&>svg]:hidden">
                                      <div className="flex items-center gap-2 flex-1">
                                        <Grid3X3 className="h-4 w-4 text-accent" />
                                        <span className="text-sm font-medium text-accent">{t('matrix')}</span>
                                        <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform duration-200 [[data-state=open]_&]:rotate-90 ml-auto" />
                                      </div>
                                    </AccordionTrigger>

                                    <AccordionContent className="px-3 pb-3 border-t border-border">
                                      {/* Matrix Table */}
                                      <div className="rounded-md border border-border overflow-hidden bg-background mt-2">
                                        <table className="w-full text-sm">
                                          <thead>
                                            <tr className="bg-muted">
                                              <th className={cn(
                                                "px-3 py-2 font-medium text-muted-foreground",
                                                dir === 'rtl' ? 'text-right' : 'text-left'
                                              )}>
                                                {t('name')}
                                              </th>
                                              <th className="px-3 py-2 text-center font-medium text-muted-foreground w-20">
                                                {t('score')}
                                              </th>
                                              <th className="px-2 py-2 w-10"></th>
                                            </tr>
                                          </thead>
                                          <tbody>
                                            {context.items.map((item, index) => (
                                              <tr
                                                key={item.id}
                                                className={cn(
                                                  "border-t border-border",
                                                  index % 2 === 0 ? 'bg-background' : 'bg-muted/20'
                                                )}
                                              >
<td className={cn(
                                                                  "px-3 py-2 text-foreground",
                                                                  dir === 'rtl' ? 'text-right' : 'text-left'
                                                                )}>
                                                                  {getTranslatedName(item.name, item.nameKey, t)}
                                                                </td>
                                                <td className="px-3 py-2 text-center">
                                                  <Input
                                                    type="number"
                                                    min={0}
                                                    max={10}
                                                    value={item.score || ''}
                                                    placeholder="-"
                                                    onChange={(e) => {
                                                      const value = e.target.value === '' ? 0 : parseInt(e.target.value)
                                                      const clampedValue = Math.min(10, Math.max(0, value))
                                                      onUpdateScore(target.id, profile.id, context.id, item.id, clampedValue)
                                                    }}
                                                    className="w-14 h-7 text-center mx-auto font-medium text-sm"
                                                  />
                                                </td>
                                                <td className="px-2 py-2 text-center">
                                                  <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-6 w-6 text-muted-foreground hover:text-destructive"
                                                    onClick={() => openDeleteDialog(() => onDeleteItem(target.id, profile.id, context.id, item.id))}
                                                  >
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                  </Button>
                                                </td>
                                              </tr>
                                            ))}
                                            {/* Add Item Row */}
                                            <tr className="border-t border-border bg-muted/10">
                                              <td className="px-3 py-2" colSpan={2}>
                                                <Input
                                                  value={newItemName[context.id] || ''}
                                                  onChange={(e) => setNewItemName({ ...newItemName, [context.id]: e.target.value })}
                                                  placeholder=""
                                                  className="h-7 text-sm"
                                                  onKeyDown={(e) => {
                                                    if (e.key === 'Enter' && (newItemName[context.id] || '').trim()) {
                                                      onAddItem(target.id, profile.id, context.id, newItemName[context.id].trim())
                                                      setNewItemName({ ...newItemName, [context.id]: '' })
                                                    }
                                                  }}
                                                />
                                              </td>
                                              <td className="px-2 py-2 text-center">
                                                <Button
                                                  variant="ghost"
                                                  size="icon"
                                                  className="h-6 w-6 text-accent"
                                                  disabled={!(newItemName[context.id] || '').trim()}
                                                  onClick={() => {
                                                    if ((newItemName[context.id] || '').trim()) {
                                                      onAddItem(target.id, profile.id, context.id, newItemName[context.id].trim())
                                                      setNewItemName({ ...newItemName, [context.id]: '' })
                                                    }
                                                  }}
                                                >
                                                  <Plus className="h-4 w-4" />
                                                </Button>
                                              </td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </div>
                                    </AccordionContent>
                                  </AccordionItem>
                                </Accordion>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Add Context Form (Level 3 input) - Always visible */}
                        <div className="flex items-center gap-2 p-2 bg-muted/30 rounded-lg border border-dashed border-border">
                          <Layers className="h-4 w-4 text-muted-foreground ml-1" />
                          <Input
                            value={newContextName[profile.id] || ''}
                            onChange={(e) => setNewContextName({ ...newContextName, [profile.id]: e.target.value })}
                            placeholder=""
                            className="flex-1 h-8 text-sm"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && (newContextName[profile.id] || '').trim()) {
                                onAddContext(target.id, profile.id, newContextName[profile.id].trim())
                                setNewContextName({ ...newContextName, [profile.id]: '' })
                              }
                            }}
                          />
                          <Button
                            size="sm"
                            variant="secondary"
                            className="h-8"
                            disabled={!(newContextName[profile.id] || '').trim()}
                            onClick={() => {
                              if ((newContextName[profile.id] || '').trim()) {
                                onAddContext(target.id, profile.id, newContextName[profile.id].trim())
                                setNewContextName({ ...newContextName, [profile.id]: '' })
                              }
                            }}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                ))}

                {/* Add Profile Form (Level 2 input) - Below existing profiles */}
                <div className="flex items-center gap-2 p-3 bg-muted/30 rounded-lg border border-dashed border-border">
                <User className="h-4 w-4 text-muted-foreground ml-1" />
                <Input
                  value={newProfileName[target.id] || ''}
                  onChange={(e) => setNewProfileName({ ...newProfileName, [target.id]: e.target.value })}
                  placeholder=""
                  className="flex-1 h-9"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (newProfileName[target.id] || '').trim()) {
                      onAddProfile(target.id, newProfileName[target.id].trim(), 'personal')
                      setNewProfileName({ ...newProfileName, [target.id]: '' })
                    }
                  }}
                />
                <Button
                  size="sm"
                  className="h-9"
                  disabled={!(newProfileName[target.id] || '').trim()}
                  onClick={() => {
                    if ((newProfileName[target.id] || '').trim()) {
                      onAddProfile(target.id, newProfileName[target.id].trim(), 'personal')
                      setNewProfileName({ ...newProfileName, [target.id]: '' })
                    }
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  {t('add')}
                </Button>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
