"use client"

import { format } from "date-fns"
import { Users } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import type { Locale } from "@/lib/i18n"
import { t, getDirection } from "@/lib/i18n"

interface MyGroupsSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  groups: {
    id: string
    name: string
    joinedDate: string
  }[]
  locale: Locale
}

export function MyGroupsSheet({
  open,
  onOpenChange,
  groups,
  locale,
}: MyGroupsSheetProps) {
  const dir = getDirection(locale)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side={dir === "rtl" ? "left" : "right"} className="w-full sm:max-w-md p-0">
        <SheetHeader className="p-5 pb-3">
          <SheetTitle className="text-foreground">{t(locale, "myGroups")}</SheetTitle>
          <SheetDescription className="sr-only">
            {t(locale, "myGroups")}
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 h-[calc(100vh-100px)]">
          <div className="px-5 pb-5">
            {groups.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                {t(locale, "noGroups")}
              </p>
            ) : (
              groups.map((group) => (
                <div
                  key={group.id}
                  className="flex items-center gap-3 py-3 border-b border-border last:border-0"
                >
                  <div className="flex items-center justify-center size-10 rounded-full bg-primary/10 shrink-0">
                    <Users className="size-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {group.name}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4 border-0">
                        {t(locale, "joinedDate")}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {format(new Date(group.joinedDate), "dd/MM/yyyy")}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
