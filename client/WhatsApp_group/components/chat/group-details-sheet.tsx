"use client"

import { useState } from "react"
import { format } from "date-fns"
import { ArrowUpDown, Users, Wifi } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import type { GroupInfo, Member } from "@/lib/mock-data"
import type { Locale } from "@/lib/i18n"
import { t, getDirection } from "@/lib/i18n"

interface GroupDetailsSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  group: GroupInfo
  locale: Locale
}

type SortMode = "activity" | "joined"

export function GroupDetailsSheet({ open, onOpenChange, group, locale }: GroupDetailsSheetProps) {
  const [sortMode, setSortMode] = useState<SortMode>("activity")
  const dir = getDirection(locale)

  const onlineCount = group.members.filter((m) => m.isOnline).length

  const sortedMembers = [...group.members].sort((a, b) => {
    if (sortMode === "activity") {
      return new Date(b.lastActive).getTime() - new Date(a.lastActive).getTime()
    }
    return new Date(a.joinedDate).getTime() - new Date(b.joinedDate).getTime()
  })

  const toggleSort = () => {
    setSortMode((prev) => (prev === "activity" ? "joined" : "activity"))
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side={dir === "rtl" ? "left" : "right"} className="w-full sm:max-w-md p-0">
        <SheetHeader className="p-5 pb-3">
          <SheetTitle className="text-foreground">{t(locale, "groupDetails")}</SheetTitle>
          <SheetDescription className="sr-only">
            {group.name} - {t(locale, "totalMembers")}: {group.members.length}
          </SheetDescription>
        </SheetHeader>

        <div className="px-5 pb-4">
          <h2 className="text-lg font-semibold text-foreground">{group.name}</h2>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
            {group.description}
          </p>

          <div className="flex gap-4 mt-4">
            <div className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2">
              <Users className="size-4 text-primary" />
              <div>
                <p className="text-lg font-bold text-foreground">{group.members.length}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{t(locale, "totalMembers")}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2">
              <Wifi className="size-4 text-online" />
              <div>
                <p className="text-lg font-bold text-foreground">{onlineCount}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{t(locale, "onlineNow")}</p>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between px-5 py-3">
          <h3 className="text-sm font-semibold text-foreground">
            {t(locale, "members")} ({group.members.length})
          </h3>
          <Button variant="ghost" size="sm" onClick={toggleSort} className="gap-1.5 text-xs text-muted-foreground">
            <ArrowUpDown className="size-3" />
            {sortMode === "activity" ? t(locale, "sortByActivity") : t(locale, "sortByJoined")}
          </Button>
        </div>

        <ScrollArea className="flex-1 h-[calc(100vh-340px)]">
          <div className="px-5 pb-5">
            {sortedMembers.map((member) => (
              <MemberRow key={member.id} member={member} locale={locale} />
            ))}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}

function MemberRow({ member, locale }: { member: Member; locale: Locale }) {
  const initials = member.name
    .split(" ")
    .map((n) => n[0])
    .join("")

  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-border last:border-0">
      <div className="relative">
        <Avatar className="size-9">
          <AvatarImage src={member.avatar} alt={member.name} />
          <AvatarFallback className="bg-accent text-accent-foreground text-xs">
            {initials}
          </AvatarFallback>
        </Avatar>
        <span
          className={`absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 border-card ${
            member.isOnline ? "bg-online" : "bg-muted-foreground/40"
          }`}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-foreground truncate">{member.name}</p>
          {member.isOnline && (
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4 bg-online/10 text-online border-0">
              {t(locale, "online")}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground mt-0.5">
          <span>{t(locale, "joined")}: {format(new Date(member.joinedDate), "dd/MM/yyyy")}</span>
          <span>{t(locale, "lastActive")}: {format(new Date(member.lastActive), "dd/MM HH:mm")}</span>
        </div>
      </div>
    </div>
  )
}
