"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Users, Plus, RefreshCw, Check } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useLanguage } from "@/lib/translations"

const MAX_CHARACTERS = 1000
const API_GROUP_DISCLAIMER = "/api/admin/text-items/group-disclaimer"

interface TextItem {
  textNumber: number
  description: string
  content: string
}

interface GroupDisclaimerTextsSectionProps {
  startIndex: number
}

export function GroupDisclaimerTextsSection({ startIndex }: GroupDisclaimerTextsSectionProps) {
  const { t, isRTL } = useLanguage()

  const [formItems, setFormItems] = useState<{ description: string; content: string }[]>(
    Array.from({ length: 10 }, () => ({ description: "", content: "" }))
  )
  const [updateMode, setUpdateMode] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [savingIndex, setSavingIndex] = useState<number | null>(null)
  const [successIndex, setSuccessIndex] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const successTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const fetchTexts = useCallback(async () => {
    try {
      setError(null)
      const res = await fetch(API_GROUP_DISCLAIMER)
      if (!res.ok) throw new Error("Failed to fetch")
      const data: TextItem[] = await res.json()
      setFormItems((prev) => {
        const next = [...prev]
        for (let i = 0; i < 10; i++) {
          const textNumber = startIndex + i + 1
          const found = data.find((d) => d.textNumber === textNumber)
          next[i] = found
            ? { description: found.description ?? "", content: found.content ?? "" }
            : { description: "", content: "" }
        }
        return next
      })
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load texts")
    } finally {
      setLoading(false)
    }
  }, [startIndex])

  useEffect(() => {
    fetchTexts()
  }, [fetchTexts])

  const handleFormChange = (index: number, field: "description" | "content", value: string) => {
    if (field === "content" && value.length > MAX_CHARACTERS) return
    setFormItems((prev) => {
      const updated = [...prev]
      updated[index] = { ...updated[index], [field]: value }
      return updated
    })
  }

  const saveText = async (index: number, item?: { description: string; content: string }) => {
    const data = item ?? formItems[index]
    const textNumber = startIndex + index + 1
    setSavingIndex(index)
    setError(null)
    try {
      const res = await fetch(API_GROUP_DISCLAIMER, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          textNumber,
          description: data.description ?? "",
          content: (data.content ?? "").slice(0, MAX_CHARACTERS),
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error ?? "Failed to save")
      }
      await fetchTexts()
      if (updateMode === index) setUpdateMode(null)
      setSuccessIndex(index)
      if (successTimeoutRef.current) clearTimeout(successTimeoutRef.current)
      successTimeoutRef.current = setTimeout(() => {
        setSuccessIndex(null)
        successTimeoutRef.current = null
      }, 3000)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save text")
    } finally {
      setSavingIndex(null)
    }
  }

  useEffect(() => {
    return () => {
      if (successTimeoutRef.current) clearTimeout(successTimeoutRef.current)
    }
  }, [])

  const handleAdd = (index: number) => {
    const item = formItems[index]
    if (!item.description.trim() && !item.content.trim()) return
    saveText(index, item)
  }

  const handleUpdate = (index: number) => {
    if (updateMode === index) {
      saveText(index, formItems[index])
    } else {
      setUpdateMode(index)
    }
  }

  return (
    <div className="mx-4 sm:mx-8 mt-4 relative">
      {successIndex !== null && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed top-4 z-50 flex items-center gap-2 rounded-lg border border-green-600 bg-green-50 px-4 py-2 text-green-800 shadow-md dark:border-green-500 dark:bg-green-950/90 dark:text-green-200 ${isRTL ? "left-4" : "right-4"}`}
        >
          <Check className="size-5 shrink-0 text-green-600 dark:text-green-400" />
          <span className="text-sm font-medium">הטקסט נשמר בהצלחה!</span>
        </div>
      )}
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="group-disclaimer-texts" className="border-border rounded-lg bg-muted/30">
          <AccordionTrigger className={`rtl-trigger px-4 hover:no-underline hover:bg-secondary/50 rounded-lg ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className={`flex min-w-0 flex-1 items-center gap-3 ${isRTL ? "flex-row-reverse justify-start" : "justify-start"}`} dir={isRTL ? "rtl" : "ltr"}>
              <Users className="size-5 text-primary shrink-0" />
              <span className="text-base font-medium">{t.textsForGroupDisclaimer}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pt-4">
            {error && (
              <p className="text-destructive text-sm mb-4" role="alert">{error}</p>
            )}
            {loading ? (
              <p className="text-muted-foreground text-sm py-4">{t.loading}</p>
            ) : (
            <div className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader className="pb-4">
                  <CardTitle className={`flex items-center gap-2 text-lg text-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
                    <Plus className="size-4 text-primary" />
                    {t.addText}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {formItems.map((item, index) => {
                    const serialNumber = startIndex + index + 1
                    return (
                    <div key={index} className={`space-y-4 p-4 border-2 rounded-lg ${updateMode === index ? "border-amber-500 bg-amber-50 dark:bg-amber-950/20" : "border-border bg-secondary/20"}`}>
                      <div className="space-y-2">
                        <Label htmlFor={`group-disclaimer-text${serialNumber}-description`} className={`text-foreground ${isRTL ? "text-right block w-full" : ""}`}>
                          #{serialNumber} - {t.textDescription}
                        </Label>
                        <Input
                          id={`group-disclaimer-text${serialNumber}-description`}
                          placeholder={t.enterTextDescription}
                          value={item.description}
                          onChange={(e) => handleFormChange(index, "description", e.target.value)}
                          className={`bg-input border-border text-foreground placeholder:text-muted-foreground w-full ${isRTL ? "text-right" : ""}`}
                          dir={isRTL ? "rtl" : "ltr"}
                        />
                      </div>
                      <div className="space-y-2">
                        <div className={`flex items-center justify-between gap-2 ${isRTL ? "flex-row-reverse" : ""}`} dir={isRTL ? "rtl" : "ltr"}>
                          <Label htmlFor={`group-disclaimer-text${serialNumber}-content`} className={`text-foreground shrink-0 ${isRTL ? "text-right" : ""}`}>
                            {t.textContent}
                          </Label>
                          <span className={`text-xs text-muted-foreground ${isRTL ? "text-right" : ""}`}>
                            {MAX_CHARACTERS - item.content.length} {t.charactersRemaining}
                          </span>
                        </div>
                        <Textarea
                          id={`group-disclaimer-text${serialNumber}-content`}
                          placeholder={t.enterTextContent}
                          value={item.content}
                          onChange={(e) => handleFormChange(index, "content", e.target.value)}
                          className={`bg-input border-border text-foreground placeholder:text-muted-foreground min-h-[100px] w-full ${isRTL ? "text-right" : ""}`}
                          dir={isRTL ? "rtl" : "ltr"}
                          maxLength={MAX_CHARACTERS}
                        />
                      </div>
                      <div className={`flex flex-wrap items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <Button
                          type="button"
                          onClick={() => handleAdd(index)}
                          disabled={savingIndex !== null}
                          className={`gap-2 ${isRTL ? "flex-row-reverse" : ""}`}
                        >
                          <Plus className="size-4" />
                          {savingIndex === index ? "Saving..." : t.add}
                        </Button>
                        <Button
                          type="button"
                          variant={updateMode === index ? "default" : "outline"}
                          onClick={() => handleUpdate(index)}
                          disabled={savingIndex !== null}
                          className={`gap-2 ${updateMode === index ? "bg-amber-500 hover:bg-amber-600 text-white" : "border-border text-foreground hover:bg-secondary"} ${isRTL ? "flex-row-reverse" : ""}`}
                        >
                          <RefreshCw className="size-4" />
                          {savingIndex === index ? "Saving..." : updateMode === index ? t.saveChanges : t.update}
                        </Button>
                        {successIndex === index && (
                          <span className={`inline-flex items-center gap-1.5 text-sm font-medium text-green-600 dark:text-green-400 ${isRTL ? "flex-row-reverse" : ""}`}>
                            <Check className="size-4 shrink-0" aria-hidden />
                            Saved!
                          </span>
                        )}
                        {updateMode === index && (
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setUpdateMode(null)}
                            disabled={savingIndex !== null}
                            className="border-border text-foreground hover:bg-secondary"
                          >
                            {t.cancel}
                          </Button>
                        )}
                      </div>
                    </div>
                    )
                  })}
                </CardContent>
              </Card>
            </div>
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
