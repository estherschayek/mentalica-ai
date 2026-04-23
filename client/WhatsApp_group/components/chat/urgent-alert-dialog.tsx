"use client"

import { useState } from "react"
import { AlertTriangle, CheckCircle2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import { t } from "@/lib/i18n"

interface UrgentAlertDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  locale: Locale
}

export function UrgentAlertDialog({ open, onOpenChange, locale }: UrgentAlertDialogProps) {
  const [sent, setSent] = useState(false)
  const [message, setMessage] = useState("")

  const handleSend = () => {
    setSent(true)
  }

  const handleClose = () => {
    onOpenChange(false)
    setTimeout(() => {
      setSent(false)
      setMessage("")
    }, 200)
  }

  if (sent) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md" aria-describedby={undefined}>
          <DialogHeader className="sr-only">
            <DialogTitle>{t(locale, "alertSent")}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-4 text-center">
            <div className="size-16 rounded-full bg-online/10 flex items-center justify-center">
              <CheckCircle2 className="size-8 text-online" />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">{t(locale, "alertSent")}</p>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                {t(locale, "alertSentDesc")}
              </p>
            </div>
            <Button onClick={handleClose} className="mt-2">
              {t(locale, "ok")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
              <AlertTriangle className="size-5 text-destructive" />
            </div>
            <div>
              <DialogTitle className="text-foreground">{t(locale, "urgentAlertTitle")}</DialogTitle>
              <DialogDescription className="mt-1">
                {t(locale, "urgentAlertDesc")}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t(locale, "urgentAlertPlaceholder")}
          rows={3}
          className="w-full resize-none rounded-xl border border-border bg-secondary text-foreground px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-destructive/50 transition-shadow"
          aria-label={t(locale, "urgentAlertPlaceholder")}
        />
        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            {t(locale, "cancel")}
          </Button>
          <Button variant="destructive" onClick={handleSend} className="gap-1.5">
            <AlertTriangle className="size-4" />
            {t(locale, "sendAlert")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
