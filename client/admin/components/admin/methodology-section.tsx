"use client"

import { useState, useEffect, useCallback } from "react"
import { BookOpen, Plus, Pencil, Users } from "lucide-react"
import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog"
import { AdminTableRowActions } from "@/components/admin/admin-table-row-actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useLanguage } from "@/lib/translations"

interface Methodology {
  id: string
  name: string
  numberOfPractitioners: number
  lastActivityDate: Date | string
}

export function MethodologySection() {
  const { t, isRTL, language } = useLanguage()

  const [methodologies, setMethodologies] = useState<Methodology[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    numberOfPractitioners: "",
  })

  const [editingId, setEditingId] = useState<string | null>(null)

  const fetchMethodologies = useCallback(async () => {
    try {
      setError(null)
      const res = await fetch("/api/admin/methodologies")
      if (!res.ok) throw new Error("Failed to fetch")
      const data = await res.json()
      setMethodologies(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load methodologies")
      setMethodologies([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchMethodologies()
  }, [fetchMethodologies])

  const handleAddOrUpdate = async () => {
    if (!formData.name || !formData.numberOfPractitioners) return
    const num = parseInt(formData.numberOfPractitioners, 10)
    if (Number.isNaN(num)) return

    setSaving(true)
    setError(null)
    try {
      if (editingId) {
        const res = await fetch(
          `/api/admin/methodologies/${encodeURIComponent(editingId)}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: formData.name,
              numberOfPractitioners: num,
            }),
          }
        )
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.error || "Failed to update")
        }
        setEditingId(null)
      } else {
        const res = await fetch("/api/admin/methodologies", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            numberOfPractitioners: num,
          }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.error || "Failed to save")
        }
      }
      setFormData({ name: "", numberOfPractitioners: "" })
      await fetchMethodologies()
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed")
    } finally {
      setSaving(false)
    }
  }

  const handleEditMethodology = (methodology: Methodology) => {
    setFormData({
      name: methodology.name,
      numberOfPractitioners: String(methodology.numberOfPractitioners),
    })
    setEditingId(methodology.id)
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setFormData({ name: "", numberOfPractitioners: "" })
  }

  const formatDate = (date: Date | string) => {
    const d = typeof date === "string" ? new Date(date) : date
    return d.toLocaleDateString(language === "he" ? "he-IL" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatNumber = (num: number) => {
    return num.toLocaleString(language === "he" ? "he-IL" : "en-US")
  }

  const handleDeleteMethodology = async (id: string) => {
    setSaving(true)
    setError(null)
    try {
      const res = await fetch(
        `/api/admin/methodologies/${encodeURIComponent(id)}`,
        {
          method: "DELETE",
        }
      )
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || "Failed to delete methodology")
      }
      await fetchMethodologies()
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Failed to delete methodology"
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-4 sm:mx-8 mt-4">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="methodology" className="border-border rounded-lg bg-muted/30">
          <AccordionTrigger className={`px-4 hover:no-underline hover:bg-secondary/50 rounded-lg ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
              <BookOpen className="size-5 text-primary" />
              <span className="text-base font-medium">{t.therapyMethodology}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pt-4">
            <div className="space-y-6">
              {/* Add/Edit Methodology Form */}
              <Card className={`bg-card ${editingId ? "border-primary/50" : "border-border"}`}>
                <CardHeader className="pb-4">
                  <CardTitle className={`flex items-center gap-2 text-lg text-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
                    {editingId ? (
                      <>
                        <Pencil className="size-4 text-primary" />
                        {t.editMethodology}: {editingId}
                      </>
                    ) : (
                      <>
                        <Plus className="size-4 text-primary" />
                        {t.addMethodology}
                      </>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="methodology-name" className={`text-foreground block w-full ${isRTL ? "text-right" : "text-left"}`}>
                        {t.methodologyName}
                      </Label>
                      <Input
                        id="methodology-name"
                        placeholder={t.enterMethodologyName}
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className={`w-full bg-input border-border text-foreground placeholder:text-muted-foreground ${isRTL ? "text-right" : "text-left"}`}
                        dir={isRTL ? "rtl" : "ltr"}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="num-practitioners" className={`text-foreground block w-full ${isRTL ? "text-right" : "text-left"}`}>
                        {t.numberOfPractitioners}
                      </Label>
                      <Input
                        id="num-practitioners"
                        type="number"
                        placeholder={t.enterNumberOfPractitioners}
                        value={formData.numberOfPractitioners}
                        onChange={(e) =>
                          setFormData({ ...formData, numberOfPractitioners: e.target.value })
                        }
                        className={`w-full bg-input border-border text-foreground placeholder:text-muted-foreground ${isRTL ? "text-right" : "text-left"}`}
                        dir={isRTL ? "rtl" : "ltr"}
                      />
                    </div>
                  </div>
                  {error && (
                    <p className="text-sm text-destructive">{error}</p>
                  )}
                  <div className={`flex gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <Button
                      onClick={handleAddOrUpdate}
                      disabled={saving}
                      className={`gap-2 ${isRTL ? "flex-row-reverse" : ""}`}
                    >
                      {editingId ? (
                        <>
                          <Pencil className="size-4" />
                          {saving ? "..." : t.saveChanges}
                        </>
                      ) : (
                        <>
                          <Plus className="size-4" />
                          {saving ? "..." : t.add}
                        </>
                      )}
                    </Button>
                    {editingId && (
                      <Button
                        variant="outline"
                        onClick={handleCancelEdit}
                        className="border-border text-foreground hover:bg-secondary"
                      >
                        {t.cancel}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Methodologies List */}
              <Card className="bg-card border-border">
                <CardHeader className="pb-4">
                  <CardTitle className={`flex items-center gap-2 text-lg text-foreground ${isRTL ? "flex-row-reverse text-right" : "text-left"}`}>
                    <Users className="size-4 text-primary" />
                    {t.methodologiesList}
                    <span className="ms-2 rounded-md bg-secondary px-2 py-0.5 text-sm text-secondary-foreground">
                      {methodologies.length}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <p className="py-4 text-sm text-muted-foreground">Loading...</p>
                  ) : (
                  <div className="overflow-x-auto rounded-lg border border-border" dir={isRTL ? "rtl" : "ltr"}>
                    <Table className="w-full table-fixed border-collapse">
                      <colgroup>
                        <col style={{ width: "10%" }} />
                        <col style={{ width: "20%" }} />
                        <col style={{ width: "22%" }} />
                        <col style={{ width: "26%" }} />
                        <col style={{ width: "22%" }} />
                      </colgroup>
                      <TableHeader>
                        <TableRow className="border-border hover:bg-transparent">
                          <TableHead className={`whitespace-nowrap text-foreground ${isRTL ? "text-right" : "text-left"}`}>{t.id}</TableHead>
                          <TableHead className={`text-foreground ${isRTL ? "text-right" : "text-left"}`}>{t.methodologyName}</TableHead>
                          <TableHead className={`text-foreground ${isRTL ? "text-right" : "text-left"}`}>{t.numberOfPractitioners}</TableHead>
                          <TableHead className={`whitespace-nowrap text-foreground ${isRTL ? "text-right" : "text-left"}`}>{t.lastActivityDate}</TableHead>
                          <TableHead className={`whitespace-nowrap text-foreground ${isRTL ? "text-left" : "text-right"}`}>{t.action}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {methodologies.map((methodology) => (
                          <TableRow key={methodology.id} className="border-border hover:bg-secondary/50">
                            <TableCell
                              className={`w-px font-mono text-xs text-foreground whitespace-nowrap ${isRTL ? "text-right" : "text-left"}`}
                              dir="ltr"
                            >
                              {methodology.id}
                            </TableCell>
                            <TableCell
                              className={`min-w-0 text-foreground whitespace-normal break-words [overflow-wrap:anywhere] ${isRTL ? "text-right" : "text-left"}`}
                            >
                              {methodology.name}
                            </TableCell>
                            <TableCell
                              className={`w-px text-foreground whitespace-nowrap ${isRTL ? "text-right" : "text-left"}`}
                            >
                              {formatNumber(Number(methodology.numberOfPractitioners))}
                            </TableCell>
                            <TableCell
                              className={`text-muted-foreground whitespace-nowrap ${isRTL ? "text-right" : "text-left"}`}
                              dir={isRTL ? "rtl" : "ltr"}
                            >
                              {formatDate(methodology.lastActivityDate)}
                            </TableCell>
                            <TableCell className={`${isRTL ? "text-left" : "text-right"}`}>
                              <AdminTableRowActions
                                isRTL={isRTL}
                                onEdit={() => handleEditMethodology(methodology)}
                                editLabel={t.edit}
                                deleteLabel={t.deleteLabel}
                              >
                                <AlertDialogContent dir={isRTL ? "rtl" : "ltr"}>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>{t.deleteLabel}</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      {t.deleteConfirmation}
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter className={isRTL ? "flex-row-reverse" : ""}>
                                    <AlertDialogCancel>
                                      {t.cancelButton}
                                    </AlertDialogCancel>
                                    <AlertDialogAction
                                      className="bg-red-600 text-white hover:bg-red-700"
                                      onClick={() => handleDeleteMethodology(methodology.id)}
                                    >
                                      {t.confirmButton}
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AdminTableRowActions>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
