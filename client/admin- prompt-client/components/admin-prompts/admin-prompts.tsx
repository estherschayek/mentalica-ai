"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { PromptGroup } from "@/types/prompts"
import {
  createPrompt,
  createPromptGroup,
  getPromptGroups,
  updatePrompt,
  updatePromptGroup,
} from "@/lib/api/prompt-groups"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  ChevronDown,
  ChevronRight,
  Plus,
  Pencil,
  X,
  Check,
  Ban,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

export function AdminPrompts() {
  const { t, isRTL } = useLanguage()
  const [groups, setGroups] = useState<PromptGroup[]>([])
  const [openGroups, setOpenGroups] = useState<string[]>([])
  const [openPrompts, setOpenPrompts] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [editingItem, setEditingItem] = useState<{
    type: "group" | "promptName" | "promptContent"
    id: string
    value: string
  } | null>(null)
  const [newGroupName, setNewGroupName] = useState("")
  const [addingPromptToGroup, setAddingPromptToGroup] = useState<string | null>(null)
  const [newPromptName, setNewPromptName] = useState("")
  const [newPromptContent, setNewPromptContent] = useState("")
  const [cancelConfirm, setCancelConfirm] = useState<{
    type: "group" | "prompt"
    groupId: string
    promptId?: string
    isCancelled: boolean
  } | null>(null)

  useEffect(() => {
    let isMounted = true

    async function loadGroups() {
      try {
        setIsLoading(true)
        setError(null)
        const data = await getPromptGroups()

        if (!isMounted) return

        setGroups(data)
        setOpenGroups(data[0]?.id ? [data[0].id] : [])
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Failed to load prompts")
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadGroups()

    return () => {
      isMounted = false
    }
  }, [])

  const toggleGroup = (groupId: string) => {
    setOpenGroups((prev) =>
      prev.includes(groupId)
        ? prev.filter((id) => id !== groupId)
        : [...prev, groupId]
    )
  }

  const togglePrompt = (promptId: string) => {
    setOpenPrompts((prev) =>
      prev.includes(promptId)
        ? prev.filter((id) => id !== promptId)
        : [...prev, promptId]
    )
  }

  const startEditing = (
    type: "group" | "promptName" | "promptContent",
    id: string,
    currentValue: string
  ) => {
    setEditingItem({ type, id, value: currentValue })
  }

  const cancelEditing = () => {
    setEditingItem(null)
  }

  const saveEditing = async () => {
    if (!editingItem) return
    const value = editingItem.value.trim()
    if (!value) return

    try {
      setIsSaving(true)
      setError(null)

      if (editingItem.type === "group") {
        const updatedGroup = await updatePromptGroup(editingItem.id, { name: value })
        setGroups((prev) =>
          prev.map((group) => (group.id === updatedGroup.id ? updatedGroup : group))
        )
      } else {
        const updatedPrompt = await updatePrompt(
          editingItem.id,
          editingItem.type === "promptName" ? { name: value } : { content: value }
        )
        setGroups((prev) =>
          prev.map((group) => ({
            ...group,
            prompts: group.prompts.map((prompt) =>
              prompt.id === updatedPrompt.id ? updatedPrompt : prompt
            ),
          }))
        )
      }

      setEditingItem(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save changes")
    } finally {
      setIsSaving(false)
    }
  }

  const openCancelConfirm = (
    type: "group" | "prompt",
    groupId: string,
    promptId?: string
  ) => {
    // Find if item is currently cancelled
    const group = groups.find((g) => g.id === groupId)
    let isCancelled = false
    if (type === "group" && group) {
      isCancelled = group.isCancelled
    } else if (type === "prompt" && group) {
      const prompt = group.prompts.find((p) => p.id === promptId)
      isCancelled = prompt?.isCancelled || false
    }
    setCancelConfirm({ type, groupId, promptId, isCancelled })
  }

  const confirmToggleCancel = async () => {
    if (!cancelConfirm) return
    const { type, groupId, promptId } = cancelConfirm

    try {
      setIsSaving(true)
      setError(null)

      if (type === "group") {
        const group = groups.find((item) => item.id === groupId)
        if (!group) return
        const updatedGroup = await updatePromptGroup(groupId, {
          isCancelled: !group.isCancelled,
        })
        setGroups((prev) =>
          prev.map((item) => (item.id === updatedGroup.id ? updatedGroup : item))
        )
      } else if (promptId) {
        const prompt = groups
          .find((group) => group.id === groupId)
          ?.prompts.find((item) => item.id === promptId)
        if (!prompt) return
        const updatedPrompt = await updatePrompt(promptId, {
          isCancelled: !prompt.isCancelled,
        })
        setGroups((prev) =>
          prev.map((group) =>
            group.id !== groupId
              ? group
              : {
                  ...group,
                  prompts: group.prompts.map((item) =>
                    item.id === updatedPrompt.id ? updatedPrompt : item
                  ),
                }
          )
        )
      }

      setCancelConfirm(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status")
    } finally {
      setIsSaving(false)
    }
  }

  const addGroup = async () => {
    if (!newGroupName.trim()) return

    try {
      setIsSaving(true)
      setError(null)
      const newGroup = await createPromptGroup({ name: newGroupName.trim() })
      setGroups((prev) => [...prev, newGroup])
      setOpenGroups((prev) => [...prev, newGroup.id])
      setNewGroupName("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add group")
    } finally {
      setIsSaving(false)
    }
  }

  const addPrompt = async (groupId: string) => {
    if (!newPromptName.trim() || !newPromptContent.trim()) return

    try {
      setIsSaving(true)
      setError(null)
      const newPrompt = await createPrompt(groupId, {
        name: newPromptName.trim(),
        content: newPromptContent.trim(),
      })
      setGroups((prev) =>
        prev.map((group) =>
          group.id === groupId
            ? { ...group, prompts: [...group.prompts, newPrompt] }
            : group
        )
      )
      setOpenPrompts((prev) => [...prev, newPrompt.id])
      setNewPromptName("")
      setNewPromptContent("")
      setAddingPromptToGroup(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add prompt")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className={cn("space-y-4", isRTL && "rtl")} dir={isRTL ? "rtl" : "ltr"}>
      {error && (
        <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </div>
      )}

      {isLoading && (
        <p className="text-sm text-muted-foreground">
          Loading prompts...
        </p>
      )}

      {/* Add Group Section */}
      <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
        <Input
          placeholder={t("enterGroupName")}
          value={newGroupName}
          onChange={(e) => setNewGroupName(e.target.value)}
          className="flex-1 sm:max-w-xs"
          onKeyDown={(e) => e.key === "Enter" && addGroup()}
          disabled={isLoading || isSaving}
        />
        <Button
          onClick={addGroup}
          size="sm"
          className="shrink-0"
          disabled={isLoading || isSaving || !newGroupName.trim()}
        >
          <Plus className="size-4" />
          {t("addGroup")}
        </Button>
      </div>

      {/* Groups List */}
      <div className="space-y-3">
        {groups.map((group) => (
          <div
            key={group.id}
            className={cn(
              "border rounded-lg overflow-hidden shadow-sm",
              group.isCancelled && "opacity-60 bg-muted"
            )}
          >
            <Collapsible
              open={openGroups.includes(group.id)}
              onOpenChange={() => toggleGroup(group.id)}
            >
              {/* Level 1: Group - Entire row clickable */}
              <CollapsibleTrigger asChild>
                <div
                  className={cn(
                    "flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-secondary/50 cursor-pointer hover:bg-secondary/70 transition-colors",
                    "select-none"
                  )}
                  role="button"
                  tabIndex={0}
                >
                  {openGroups.includes(group.id) ? (
                    <ChevronDown className="size-5 shrink-0 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
                  )}

                  <Badge variant="outline" className="font-mono min-w-[2.5rem] justify-center text-sm shrink-0">
                    {group.number}
                  </Badge>

                  {editingItem?.type === "group" && editingItem.id === group.id ? (
                    <div
                      className="flex items-center gap-2 flex-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Input
                        value={editingItem.value}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, value: e.target.value })
                        }
                        className="flex-1"
                        autoFocus
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => {
                          e.stopPropagation()
                          if (e.key === "Enter") saveEditing()
                          if (e.key === "Escape") cancelEditing()
                        }}
                      />
                      <Button
                        size="icon-sm"
                        variant="secondary"
                        onClick={(e) => {
                          e.stopPropagation()
                          saveEditing()
                        }}
                      >
                        <Check className="size-4 text-green-600" />
                      </Button>
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation()
                          cancelEditing()
                        }}
                      >
                        <X className="size-4 text-destructive" />
                      </Button>
                    </div>
                  ) : (
                    <>
                      <span
                        className={cn(
                          "font-semibold flex-1 text-sm sm:text-base",
                          group.isCancelled && "line-through"
                        )}
                      >
                        {group.name}
                      </span>
                      {group.isCancelled && (
                        <Badge variant="destructive" className="text-xs shrink-0">
                          {t("cancelled")}
                        </Badge>
                      )}
                      <div className="flex gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <Button
                          size="icon-sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation()
                            startEditing("group", group.id, group.name)
                          }}
                          title={t("update")}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          size="icon-sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation()
                            openCancelConfirm("group", group.id)
                          }}
                          title={t("cancel")}
                        >
                          <Ban className="size-4" />
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <div className={cn("p-3 sm:p-4 space-y-3", isRTL ? "sm:pr-10" : "sm:pl-10")}>
                  {/* Add Prompt Form */}
                  {addingPromptToGroup === group.id ? (
                    <div className="border rounded-md p-3 space-y-3 bg-accent/20">
                      <Input
                        placeholder={t("enterPromptName")}
                        value={newPromptName}
                        onChange={(e) => setNewPromptName(e.target.value)}
                        autoFocus
                      />
                      <Textarea
                        placeholder={t("enterPromptContent")}
                        value={newPromptContent}
                        onChange={(e) => setNewPromptContent(e.target.value)}
                        className="min-h-[80px]"
                      />
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => addPrompt(group.id)}
                          disabled={!newPromptName.trim() || !newPromptContent.trim()}
                        >
                          <Check className="size-4" />
                          {t("add")}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setAddingPromptToGroup(null)
                            setNewPromptName("")
                            setNewPromptContent("")
                          }}
                        >
                          <X className="size-4" />
                          {t("cancel")}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setAddingPromptToGroup(group.id)}
                    >
                      <Plus className="size-4" />
                      {t("addPrompt")}
                    </Button>
                  )}

                  {/* Prompts List */}
                  {group.prompts.map((prompt) => (
                    <div
                      key={prompt.id}
                      className={cn(
                        "border rounded-md overflow-hidden",
                        prompt.isCancelled && "opacity-60 bg-muted"
                      )}
                    >
                      <Collapsible
                        open={openPrompts.includes(prompt.id)}
                        onOpenChange={() => togglePrompt(prompt.id)}
                      >
                        {/* Level 2: Prompt Name - Entire row clickable */}
                        <CollapsibleTrigger asChild>
                          <div
                            className={cn(
                              "flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-accent/30 cursor-pointer hover:bg-accent/50 transition-colors",
                              "select-none"
                            )}
                            role="button"
                            tabIndex={0}
                          >
                            {openPrompts.includes(prompt.id) ? (
                              <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
                            ) : (
                              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                            )}

                            <Badge
                              variant="secondary"
                              className="font-mono min-w-[3rem] justify-center text-xs sm:text-sm shrink-0"
                            >
                              {prompt.number}
                            </Badge>

                            {editingItem?.type === "promptName" &&
                            editingItem.id === prompt.id ? (
                              <div
                                className="flex items-center gap-2 flex-1"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Input
                                  value={editingItem.value}
                                  onChange={(e) =>
                                    setEditingItem({
                                      ...editingItem,
                                      value: e.target.value,
                                    })
                                  }
                                  className="flex-1"
                                  autoFocus
                                  onClick={(e) => e.stopPropagation()}
                                  onKeyDown={(e) => {
                                    e.stopPropagation()
                                    if (e.key === "Enter") saveEditing()
                                    if (e.key === "Escape") cancelEditing()
                                  }}
                                />
                                <Button
                                  size="icon-sm"
                                  variant="secondary"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    saveEditing()
                                  }}
                                >
                                  <Check className="size-4 text-green-600" />
                                </Button>
                                <Button
                                  size="icon-sm"
                                  variant="ghost"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    cancelEditing()
                                  }}
                                >
                                  <X className="size-4 text-destructive" />
                                </Button>
                              </div>
                            ) : (
                              <>
                                <span
                                  className={cn(
                                    "font-medium flex-1 text-sm",
                                    prompt.isCancelled && "line-through"
                                  )}
                                >
                                  {prompt.name}
                                </span>
                                {prompt.isCancelled && (
                                  <Badge variant="destructive" className="text-xs shrink-0">
                                    {t("cancelled")}
                                  </Badge>
                                )}
                                <div className="flex gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                                  <Button
                                    size="icon-sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      startEditing("promptName", prompt.id, prompt.name)
                                    }}
                                    title={t("update")}
                                  >
                                    <Pencil className="size-4" />
                                  </Button>
                                  <Button
                                    size="icon-sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      openCancelConfirm("prompt", group.id, prompt.id)
                                    }}
                                    title={t("cancel")}
                                  >
                                    <Ban className="size-4" />
                                  </Button>
                                </div>
                              </>
                            )}
                          </div>
                        </CollapsibleTrigger>

                        <CollapsibleContent>
                          {/* Level 3: Prompt Content - Single content per prompt */}
                          <div
                            className={cn(
                              "p-3 sm:p-4 border-t bg-background",
                              isRTL ? "sm:pr-8" : "sm:pl-8"
                            )}
                          >
                            <div className="flex items-start gap-2 sm:gap-3">
                              <Badge
                                variant="outline"
                                className="font-mono min-w-[4rem] justify-center text-xs shrink-0 mt-0.5"
                              >
                                {prompt.contentNumber}
                              </Badge>

                              {editingItem?.type === "promptContent" &&
                              editingItem.id === prompt.id ? (
                                <div className="flex-1 space-y-2">
                                  <Textarea
                                    value={editingItem.value}
                                    onChange={(e) =>
                                      setEditingItem({
                                        ...editingItem,
                                        value: e.target.value,
                                      })
                                    }
                                    className="min-h-[100px]"
                                    autoFocus
                                  />
                                  <div className="flex gap-2">
                                    <Button size="sm" onClick={saveEditing}>
                                      <Check className="size-4" />
                                      {t("update")}
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={cancelEditing}
                                    >
                                      <X className="size-4" />
                                      {t("cancel")}
                                    </Button>
                                  </div>
                                </div>
                              ) : (
                                <>
                                  <p
                                    className={cn(
                                      "flex-1 text-sm leading-relaxed",
                                      prompt.isCancelled && "line-through"
                                    )}
                                  >
                                    {prompt.content}
                                  </p>
                                  <Button
                                    size="icon-sm"
                                    variant="ghost"
                                    onClick={() =>
                                      startEditing(
                                        "promptContent",
                                        prompt.id,
                                        prompt.content
                                      )
                                    }
                                    className="shrink-0"
                                    title={t("update")}
                                  >
                                    <Pencil className="size-4" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </div>
                        </CollapsibleContent>
                      </Collapsible>
                    </div>
                  ))}

                  {group.prompts.length === 0 && (
                    <p className="text-sm text-muted-foreground italic py-2">
                      {t("noContent")}
                    </p>
                  )}
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        ))}
      </div>

      {!isLoading && groups.length === 0 && (
        <p className="text-center text-muted-foreground py-8">
          {t("noContent")}
        </p>
      )}

      {/* Cancel Confirmation Dialog */}
      <Dialog open={!!cancelConfirm} onOpenChange={(open) => !open && setCancelConfirm(null)}>
        <DialogContent className={cn(isRTL && "rtl")} dir={isRTL ? "rtl" : "ltr"}>
          <DialogHeader>
            <DialogTitle>
              {cancelConfirm?.isCancelled ? t("confirmReactivate") : t("confirmCancel")}
            </DialogTitle>
            <DialogDescription>
              {cancelConfirm?.isCancelled ? t("confirmReactivateMessage") : t("confirmCancelMessage")}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className={cn(isRTL && "sm:flex-row-reverse sm:justify-start")}>
            <Button
              variant="outline"
              onClick={() => setCancelConfirm(null)}
              disabled={isSaving}
            >
              {t("no")}
            </Button>
            <Button
              variant={cancelConfirm?.isCancelled ? "default" : "destructive"}
              onClick={confirmToggleCancel}
              disabled={isSaving}
            >
              {t("yes")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
