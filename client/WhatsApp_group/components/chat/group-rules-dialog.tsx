"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ShieldCheck } from "lucide-react"
import type { Locale } from "@/lib/i18n"
import { t } from "@/lib/i18n"

interface GroupRulesDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  locale: Locale
}

const ruleKeys = ["rule1", "rule2", "rule3", "rule4", "rule5", "rule6", "rule7"] as const

export function GroupRulesDialog({ open, onOpenChange, locale }: GroupRulesDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <ShieldCheck className="size-5 text-primary" />
            {t(locale, "groupRules")}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {t(locale, "groupRules")}
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-80 pe-3">
          <ol className="space-y-3">
            {ruleKeys.map((key, i) => (
              <li key={key} className="flex gap-3 text-sm leading-relaxed text-foreground">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {i + 1}
                </span>
                <span>{t(locale, key)}</span>
              </li>
            ))}
          </ol>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
