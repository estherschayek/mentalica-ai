'use client'

import { useEffect, useState } from 'react'
import { LayoutGrid, Target, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/context/language-context'
import { cn } from '@/lib/utils'
import { languages } from '@/lib/i18n'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

type SidebarProps = {
  isOpen: boolean
  onClose: () => void
  activeSection: string
  onSectionChange: (section: string) => void
}

export function Sidebar({ isOpen, onClose, activeSection, onSectionChange }: SidebarProps) {
  const { t, dir, language, setLanguage } = useLanguage()
  const currentLanguage = languages.find(l => l.code === language)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const navItems: { id: string; icon: typeof Target; label: string }[] = []

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 z-50 flex h-full w-64 flex-col border-border bg-sidebar transition-transform duration-300 md:sticky md:top-16 md:h-[calc(100vh-4rem)] md:translate-x-0 md:border-r",
          dir === 'rtl' ? 'right-0 border-l md:border-l' : 'left-0 border-r md:border-r',
          isOpen 
            ? 'translate-x-0' 
            : dir === 'rtl' ? 'translate-x-full' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between border-b border-sidebar-border p-4 md:hidden">
          <h2 className="font-semibold text-sidebar-foreground">{t('profileAdmin')}</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className={cn(
                "w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                activeSection === item.id && "bg-sidebar-accent text-sidebar-accent-foreground"
              )}
              onClick={() => {
                onSectionChange(item.id)
                onClose()
              }}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Button>
          ))}
        </nav>

        {/* Mobile language selector */}
        <div className="border-t border-sidebar-border p-4 md:hidden">
          {isMounted ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-between">
                  <span>{currentLanguage?.nativeName}</span>
                  <LayoutGrid className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="max-h-60 w-56 overflow-y-auto">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={cn(
                      "flex justify-between gap-4",
                      language === lang.code && "bg-accent"
                    )}
                  >
                    <span>{lang.name}</span>
                    <span className="text-muted-foreground">{lang.nativeName}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button variant="outline" className="w-full justify-between" disabled>
              <span>{currentLanguage?.nativeName}</span>
              <LayoutGrid className="h-4 w-4" />
            </Button>
          )}
        </div>
      </aside>
    </>
  )
}
