"use client"

import { MessageSquareLock } from "lucide-react"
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

interface PrivateChatDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  locale: Locale
}

export function PrivateChatDialog({ open, onOpenChange, locale }: PrivateChatDialogProps) {
  const handleYes = () => {
    // Navigate to private chatbot or trigger private chat session
    onOpenChange(false)
  }

  const handleNo = () => {
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <MessageSquareLock className="size-5 text-primary" />
            </div>
            <DialogTitle className="text-foreground">{t(locale, "privateChatTitle")}</DialogTitle>
          </div>
          <DialogDescription className="pt-3 text-base leading-relaxed">
            {t(locale, "privateChatDesc")}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-row gap-3 pt-2 sm:justify-center">
          <Button
            onClick={handleYes}
            className="flex-1 sm:flex-none sm:min-w-28 gap-1.5"
          >
            {t(locale, "privateChatYes")}
          </Button>
          <Button
            variant="outline"
            onClick={handleNo}
            className="flex-1 sm:flex-none sm:min-w-28"
          >
            {t(locale, "privateChatNo")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
