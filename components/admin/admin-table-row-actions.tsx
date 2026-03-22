"use client"

import { Pencil, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { cn } from "@/lib/utils"

export type AdminTableRowActionsProps = {
  isRTL: boolean
  onEdit: () => void
  /** לנגישות (aria-label) — לרוב אותו טקסט כמו תרגום "עריכה" */
  editLabel: string
  /** לנגישות (aria-label) — לרוב אותו טקסט כמו תרגום "מחיקה" */
  deleteLabel: string
  /** תוכן הדיאלוג אחרי הטריגר, בדרך כלל `<AlertDialogContent>...</AlertDialogContent>` */
  children: React.ReactNode
}

/**
 * כפתורי פעולות בשורת טבלה: אייקון עריכה + אייקון מחיקה (בלי טקסט).
 */
export function AdminTableRowActions({
  isRTL,
  onEdit,
  editLabel,
  deleteLabel,
  children,
}: AdminTableRowActionsProps) {
  return (
    <div
      className={cn(
        "flex w-full min-w-0 items-center gap-0.5",
        isRTL ? "flex-row-reverse justify-start" : "justify-end"
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={editLabel}
        onClick={onEdit}
        className="text-muted-foreground hover:bg-emerald-500/12 hover:text-emerald-600 dark:hover:text-emerald-400"
      >
        <Pencil className="size-4" />
      </Button>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={deleteLabel}
            className="text-muted-foreground hover:bg-red-500/15 hover:text-red-600 dark:hover:text-red-400"
          >
            <Trash2 className="size-4" />
          </Button>
        </AlertDialogTrigger>
        {children}
      </AlertDialog>
    </div>
  )
}
