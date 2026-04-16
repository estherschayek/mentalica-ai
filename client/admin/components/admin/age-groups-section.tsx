"use client"

import { useState, useEffect, useCallback } from "react"
import { Calendar, Plus, Pencil, Users } from "lucide-react"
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
import { useLanguage } from "@/lib/translations"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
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

interface AgeGroup {
  id: string
  description: string
  fromBirthYear: number
  toBirthYear: number
  lastActivityDate: Date | string
}

export function AgeGroupsSection() {
  const { t, isRTL } = useLanguage()

  const [ageGroups, setAgeGroups] = useState<AgeGroup[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    description: "",
    fromBirthYear: "",
    toBirthYear: "",
  })

  const [editingId, setEditingId] = useState<string | null>(null)

  const fetchAgeGroups = useCallback(async () => {
    try {
      setError(null)
      const res = await fetch("/api/admin/age-groups")
      if (!res.ok) throw new Error("Failed to fetch")
      const data = await res.json()
      setAgeGroups(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load age groups")
      setAgeGroups([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAgeGroups()
  }, [fetchAgeGroups])

  const handleAddOrUpdate = async () => {
    if (!formData.description || !formData.fromBirthYear || !formData.toBirthYear) return

    const from = parseInt(formData.fromBirthYear, 10)
    const to = parseInt(formData.toBirthYear, 10)
    if (Number.isNaN(from) || Number.isNaN(to)) return

    setSaving(true)
    setError(null)
    try {
      if (editingId) {
        const res = await fetch(
          `/api/admin/age-groups/${encodeURIComponent(editingId)}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              description: formData.description,
              fromBirthYear: from,
              toBirthYear: to,
            }),
          }
        )
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.error || "Failed to update")
        }
        setEditingId(null)
      } else {
        const res = await fetch("/api/admin/age-groups", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            description: formData.description,
            fromBirthYear: from,
            toBirthYear: to,
          }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.error || "Failed to save")
        }
      }
      setFormData({ description: "", fromBirthYear: "", toBirthYear: "" })
      await fetchAgeGroups()
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed")
    } finally {
      setSaving(false)
    }
  }

  const handleEditAgeGroup = (group: AgeGroup) => {
    setFormData({
      description: group.description,
      fromBirthYear: String(group.fromBirthYear),
      toBirthYear: String(group.toBirthYear),
    })
    setEditingId(group.id)
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setFormData({ description: "", fromBirthYear: "", toBirthYear: "" })
  }

  const formatDate = (date: Date | string) => {
    const d = typeof date === "string" ? new Date(date) : date
    return d.toLocaleDateString(isRTL ? "he-IL" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const handleDeleteAgeGroup = async (id: string) => {
    setSaving(true)
    setError(null)
    try {
      const res = await fetch(
        `/api/admin/age-groups/${encodeURIComponent(id)}`,
        {
          method: "DELETE",
        }
      )
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || "Failed to delete age group")
      }
      await fetchAgeGroups()
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Failed to delete age group"
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-4 sm:mx-8 mt-4">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="age-groups" className="border-border rounded-lg bg-muted/30">
          <AccordionTrigger className={`px-4 hover:no-underline hover:bg-secondary/50 rounded-lg ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
              <Calendar className="size-5 text-primary" />
              <span className="text-base font-medium">{t.ageGroups}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pt-4">
            <div className="space-y-6">
              {/* Add/Edit Age Group Form */}
              <Card className={`bg-card ${editingId ? "border-primary/50" : "border-border"}`}>
                <CardHeader className="pb-4">
                  <CardTitle className={`flex items-center gap-2 text-lg text-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
                    {editingId ? (
                      <>
                        <Pencil className="size-4 text-primary" />
                        {t.editAgeGroup}: {editingId}
                      </>
                    ) : (
                      <>
                        <Plus className="size-4 text-primary" />
                        {t.addAgeGroup}
                      </>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                      <Label
                        htmlFor="age-description"
                        className={`text-foreground block w-full ${
                          isRTL ? "text-right" : "text-left"
                        }`}
                      >
                        {t.ageGroupDescription}
                      </Label>
                      <Input
                        id="age-description"
                        placeholder={t.enterAgeGroupDescription}
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({ ...formData, description: e.target.value })
                        }
                        className={`w-full bg-input border-border text-foreground placeholder:text-muted-foreground ${
                          isRTL ? "text-right" : "text-left"
                        }`}
                        dir={isRTL ? "rtl" : "ltr"}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="from-year"
                        className={`text-foreground block w-full ${
                          isRTL ? "text-right" : "text-left"
                        }`}
                      >
                        {t.fromBirthYear}
                      </Label>
                      <Input
                        id="from-year"
                        type="number"
                        placeholder={t.enterFromBirthYear}
                        value={formData.fromBirthYear}
                        onChange={(e) =>
                          setFormData({ ...formData, fromBirthYear: e.target.value })
                        }
                        className={`w-full bg-input border-border text-foreground placeholder:text-muted-foreground ${
                          isRTL ? "text-right" : "text-left"
                        }`}
                        dir={isRTL ? "rtl" : "ltr"}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="to-year"
                        className={`text-foreground block w-full ${
                          isRTL ? "text-right" : "text-left"
                        }`}
                      >
                        {t.toBirthYear}
                      </Label>
                      <Input
                        id="to-year"
                        type="number"
                        placeholder={t.enterToBirthYear}
                        value={formData.toBirthYear}
                        onChange={(e) =>
                          setFormData({ ...formData, toBirthYear: e.target.value })
                        }
                        className={`w-full bg-input border-border text-foreground placeholder:text-muted-foreground ${
                          isRTL ? "text-right" : "text-left"
                        }`}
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

              {/* Age Groups List */}
              <Card className="bg-card border-border">
                <CardHeader className="pb-4">
                  <CardTitle
                    className={`flex items-center gap-2 text-lg text-foreground ${
                      isRTL ? "flex-row-reverse text-right" : "text-left"
                    }`}
                  >
                    <Users className="size-4 text-primary" />
                    {t.ageGroupsList}
                    <span className="ms-2 rounded-md bg-secondary px-2 py-0.5 text-sm text-secondary-foreground">
                      {ageGroups.length}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <p className="py-4 text-sm text-muted-foreground">Loading...</p>
                  ) : (
                    <div
                      className="overflow-x-auto rounded-lg border border-border"
                      dir={isRTL ? "rtl" : "ltr"}
                    >
                      <Table className="w-full table-fixed border-collapse">
                        <colgroup>
                          <col style={{ width: "8%" }} />
                          <col style={{ width: "26%" }} />
                          <col style={{ width: "12%" }} />
                          <col style={{ width: "12%" }} />
                          <col style={{ width: "24%" }} />
                          <col style={{ width: "18%" }} />
                        </colgroup>
                        <TableHeader>
                          <TableRow className="border-border hover:bg-transparent">
                            <TableHead
                              className={`whitespace-nowrap text-foreground ${
                                isRTL ? "text-right" : "text-left"
                              }`}
                            >
                              {t.ageGroupId}
                            </TableHead>
                            <TableHead
                              className={`text-foreground ${
                                isRTL ? "text-right" : "text-left"
                              }`}
                            >
                              {t.description}
                            </TableHead>
                            <TableHead
                              className={`whitespace-nowrap text-foreground ${
                                isRTL ? "text-right" : "text-left"
                              }`}
                            >
                              {t.fromBirthYear}
                            </TableHead>
                            <TableHead
                              className={`whitespace-nowrap text-foreground ${
                                isRTL ? "text-right" : "text-left"
                              }`}
                            >
                              {t.toBirthYear}
                            </TableHead>
                            <TableHead
                              className={`whitespace-nowrap text-foreground ${
                                isRTL ? "text-right" : "text-left"
                              }`}
                            >
                              {t.lastActivityDate}
                            </TableHead>
                            <TableHead
                              className={`whitespace-nowrap text-foreground ${
                                isRTL ? "text-left" : "text-right"
                              }`}
                            >
                              {t.action}
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {ageGroups.map((group) => (
                            <TableRow
                              key={group.id}
                              className="border-border hover:bg-secondary/50"
                            >
                              <TableCell
                                className={`w-px font-mono text-xs text-foreground whitespace-nowrap ${
                                  isRTL ? "text-right" : "text-left"
                                }`}
                                dir="ltr"
                              >
                                {group.id}
                              </TableCell>
                              <TableCell
                                className={`min-w-0 text-foreground whitespace-normal break-words [overflow-wrap:anywhere] ${
                                  isRTL ? "text-right" : "text-left"
                                }`}
                              >
                                {group.description}
                              </TableCell>
                              <TableCell
                                className={`w-px text-foreground whitespace-nowrap ${
                                  isRTL ? "text-right" : "text-left"
                                }`}
                                dir="ltr"
                              >
                                {group.fromBirthYear}
                              </TableCell>
                              <TableCell
                                className={`w-px text-foreground whitespace-nowrap ${
                                  isRTL ? "text-right" : "text-left"
                                }`}
                                dir="ltr"
                              >
                                {group.toBirthYear}
                              </TableCell>
                              <TableCell
                                className={`text-muted-foreground whitespace-nowrap ${
                                  isRTL ? "text-right" : "text-left"
                                }`}
                                dir={isRTL ? "rtl" : "ltr"}
                              >
                                {formatDate(group.lastActivityDate)}
                              </TableCell>
                              <TableCell
                                className={`${isRTL ? "text-left" : "text-right"}`}
                              >
                                <AdminTableRowActions
                                  isRTL={isRTL}
                                  onEdit={() => handleEditAgeGroup(group)}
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
                                    <AlertDialogFooter
                                      className={isRTL ? "flex-row-reverse" : ""}
                                    >
                                      <AlertDialogCancel>
                                        {t.cancelButton}
                                      </AlertDialogCancel>
                                      <AlertDialogAction
                                        className="bg-red-600 text-white hover:bg-red-700"
                                        onClick={() => handleDeleteAgeGroup(group.id)}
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
