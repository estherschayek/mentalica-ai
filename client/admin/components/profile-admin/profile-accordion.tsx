'use client'

import { useState } from 'react'
import { Target, User, Layers, Grid3X3, ChevronRight, Trash2, Plus, Pencil, Check, X } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useLanguage } from '@/context/language-context'
import { cn } from '@/lib/utils'
import { ConfirmDialog } from './confirm-dialog'

export type MatrixItem = { id: string; name: string; nameKey?: string; score: number }
export type ContextData = { id: string; name: string; nameKey?: string; items: MatrixItem[] }
export type ProfileData = { id: string; type: 'personal' | 'group'; name: string; nameKey?: string; contexts: ContextData[] }
export type TargetData = { id: string; name: string; nameKey?: string; profiles: ProfileData[] }

type ProfileAccordionProps = {
  targets: TargetData[]
  searchQuery: string
  onDeleteTarget: (targetId: string) => void
  onUpdateTarget: (targetId: string, name: string) => void
  onAddProfile: (targetId: string, name: string, type: 'personal' | 'group') => void
  onDeleteProfile: (targetId: string, profileId: string) => void
  onUpdateProfile: (profileId: string, name: string) => void
  onAddContext: (targetId: string, profileId: string, name: string) => void
  onDeleteContext: (targetId: string, profileId: string, contextId: string) => void
  onUpdateContext: (contextId: string, name: string) => void
  onAddItem: (targetId: string, profileId: string, contextId: string, name: string) => void
  onDeleteItem: (targetId: string, profileId: string, contextId: string, itemId: string) => void
  onUpdateScore: (targetId: string, profileId: string, contextId: string, itemId: string, score: number) => void
}

const getTranslatedName = (name: string, _nameKey: string | undefined) => name

export function ProfileAccordion({
  targets,
  searchQuery,
  onDeleteTarget,
  onUpdateTarget,
  onAddProfile,
  onDeleteProfile,
  onUpdateProfile,
  onAddContext,
  onDeleteContext,
  onUpdateContext,
  onAddItem,
  onDeleteItem,
  onUpdateScore,
}: ProfileAccordionProps) {
  const { t, dir } = useLanguage()
  const [openTargets, setOpenTargets] = useState<string[]>([])
  const [openProfiles, setOpenProfiles] = useState<string[]>([])
  const [openMatrix, setOpenMatrix] = useState<string[]>([])
  const [newProfileName, setNewProfileName] = useState<Record<string, string>>({})
  const [newContextName, setNewContextName] = useState<Record<string, string>>({})
  const [newItemName, setNewItemName] = useState<Record<string, string>>({})
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; action: () => void }>({ open: false, action: () => {} })
  const [editingTargetId, setEditingTargetId] = useState<string | null>(null)
  const [editingTargetName, setEditingTargetName] = useState('')
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null)
  const [editingProfileName, setEditingProfileName] = useState('')
  const [editingContextId, setEditingContextId] = useState<string | null>(null)
  const [editingContextName, setEditingContextName] = useState('')

  const filteredTargets = targets.filter((target) => target.name.toLowerCase().includes(searchQuery.toLowerCase()))
  if (filteredTargets.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-lg">
        <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p className="font-medium">{t('noTargetsFound')}</p>
        <p className="text-sm mt-1">{t('createFirstTarget')}</p>
      </div>
    )
  }

  return (
    <div className="space-y-3" dir={dir}>
      <ConfirmDialog
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog({ ...deleteDialog, open })}
        onConfirm={() => { deleteDialog.action(); setDeleteDialog({ open: false, action: () => {} }) }}
      />

      <Accordion type="multiple" value={openTargets} onValueChange={setOpenTargets} className="space-y-3">
        {filteredTargets.map((target) => (
          <AccordionItem key={target.id} value={target.id} className="border border-border rounded-lg bg-card overflow-hidden last:border-b">
            <div className="flex items-center px-4 py-3 hover:bg-muted/50 transition-colors">
              <AccordionTrigger className="flex-1 hover:no-underline p-0 [&>svg]:hidden">
                <div className="flex items-center gap-3 flex-1">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10"><Target className="h-5 w-5 text-accent" /></div>
                  <div className={cn("flex-1", dir === 'rtl' ? 'text-right' : 'text-left')}>
                    {editingTargetId === target.id ? (
                      <Input
                        value={editingTargetName}
                        onChange={(e) => setEditingTargetName(e.target.value)}
                        className="h-8"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && editingTargetName.trim() && editingTargetName.trim() !== target.name) {
                            onUpdateTarget(target.id, editingTargetName.trim())
                            setEditingTargetId(null)
                          }
                        }}
                      />
                    ) : (
                      <h3 className="font-semibold text-foreground">{getTranslatedName(target.name, target.nameKey)}</h3>
                    )}
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform duration-200 [[data-state=open]_&]:rotate-90" />
                </div>
              </AccordionTrigger>
              <div className="ml-2 flex items-center gap-1 shrink-0">
                {editingTargetId === target.id ? (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-emerald-600"
                      onClick={() => {
                        if (!editingTargetName.trim() || editingTargetName.trim() === target.name) return
                        onUpdateTarget(target.id, editingTargetName.trim())
                        setEditingTargetId(null)
                      }}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground"
                      onClick={() => {
                        setEditingTargetId(null)
                        setEditingTargetName('')
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-blue-600"
                    onClick={() => {
                      setEditingTargetId(target.id)
                      setEditingTargetName(target.name)
                    }}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                )}
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => setDeleteDialog({ open: true, action: () => onDeleteTarget(target.id) })}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <AccordionContent className="px-4 pb-4 pt-2 border-t border-border">
              <div className="space-y-2">
                {target.profiles.map((profile) => (
                  <Accordion key={profile.id} type="multiple" value={openProfiles} onValueChange={setOpenProfiles}>
                    <AccordionItem value={profile.id} className="border border-border rounded-lg bg-background overflow-hidden last:border-b">
                      <div className="flex items-center px-4 py-2.5 hover:bg-muted/50 transition-colors">
                        <AccordionTrigger className="flex-1 hover:no-underline p-0 [&>svg]:hidden">
                          <div className="flex items-center gap-3 flex-1">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10"><User className="h-4 w-4 text-primary" /></div>
                            <div className={cn("flex-1", dir === 'rtl' ? 'text-right' : 'text-left')}>
                              {editingProfileId === profile.id ? (
                                <Input
                                  value={editingProfileName}
                                  onChange={(e) => setEditingProfileName(e.target.value)}
                                  className="h-8"
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' && editingProfileName.trim() && editingProfileName.trim() !== profile.name) {
                                      onUpdateProfile(profile.id, editingProfileName.trim())
                                      setEditingProfileId(null)
                                    }
                                  }}
                                />
                              ) : (
                                <span className="font-medium text-foreground">{getTranslatedName(profile.name, profile.nameKey)}</span>
                              )}
                            </div>
                            <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform duration-200 [[data-state=open]_&]:rotate-90" />
                          </div>
                        </AccordionTrigger>
                        <div className="ml-2 flex items-center gap-1 shrink-0">
                          {editingProfileId === profile.id ? (
                            <>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-emerald-600"
                                onClick={() => {
                                  if (!editingProfileName.trim() || editingProfileName.trim() === profile.name) return
                                  onUpdateProfile(profile.id, editingProfileName.trim())
                                  setEditingProfileId(null)
                                }}
                              >
                                <Check className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-muted-foreground"
                                onClick={() => {
                                  setEditingProfileId(null)
                                  setEditingProfileName('')
                                }}
                              >
                                <X className="h-3.5 w-3.5" />
                              </Button>
                            </>
                          ) : (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 text-muted-foreground hover:text-blue-600"
                              onClick={() => {
                                setEditingProfileId(profile.id)
                                setEditingProfileName(profile.name)
                              }}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </Button>
                          )}
                          <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => setDeleteDialog({ open: true, action: () => onDeleteProfile(target.id, profile.id) })}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <AccordionContent className="px-4 pb-3 pt-2 border-t border-border">
                        {profile.contexts.map((context) => (
                          <div key={context.id} className="border border-border rounded-lg bg-muted/10 overflow-hidden mb-2">
                            <div className="flex items-center px-3 py-2">
                              <div className="flex items-center gap-2 flex-1">
                                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-chart-3/10"><Layers className="h-3.5 w-3.5 text-chart-3" /></div>
                                {editingContextId === context.id ? (
                                  <Input
                                    value={editingContextName}
                                    onChange={(e) => setEditingContextName(e.target.value)}
                                    className="h-8 flex-1"
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' && editingContextName.trim() && editingContextName.trim() !== context.name) {
                                        onUpdateContext(context.id, editingContextName.trim())
                                        setEditingContextId(null)
                                      }
                                    }}
                                  />
                                ) : (
                                  <span className={cn("font-medium text-foreground text-sm flex-1", dir === 'rtl' ? 'text-right' : 'text-left')}>{getTranslatedName(context.name, context.nameKey)}</span>
                                )}
                              </div>
                              <div className="flex items-center gap-1">
                                {editingContextId === context.id ? (
                                  <>
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className="h-6 w-6 text-emerald-600"
                                      onClick={() => {
                                        if (!editingContextName.trim() || editingContextName.trim() === context.name) return
                                        onUpdateContext(context.id, editingContextName.trim())
                                        setEditingContextId(null)
                                      }}
                                    >
                                      <Check className="h-3.5 w-3.5" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className="h-6 w-6 text-muted-foreground"
                                      onClick={() => {
                                        setEditingContextId(null)
                                        setEditingContextName('')
                                      }}
                                    >
                                      <X className="h-3.5 w-3.5" />
                                    </Button>
                                  </>
                                ) : (
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 text-muted-foreground hover:text-blue-600"
                                    onClick={() => {
                                      setEditingContextId(context.id)
                                      setEditingContextName(context.name)
                                    }}
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                  </Button>
                                )}
                                <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive" onClick={() => setDeleteDialog({ open: true, action: () => onDeleteContext(target.id, profile.id, context.id) })}>
                                  <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                              </div>
                            </div>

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
                                  <div className="rounded-md border border-border overflow-hidden bg-background mt-2">
                                    <table className="w-full text-sm">
                                      <thead><tr className="bg-muted"><th className={cn("px-3 py-2", dir === 'rtl' ? 'text-right' : 'text-left')}>{t('name')}</th><th className="px-3 py-2 text-center w-20">{t('score')}</th><th className="px-2 py-2 w-10" /></tr></thead>
                                      <tbody>
                                        {context.items.map((item) => (
                                          <tr key={item.id} className="border-t border-border">
                                            <td className={cn("px-3 py-2", dir === 'rtl' ? 'text-right' : 'text-left')}>{getTranslatedName(item.name, item.nameKey)}</td>
                                            <td className="px-3 py-2 text-center">
                                              <Input type="number" min={0} max={10} value={item.score || ''} onChange={(e) => onUpdateScore(target.id, profile.id, context.id, item.id, Math.min(10, Math.max(0, Number(e.target.value || 0))))} className="w-14 h-7 text-center mx-auto font-medium text-sm" />
                                            </td>
                                            <td className="px-2 py-2 text-center">
                                              <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive" onClick={() => setDeleteDialog({ open: true, action: () => onDeleteItem(target.id, profile.id, context.id, item.id) })}><Trash2 className="h-3.5 w-3.5" /></Button>
                                            </td>
                                          </tr>
                                        ))}
                                        <tr className="border-t border-border bg-muted/10">
                                          <td className="px-3 py-2" colSpan={2}>
                                            <Input value={newItemName[context.id] || ''} onChange={(e) => setNewItemName({ ...newItemName, [context.id]: e.target.value })} className="h-7 text-sm" />
                                          </td>
                                          <td className="px-2 py-2 text-center">
                                            <Button variant="ghost" size="icon" className="h-6 w-6 text-accent" disabled={!(newItemName[context.id] || '').trim()} onClick={() => { if ((newItemName[context.id] || '').trim()) { onAddItem(target.id, profile.id, context.id, newItemName[context.id].trim()); setNewItemName({ ...newItemName, [context.id]: '' }) } }}>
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

                        <div className="flex items-center gap-2 p-2 bg-muted/30 rounded-lg border border-dashed border-border">
                          <Layers className="h-4 w-4 text-muted-foreground ml-1" />
                          <Input value={newContextName[profile.id] || ''} onChange={(e) => setNewContextName({ ...newContextName, [profile.id]: e.target.value })} className="flex-1 h-8 text-sm" />
                          <Button size="sm" variant="secondary" className="h-8" disabled={!(newContextName[profile.id] || '').trim()} onClick={() => { if ((newContextName[profile.id] || '').trim()) { onAddContext(target.id, profile.id, newContextName[profile.id].trim()); setNewContextName({ ...newContextName, [profile.id]: '' }) } }}>
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                ))}

                <div className="flex items-center gap-2 p-3 bg-muted/30 rounded-lg border border-dashed border-border">
                  <User className="h-4 w-4 text-muted-foreground ml-1" />
                  <Input value={newProfileName[target.id] || ''} onChange={(e) => setNewProfileName({ ...newProfileName, [target.id]: e.target.value })} className="flex-1 h-9" />
                  <Button size="sm" className="h-9" disabled={!(newProfileName[target.id] || '').trim()} onClick={() => { if ((newProfileName[target.id] || '').trim()) { onAddProfile(target.id, newProfileName[target.id].trim(), 'personal'); setNewProfileName({ ...newProfileName, [target.id]: '' }) } }}>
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
