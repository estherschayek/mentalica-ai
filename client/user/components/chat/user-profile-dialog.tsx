"use client"

import { User, Mail, Calendar, Users as GenderIcon } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import type { Locale } from "@/lib/i18n"
import { t } from "@/lib/i18n"
import type { UserPublic } from "@/lib/chatbot/types"

interface UserProfileDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  user: Pick<UserPublic, "name" | "email" | "yearOfBirth" | "gender">
  locale: Locale
}

export function UserProfileDialog({
  open,
  onOpenChange,
  user,
  locale,
}: UserProfileDialogProps) {
  const genderLabel =
    user.gender === "male"
      ? t(locale, "male")
      : user.gender === "female"
        ? t(locale, "female")
        : t(locale, "other")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-foreground">{t(locale, "userProfile")}</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center gap-3 pt-2">
          <div className="flex items-center justify-center size-16 rounded-full bg-primary/10">
            <User className="size-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">{user.name}</h3>
        </div>

        <Separator className="my-2" />

        <div className="flex flex-col gap-3">
          <ProfileRow
            icon={<Mail className="size-4 text-primary" />}
            label={t(locale, "userEmail")}
            value={user.email}
          />
          <ProfileRow
            icon={<Calendar className="size-4 text-primary" />}
            label={t(locale, "yearOfBirth")}
            value={String(user.yearOfBirth)}
          />
          <ProfileRow
            icon={<GenderIcon className="size-4 text-primary" />}
            label={t(locale, "gender")}
            value={genderLabel}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ProfileRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3 px-1">
      <div className="flex items-center justify-center size-8 rounded-lg bg-accent shrink-0">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] text-muted-foreground uppercase tracking-wide">{label}</p>
        <p className="text-sm font-medium text-foreground truncate">{value}</p>
      </div>
    </div>
  )
}
