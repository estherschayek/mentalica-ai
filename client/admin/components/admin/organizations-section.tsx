"use client"

import { useState, useEffect, useCallback } from "react"
import { Building2, Pencil, Plus, Users } from "lucide-react"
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/translations"
import { apiUrl } from "@/lib/api-url"

interface Organization {
  id: string
  description: string
  numberOfUsers: number
  lastActivityDate: Date | string
}

export function OrganizationsSection() {
  const { t, isRTL, language } = useLanguage()

  const [organizations, setOrganizations] = useState<Organization[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    description: "",
    numberOfUsers: "",
  })

  const [editingId, setEditingId] = useState<string | null>(null)

  const fetchOrganizations = useCallback(async () => {
    try {
      setError(null)
      const res = await fetch(apiUrl("/api/admin/organizations"))
      if (!res.ok) throw new Error("Failed to fetch")
      const data = await res.json()
      setOrganizations(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load organizations")
      setOrganizations([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchOrganizations()
  }, [fetchOrganizations])

  const handleAddOrUpdate = async () => {
    if (!formData.description || !formData.numberOfUsers) return
    const num = parseInt(formData.numberOfUsers, 10)
    if (Number.isNaN(num)) return

    setSaving(true)
    setError(null)
    try {
      if (editingId) {
        const res = await fetch(apiUrl(`/api/admin/organizations/${encodeURIComponent(editingId)}`), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            description: formData.description,
            numberOfUsers: num,
          }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.error || "Failed to update")
        }
        setEditingId(null)
      } else {
        const res = await fetch(apiUrl("/api/admin/organizations"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            description: formData.description,
            numberOfUsers: num,
          }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.error || "Failed to save")
        }
      }
      setFormData({ description: "", numberOfUsers: "" })
      await fetchOrganizations()
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed")
    } finally {
      setSaving(false)
    }
  }

  const handleEditOrganization = (org: Organization) => {
    setFormData({
      description: org.description,
      numberOfUsers: String(org.numberOfUsers),
    })
    setEditingId(org.id)
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setFormData({ description: "", numberOfUsers: "" })
  }

  const formatDate = (date: Date | string) => {
    const d = typeof date === "string" ? new Date(date) : date
    const locale = language === "he" ? "he-IL" : "en-US"
    return d.toLocaleDateString(locale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const handleDeleteOrganization = async (id: string) => {
    setSaving(true)
    setError(null)
    try {
      const res = await fetch(apiUrl(`/api/admin/organizations/${encodeURIComponent(id)}`), {
        method: "DELETE",
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || "Failed to delete organization")
      }
      await fetchOrganizations()
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete organization")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-4 sm:mx-8">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="organizations" className="border-border rounded-lg bg-muted/30">
          <AccordionTrigger className={`px-4 hover:no-underline hover:bg-secondary/50 rounded-lg ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
              <Building2 className="size-5 text-primary" />
              <span className="text-base font-medium">{t.organizationsAndCommunities}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pt-4">
            <div className="space-y-6">
              {/* Add/Edit Organization Form */}
            <Card className={`bg-card ${editingId ? "border-primary/50" : "border-border"}`}>
              <CardHeader className="pb-4">
                <CardTitle className={`flex items-center gap-2 text-lg text-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
                  {editingId ? (
                    <>
                      <Pencil className="size-4 text-primary" />
                      {t.editOrganization}: {editingId}
                    </>
                  ) : (
                    <>
                      <Plus className="size-4 text-primary" />
                      {t.addOrganizationOrCommunity}
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="org-description" className={`text-foreground block w-full ${isRTL ? "text-right" : "text-left"}`}>
                      {t.organizationDescription}
                    </Label>
                    <Input
                      id="org-description"
                      placeholder={t.enterOrganizationDescription}
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      className={`w-full bg-input border-border text-foreground placeholder:text-muted-foreground ${isRTL ? "text-right" : ""}`}
                      dir={isRTL ? "rtl" : "ltr"}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="num-users" className={`text-foreground block w-full ${isRTL ? "text-right" : "text-left"}`}>
                      {t.numberOfUsersEstimated}
                    </Label>
                    <Input
                      id="num-users"
                      type="number"
                      placeholder={t.enterEstimatedUsers}
                      value={formData.numberOfUsers}
                      onChange={(e) =>
                        setFormData({ ...formData, numberOfUsers: e.target.value })
                      }
                      className={`w-full bg-input border-border text-foreground placeholder:text-muted-foreground ${isRTL ? "text-right" : ""}`}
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

            {/* Organizations List */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-4">
                <CardTitle className={`flex items-center gap-2 text-lg text-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
                  <Users className="size-4 text-primary" />
                  {t.organizationsList}
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground ms-2">
                    {organizations.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <p className="text-sm text-muted-foreground py-4">Loading...</p>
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
                        <TableHead className={`text-foreground ${isRTL ? "text-right" : "text-left"}`}>{t.description}</TableHead>
                        <TableHead className={`text-foreground ${isRTL ? "text-right" : "text-left"}`}>{t.numberOfUsers}</TableHead>
                        <TableHead className={`whitespace-nowrap text-foreground ${isRTL ? "text-right" : "text-left"}`}>{t.lastActivityDate}</TableHead>
                        <TableHead className={`whitespace-nowrap text-foreground ${isRTL ? "text-left" : "text-right"}`}>{t.action}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {organizations.map((org) => (
                        <TableRow
                          key={org.id}
                          className="border-border hover:bg-secondary/50"
                        >
                          <TableCell
                            className={`w-px font-mono text-xs text-foreground whitespace-nowrap ${isRTL ? "text-right" : "text-left"}`}
                            dir="ltr"
                          >
                            {org.id}
                          </TableCell>
                          <TableCell
                            className={`min-w-0 text-foreground whitespace-normal break-words [overflow-wrap:anywhere] ${isRTL ? "text-right" : "text-left"}`}
                          >
                            {org.description}
                          </TableCell>
                          <TableCell
                            className={`w-px text-foreground whitespace-nowrap ${isRTL ? "text-right" : "text-left"}`}
                          >
                            <div className={`flex items-center gap-1.5 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                              <Users className="size-3.5 shrink-0 text-muted-foreground" />
                              {Number(org.numberOfUsers).toLocaleString(language === "he" ? "he-IL" : "en-US")}
                            </div>
                          </TableCell>
                          <TableCell
                            className={`text-muted-foreground whitespace-nowrap ${isRTL ? "text-right" : "text-left"}`}
                            dir={isRTL ? "rtl" : "ltr"}
                          >
                            {formatDate(org.lastActivityDate)}
                          </TableCell>
                          <TableCell className={`${isRTL ? "text-left" : "text-right"}`}>
                            <AdminTableRowActions
                              isRTL={isRTL}
                              onEdit={() => handleEditOrganization(org)}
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
                                    onClick={() => handleDeleteOrganization(org.id)}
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
