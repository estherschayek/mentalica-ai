"use client";

import { useLanguage } from "@/contexts/language-context";
import { type Language, languages } from "@/lib/registration/translations";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Globe } from "lucide-react";

export function TopBanner() {
  const { t, dir, language, setLanguage } = useLanguage();

  if (!t) return null;

  return (
    <div className="w-full" dir={dir}>
      {/* Main Banner */}
      <div className="py-6 px-4" style={{ backgroundColor: "#8E39A9" }}>
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex-1" />
          <div className="flex flex-col items-center text-center gap-1">
            <span className="text-base sm:text-xl font-bold text-white">
              {t.banner?.welcome}
            </span>
            <span className="text-sm sm:text-base text-white/90">
              {t.banner?.tagline}
            </span>
          </div>
          <div className="flex-1 flex justify-end">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-white/80 hidden sm:block" />
              <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
                <SelectTrigger className="w-[130px] sm:w-[160px] h-8 bg-white/10 border-white/20 text-white text-xs sm:text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      <span className="flex items-center gap-2">
                        <span>{lang.nativeName}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
