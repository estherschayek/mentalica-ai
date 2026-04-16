"use client"

import { format } from "date-fns"
import { MessageCircle } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Locale } from "@/lib/i18n"
import { t, getDirection } from "@/lib/i18n"

interface PreviousChatsSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  chats: {
    id: string
    date: string
    preview: string
  }[]
  locale: Locale
}

export function PreviousChatsSheet({
  open,
  onOpenChange,
  chats,
  locale,
}: PreviousChatsSheetProps) {
  const dir = getDirection(locale)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side={dir === "rtl" ? "left" : "right"} className="w-full sm:max-w-md p-0">
        <SheetHeader className="p-5 pb-3">
          <SheetTitle className="text-foreground">{t(locale, "chatHistory")}</SheetTitle>
          <SheetDescription className="sr-only">
            {t(locale, "previousChats")}
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 h-[calc(100vh-100px)]">
          <div className="px-5 pb-5">
            {chats.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                {t(locale, "noPreviousChats")}
              </p>
            ) : (
              chats.map((chat) => (
                <button
                  key={chat.id}
                  className="w-full flex items-start gap-3 py-3 border-b border-border last:border-0 hover:bg-accent/50 rounded-lg px-2 -mx-2 transition-colors text-start"
                >
                  <div className="flex items-center justify-center size-9 rounded-full bg-primary/10 shrink-0 mt-0.5">
                    <MessageCircle className="size-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(chat.date), "dd/MM/yyyy HH:mm")}
                    </p>
                    <p className="text-sm text-foreground mt-0.5 line-clamp-2 leading-relaxed">
                      {chat.preview}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
