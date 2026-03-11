"use client";

import { LanguageSelector } from "@/components/language-selector";
import { MenuBanner } from "@/components/menu-banner";
import { useLocale } from "@/components/locale-provider";
import { User } from "lucide-react";

// Mock therapist data - in production this would come from auth/session
const MOCK_THERAPIST = {
  id: "TH-2024-0042",
  name: "Dr. Sarah Cohen",
};

interface TopBannerProps {
  activeItem?: string | null;
  onItemClick?: (key: string) => void;
  showMenu?: boolean;
  therapistId?: string;
  therapistName?: string;
}

export function TopBanner({
  activeItem = null,
  onItemClick,
  showMenu = true,
  therapistId = MOCK_THERAPIST.id,
  therapistName = MOCK_THERAPIST.name,
}: TopBannerProps) {
  const { locale, setLocale, t, rtl } = useLocale();

  return (
    <>
      <header className="w-full bg-primary px-4 py-4">
        <div className="max-w-7xl mx-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-primary-foreground text-balance">
              {t.pageTitle}
            </h1>
            <div className="flex items-center gap-2 text-primary-foreground/90">
              <User className="size-4" />
              <span className="text-sm font-medium">
                {t.welcome} {therapistId} - {therapistName}
              </span>
            </div>
          </div>
          <LanguageSelector currentLocale={locale} onLocaleChange={setLocale} />
        </div>
      </header>

      {showMenu && onItemClick && (
        <MenuBanner
          locale={locale}
          activeItem={activeItem}
          onItemClick={onItemClick}
          isRtl={rtl}
        />
      )}
    </>
  );
}
