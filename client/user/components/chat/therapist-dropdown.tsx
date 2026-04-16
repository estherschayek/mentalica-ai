"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { ChevronDown, Mail, Stethoscope } from "lucide-react"
import type { Locale } from "@/lib/i18n"
import { t } from "@/lib/i18n"

interface TherapistDropdownProps {
  therapist: {
    name: string
    email: string
    avatar: string
    isOnline: boolean
  }
  locale: Locale
}

export function TherapistDropdown({ therapist, locale }: TherapistDropdownProps) {
  const initials = therapist.name
    .split(" ")
    .map((n) => n[0])
    .join("")

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-primary/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={t(locale, "therapistInfo")}
        >
          <div className="relative">
            <Avatar className="size-7 border border-primary-foreground/20">
              <AvatarImage src={therapist.avatar} alt={therapist.name} />
              <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                {initials}
              </AvatarFallback>
            </Avatar>
            {therapist.isOnline && (
              <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full bg-online border-2 border-primary" />
            )}
          </div>
          <ChevronDown className="size-3.5 text-primary-foreground/70" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-4" align="start">
        <div className="flex items-center gap-3">
          <Avatar className="size-12 border-2 border-primary/20">
            <AvatarImage src={therapist.avatar} alt={therapist.name} />
            <AvatarFallback className="bg-accent text-accent-foreground text-sm">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-foreground truncate">{therapist.name}</p>
            <p className="text-xs text-primary font-medium flex items-center gap-1">
              <Stethoscope className="size-3" />
              {t(locale, "facilitator")}
            </p>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="size-3.5 shrink-0" />
            <a
              href={`mailto:${therapist.email}`}
              className="text-primary hover:underline truncate"
            >
              {therapist.email}
            </a>
          </div>
          <div className="flex items-center gap-2 mt-2 text-sm">
            <span
              className={`size-2 rounded-full ${therapist.isOnline ? "bg-online" : "bg-muted-foreground"}`}
            />
            <span className="text-muted-foreground">
              {therapist.isOnline ? t(locale, "online") : t(locale, "offline")}
            </span>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
