'use client'

import { useEffect, useState } from 'react'
import { Search, Plus, Moon, Sun, Menu, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { languages } from '@/lib/i18n'
import { useLanguage } from '@/context/language-context'
import { cn } from '@/lib/utils'

type HeaderProps = {
  theme: 'light' | 'dark'
  onThemeToggle: () => void
  searchQuery: string
  onSearchChange: (query: string) => void
  onAddTarget: () => void
  onMenuToggle: () => void
  isMobileMenuOpen: boolean
}

export function Header({
  theme,
  onThemeToggle,
  searchQuery,
  onSearchChange,
  onAddTarget,
  onMenuToggle,
  isMobileMenuOpen,
}: HeaderProps) {
  const { language, setLanguage, t, dir } = useLanguage()
  const currentLanguage = languages.find(l => l.code === language)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onMenuToggle}
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent">
              <Users className="h-4 w-4 text-accent-foreground" />
            </div>
            <h1 className="hidden text-lg font-semibold text-foreground sm:block">
              {t('profileAdmin')}
            </h1>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center max-w-md">
          <div className="relative w-full">
            <Search className={cn(
              "absolute top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
              dir === 'rtl' ? 'right-3' : 'left-3'
            )} />
            <Input
              type="search"
              placeholder={t('searchProfiles')}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className={cn(
                "h-9 w-full bg-secondary border-0",
                dir === 'rtl' ? 'pr-9 pl-3' : 'pl-9 pr-3'
              )}
              dir={dir}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isMounted ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2 hidden sm:flex">
                  <span className="text-sm">{currentLanguage?.nativeName}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align={dir === 'rtl' ? 'start' : 'end'} className="max-h-80 overflow-y-auto">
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
            <Button variant="ghost" size="sm" className="gap-2 hidden sm:flex" disabled>
              <span className="text-sm">{currentLanguage?.nativeName}</span>
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={onThemeToggle}
            aria-label={theme === 'light' ? t('darkMode') : t('lightMode')}
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </Button>

          <Button
            onClick={onAddTarget}
            size="sm"
            className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">{t('addNewTarget')}</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
