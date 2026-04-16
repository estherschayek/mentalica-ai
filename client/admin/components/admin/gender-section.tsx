"use client"

import { useState, useEffect, useCallback } from "react"
import { Users, Plus, Pencil } from "lucide-react"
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
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useLanguage } from "@/lib/translations"

interface Gender {
  id: string
  name: string
  numberOfUsers: number
  lastActivityDate: Date | string
}

export function GenderSection() {
  const { t, isRTL, language } = useLanguage()

  const [genders, setGenders] = useState<Gender[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    numberOfUsers: "",
  })

  const [editingId, setEditingId] = useState<string | null>(null)

  const fetchGenders = useCallback(async () => {
    try {
      setError(null)
      const res = await fetch("/api/admin/genders")
      if (!res.ok) throw new Error("Failed to fetch")
      const data = await res.json()
      setGenders(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load genders")
      setGenders([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchGenders()
  }, [fetchGenders])

  const handleAddOrUpdate = async () => {
    if (!formData.name || !formData.numberOfUsers) return
    const num = parseInt(formData.numberOfUsers, 10)
    if (Number.isNaN(num)) return

    setSaving(true)
    setError(null)
    try {
      if (editingId) {
        const res = await fetch(
          `/api/admin/genders/${encodeURIComponent(editingId)}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: formData.name,
              numberOfUsers: num,
            }),
          }
        )
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.error || "Failed to update")
        }
        setEditingId(null)
      } else {
        const res = await fetch("/api/admin/genders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            numberOfUsers: num,
          }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.error || "Failed to save")
        }
      }
      setFormData({ name: "", numberOfUsers: "" })
      await fetchGenders()
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed")
    } finally {
      setSaving(false)
    }
  }

  const handleEditGender = (gender: Gender) => {
    setFormData({
      name: gender.name,
      numberOfUsers: String(gender.numberOfUsers),
    })
    setEditingId(gender.id)
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setFormData({ name: "", numberOfUsers: "" })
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

  const handleDeleteGender = async (id: string) => {
    setSaving(true)
    setError(null)
    try {
      const res = await fetch(`/api/admin/genders/${encodeURIComponent(id)}`, {
        method: "DELETE",
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || "Failed to delete gender")
      }
      await fetchGenders()
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete gender")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-4 sm:mx-8 mt-4">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="genders" className="border-border rounded-lg bg-muted/30">
          <AccordionTrigger className={`px-4 hover:no-underline hover:bg-secondary/50 rounded-lg ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
              <Users className="size-5 text-primary" />
              <span className="text-base font-medium">{t.usersGender}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pt-4">
            <div className="space-y-6">
              {/* Add/Edit Gender Form */}
              <Card className={`bg-card ${editingId ? "border-primary/50" : "border-border"}`}>
                <CardHeader className="pb-4">
                  <CardTitle className={`flex items-center gap-2 text-lg text-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
                    {editingId ? (
                      <>
                        <Pencil className="size-4 text-primary" />
                        {t.editGender}: {editingId}
                      </>
                    ) : (
                      <>
                        <Plus className="size-4 text-primary" />
                        {t.addGender}
                      </>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label
                        htmlFor="gender-name"
                        className={`text-foreground block w-full ${
                          isRTL ? "text-right" : "text-left"
                        }`}
                      >
                        {t.genderName}
                      </Label>
                      <Input
                        id="gender-name"
                        placeholder={t.enterGenderName}
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className={`w-full bg-input border-border text-foreground placeholder:text-muted-foreground ${
                          isRTL ? "text-right" : "text-left"
                        }`}
                        dir={isRTL ? "rtl" : "ltr"}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="num-users"
                        className={`text-foreground block w-full ${
                          isRTL ? "text-right" : "text-left"
                        }`}
                      >
                        {t.numberOfUsersWithGender}
                      </Label>
                      <Input
                        id="num-users"
                        type="number"
                        placeholder={t.enterNumberOfUsersWithGender}
                        value={formData.numberOfUsers}
                        onChange={(e) =>
                          setFormData({ ...formData, numberOfUsers: e.target.value })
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

              {/* Genders List */}
              <Card className="bg-card border-border">
                <CardHeader className="pb-4">
                  <CardTitle
                    className={`flex items-center gap-2 text-lg text-foreground ${
                      isRTL ? "flex-row-reverse text-right" : "text-left"
                    }`}
                  >
                    <Users className="size-4 text-primary" />
                    {t.gendersList}
                    <span className="ms-2 rounded-md bg-secondary px-2 py-0.5 text-sm text-secondary-foreground">
                      {genders.length}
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
                          <col style={{ width: "10%" }} />
                          <col style={{ width: "20%" }} />
                          <col style={{ width: "22%" }} />
                          <col style={{ width: "26%" }} />
                          <col style={{ width: "22%" }} />
                        </colgroup>
                        <TableHeader>
                          <TableRow className="border-border hover:bg-transparent">
                            <TableHead
                              className={`whitespace-nowrap text-foreground ${
                                isRTL ? "text-right" : "text-left"
                              }`}
                            >
                              {t.id}
                            </TableHead>
                            <TableHead
                              className={`text-foreground ${
                                isRTL ? "text-right" : "text-left"
                              }`}
                            >
                              {t.genderName}
                            </TableHead>
                            <TableHead
                              className={`text-foreground ${
                                isRTL ? "text-right" : "text-left"
                              }`}
                            >
                              {t.numberOfUsers}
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
                          {genders.map((gender) => (
                            <TableRow
                              key={gender.id}
                              className="border-border hover:bg-secondary/50"
                            >
                              <TableCell
                                className={`w-px font-mono text-xs text-foreground whitespace-nowrap ${
                                  isRTL ? "text-right" : "text-left"
                                }`}
                                dir="ltr"
                              >
                                {gender.id}
                              </TableCell>
                              <TableCell
                                className={`min-w-0 text-foreground whitespace-normal break-words [overflow-wrap:anywhere] ${
                                  isRTL ? "text-right" : "text-left"
                                }`}
                              >
                                {gender.name}
                              </TableCell>
                              <TableCell
                                className={`w-px text-foreground whitespace-nowrap ${
                                  isRTL ? "text-right" : "text-left"
                                }`}
                              >
                                {formatNumber(Number(gender.numberOfUsers))}
                              </TableCell>
                              <TableCell
                                className={`text-muted-foreground whitespace-nowrap ${
                                  isRTL ? "text-right" : "text-left"
                                }`}
                                dir={isRTL ? "rtl" : "ltr"}
                              >
                                {formatDate(gender.lastActivityDate)}
                              </TableCell>
                              <TableCell
                                className={`${isRTL ? "text-left" : "text-right"}`}
                              >
                                <AdminTableRowActions
                                  isRTL={isRTL}
                                  onEdit={() => handleEditGender(gender)}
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
                                        onClick={() => handleDeleteGender(gender.id)}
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
